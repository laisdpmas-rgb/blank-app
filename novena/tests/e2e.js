/* Testes ponta a ponta do aplicativo (Playwright).
   Uso:  python3 -m http.server 8765 --directory novena   (em outro terminal)
         node novena/tests/e2e.js [http://localhost:8765/] [pasta-de-screenshots] [artefato.html]
   O terceiro argumento (opcional) é a versão montada para o artefato do Claude,
   usada para testar o salvamento na área privada (db) com um visualizador simulado. */
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = process.argv[2] || 'http://localhost:8765/';
const SHOTS = process.argv[3] || null;
const ARTIFACT = process.argv[4] || null;
let failures = 0;
function check(cond, msg) {
  if (cond) console.log('  ✓ ' + msg);
  else { console.log('  ✗ ' + msg); failures++; }
}

/* Reza tudo até concluir: conta as contas e avança. Devolve os títulos vistos. */
async function prayToEnd(p) {
  const seen = [];
  for (let guard = 0; guard < 120; guard++) {
    if (!(await p.locator('.flow').count())) break;
    seen.push(await p.locator('h1').first().innerText());
    while (await p.locator('[data-action="count"]').count()) await p.locator('[data-action="count"]').click();
    const label = await p.locator('.flow-nav .btn-primary').innerText();
    await p.locator('.flow-nav .btn-primary').click();
    if (label.includes('CONCLUIR')) break;
  }
  await p.waitForSelector('.done-page');
  return seen;
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  const h1 = () => page.locator('h1').first().innerText();
  const primary = () => page.locator('.flow-nav .btn-primary');
  const shot = async name => { if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` }); };

  console.log('1. Tela inicial');
  await page.goto(BASE);
  await page.waitForSelector('.home');
  check((await h1()) === 'Minha Novena de Nossa Senhora das Graças', 'título correto');
  check((await page.locator('.subtitle').innerText()).includes('Nove dias de fé, oração e entrega.'), 'subtítulo correto');
  check((await page.locator('.progress-count').innerText()).includes('0 de 9'), 'indicador 0 de 9');
  check(await page.getByText('COMEÇAR MINHA NOVENA').isVisible(), 'botão COMEÇAR MINHA NOVENA');
  check(await page.locator('.hero img').isVisible(), 'imagem de Nossa Senhora visível');
  await shot('01-home');
  await page.click('.about-link');
  await page.waitForFunction(() => location.hash === '#sobre' && document.querySelectorAll('.card').length >= 6);
  check((await h1()) === 'Nossa Senhora das Graças' && (await page.locator('.card').count()) >= 6, 'página sobre a Medalha Milagrosa');

  console.log('2. Navegação entre os nove dias');
  const titles = ['Entrega e confiança', 'Paz interior', 'Família e amor', 'Saúde e proteção', 'Perdão e liberdade',
    'Caminhos e decisões', 'Força e perseverança', 'Gratidão', 'Entrega e ação de graças'];
  for (let i = 1; i <= 9; i++) {
    await page.goto(BASE + '#dia-' + i);
    await page.waitForSelector('.day');
    const ok = (await h1()) === titles[i - 1]
      && await page.locator('#personal').isVisible()
      && await page.getByText('INICIAR A ORAÇÃO').isVisible();
    check(ok, `Dia ${i}: ${titles[i - 1]}`);
  }
  await page.goto(BASE + '#dias');
  check((await page.locator('.day-item').count()) === 9, 'lista com 9 dias');

  console.log('3. Mistérios do Terço Mariano por dia da semana');
  const map = await page.evaluate(() => {
    const out = {};
    for (let d = 2; d <= 8; d++) out[WEEKDAY_NAMES[new Date(2026, 10, d).getDay()]] = todaysMysterySet(new Date(2026, 10, d));
    return out;
  });
  check(map['segunda-feira'] === 'gozosos' && map['sábado'] === 'gozosos', 'segunda e sábado: Gozosos');
  check(map['terça-feira'] === 'dolorosos' && map['sexta-feira'] === 'dolorosos', 'terça e sexta: Dolorosos');
  check(map['quarta-feira'] === 'gloriosos' && map['domingo'] === 'gloriosos', 'quarta e domingo: Gloriosos');
  check(map['quinta-feira'] === 'luminosos', 'quinta: Luminosos');
  await page.goto(BASE + '#terco');
  const todaySet = await page.evaluate(() => todaysMysterySet());
  check((await page.locator('#mset').inputValue()) === todaySet, `Terço Mariano já vem com os mistérios de hoje (${todaySet})`);

  console.log('4. Intenção pessoal com salvamento automático');
  await page.goto(BASE + '#dia-1');
  await page.fill('#personal', 'Pela saúde da minha mãe');
  await page.waitForTimeout(700);
  await page.reload();
  await page.waitForSelector('.day');
  check((await page.locator('#personal').inputValue()) === 'Pela saúde da minha mãe', 'intenção pessoal mantida após recarregar');
  await shot('02-dia');

  console.log('5. Sequência da novena com o Terço da Medalha');
  await page.locator('[data-action="rosary"][data-value="medalha"]').click();
  await page.getByText('INICIAR A ORAÇÃO').click();
  await page.waitForSelector('.flow');
  const opening = [];
  for (let i = 0; i < 5; i++) { opening.push(await h1()); await primary().click(); }
  check(JSON.stringify(opening) === JSON.stringify(['Sinal da Cruz', 'Invocação ao Espírito Santo', 'Ato de contrição', 'Meditação do dia · Primeira aparição', 'Intenção do dia']), 'abertura: ' + opening.join(' → '));
  check((await h1()) === 'Oração inicial do Terço da Medalha', 'começa o Terço da Medalha');
  await primary().click();
  await primary().click();
  check((await h1()) === 'Três invocações', 'três contas pequenas');
  while (await page.locator('[data-action="count"]').count()) await page.locator('[data-action="count"]').click();
  await primary().click();
  await primary().click();

  console.log('6. Contador da dezena');
  check((await h1()) === 'Dez invocações', 'tela da dezena');
  check((await page.locator('.bead').count()) === 10, '10 contas visíveis');
  for (let k = 0; k < 4; k++) await page.locator('[data-action="count"]').click();
  check((await page.locator('.count-status').innerText()).includes('5 de 10'), 'após 4 toques: 5 de 10');
  await shot('05-contador');
  await page.locator('[data-action="undo-count"]').click();
  check((await page.locator('.bead.done').count()) === 3, 'desfazer volta uma conta');
  await page.locator('[data-action="count"]').click();

  console.log('7. Retomada após fechar o navegador');
  const storage = await context.storageState();
  await page.close();
  const context2 = await browser.newContext({ viewport: { width: 390, height: 844 }, storageState: storage, acceptDownloads: true });
  const p2 = await context2.newPage();
  p2.on('pageerror', e => errors.push(e.message));
  await p2.goto(BASE);
  await p2.waitForSelector('.home');
  check(await p2.getByText('CONTINUAR DE ONDE PAREI').isVisible(), 'botão CONTINUAR DE ONDE PAREI');
  await p2.getByText('CONTINUAR DE ONDE PAREI').click();
  await p2.waitForSelector('.flow');
  check((await p2.locator('h1').first().innerText()) === 'Dez invocações', 'voltou para a mesma etapa');
  check((await p2.locator('.bead.done').count()) === 4, 'contagem da dezena preservada (4)');

  console.log('8. Pausar e voltar');
  await p2.locator('[data-action="pause"]').click();
  await p2.waitForSelector('.home');
  await p2.locator('[data-action="resume"]').click();
  await p2.waitForSelector('.flow');
  await p2.locator('[data-action="prev"]').click();
  check((await p2.locator('h1').first().innerText()) === 'Invocação a Nossa Senhora das Graças', 'Voltar retorna à conta grande');
  await p2.locator('.flow-nav .btn-primary').click();

  console.log('9. Concluindo o dia');
  const rest = await prayToEnd(p2);
  check(JSON.stringify(rest.slice(-4)) === JSON.stringify(['Súplica a Nossa Senhora das Graças', 'Glória ao Pai', 'Saudações finais', 'Sinal da Cruz']), 'encerramento: ' + rest.slice(-4).join(' → '));
  check(rest.filter(t => t === 'Dez invocações').length === 5, 'cinco dezenas no total');
  check((await p2.locator('.done-message').first().innerText()) === 'Você concluiu mais um dia da sua novena. Que este momento de oração fortaleça sua fé.', 'mensagem de conclusão exata');
  await p2.goto(BASE);
  check((await p2.locator('.progress-count').innerText()).includes('1 de 9'), 'início mostra 1 de 9');
  const c3 = await browser.newContext({ storageState: await context2.storageState() });
  const p3 = await c3.newPage();
  await p3.goto(BASE);
  await p3.waitForSelector('.home');
  check((await p3.locator('.progress-count').innerText()).includes('1 de 9'), 'dia concluído continua salvo ao reabrir');
  await c3.close();

  console.log('10. Só a novena');
  await p2.goto(BASE + '#dia-2');
  await p2.locator('[data-action="rosary"][data-value="nenhum"]').click();
  await p2.locator('[data-action="start-day"]').click();
  await p2.waitForSelector('.flow');
  check((await p2.locator('.flow-where').innerText()).includes('de 10'), 'só a novena: 10 etapas');
  const only = await prayToEnd(p2);
  check(!only.includes('Dez invocações') && only.includes('Três Ave-Marias'), 'sem terço, com as três Ave-Marias');
  await p2.goto(BASE);
  check((await p2.locator('.progress-count').innerText()).includes('2 de 9'), 'início mostra 2 de 9');

  console.log('11. Terço da Medalha avulso e Terço Mariano');
  await p2.goto(BASE + '#terco-medalha');
  await p2.locator('[data-action="start-tmedalha"]').click();
  await p2.waitForSelector('.flow');
  const tm = await prayToEnd(p2);
  check(tm[0] === 'Sinal da Cruz' && tm.filter(t => t === 'Dez invocações').length === 5, 'Terço da Medalha avulso completo');
  await p2.goto(BASE + '#terco');
  await p2.selectOption('#mset', 'luminosos');
  await p2.locator('[data-action="start-terco"]').click();
  await p2.waitForSelector('.flow');
  for (let k = 0; k < 7; k++) { while (await p2.locator('[data-action="count"]').count()) await p2.locator('[data-action="count"]').click(); await p2.locator('.flow-nav .btn-primary').click(); }
  check((await p2.locator('h1').first().innerText()) === 'O Batismo de Jesus no Rio Jordão', 'Terço Mariano com os mistérios escolhidos');
  await p2.locator('[data-action="open-display"]').click();
  await p2.locator('[data-action="theme"][data-value="dark"]').click();
  check((await p2.evaluate(() => document.documentElement.dataset.appTheme)) === 'dark', 'modo noturno');
  await p2.locator('[data-action="close-modal"]').click();
  await p2.locator('[data-action="pause"]').click();
  await p2.evaluate(() => { state.settings.theme = 'light'; delete state.sessions.terco; save(); applySettings(); });

  console.log('12. Diário de intenções');
  await p2.goto(BASE + '#intencoes');
  await p2.fill('#new-int', 'Que eu encontre um novo trabalho');
  await p2.locator('[data-action="add-int"]').click();
  await p2.locator('[data-action="new-type"][data-value="pessoa"]').click();
  await p2.fill('#new-int', 'Maria, minha avó');
  await p2.locator('[data-action="add-int"]').click();
  check((await p2.locator('.int-item').count()) === 2, 'duas intenções criadas');
  await p2.locator('[data-action="edit-int"]').first().click();
  await p2.locator('.int-item.editing textarea').fill('Maria, minha avó querida');
  await p2.locator('[data-action="save-edit"]').click();
  check(await p2.getByText('Maria, minha avó querida').isVisible(), 'intenção editada');
  await p2.locator('[data-action="del-int"]').last().click();
  await p2.locator('[data-confirm="yes"]').click();
  check((await p2.locator('.int-item').count()) === 1, 'intenção excluída com confirmação');
  const [download] = await Promise.all([p2.waitForEvent('download'), p2.locator('[data-action="export-int"]').click()]);
  const txt = fs.readFileSync(await download.path(), 'utf8');
  check(txt.includes('Maria, minha avó querida') && txt.includes('Pela saúde da minha mãe'), 'exportação em arquivo .txt');

  console.log('13. Orações e reinício');
  await p2.goto(BASE + '#oracoes');
  const allText = await p2.locator('main').innerText();
  check(['Salve, Rainha', 'Creio em Deus Pai', 'Senhor meu, Jesus Cristo', 'Ó meu Jesus', 'Ó Imaculada Virgem', 'Vinde, Espírito Santo'].every(s => allText.includes(s)), 'página de orações completa');
  await p2.goto(BASE + '#ajustes');
  await p2.locator('[data-action="reset-novena"]').click();
  await p2.locator('[data-confirm="no"]').click();
  await p2.goto(BASE);
  check((await p2.locator('.progress-count').innerText()).includes('2 de 9'), 'cancelar mantém o progresso');
  await p2.goto(BASE + '#ajustes');
  await p2.locator('[data-action="reset-novena"]').click();
  await p2.locator('[data-confirm="yes"]').click();
  await p2.waitForSelector('.home');
  check((await p2.locator('.progress-count').innerText()).includes('0 de 9'), 'confirmar zera a novena');

  console.log('14. Funcionamento offline');
  await p2.goto(BASE);
  await p2.evaluate(() => navigator.serviceWorker.ready);
  await p2.reload();
  await p2.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context2.setOffline(true);
  await p2.reload();
  await p2.waitForSelector('.home');
  check((await p2.locator('h1').first().innerText()).includes('Nossa Senhora das Graças'), 'abre sem internet');
  await context2.setOffline(false);

  console.log('15. Telas pequenas (320 px)');
  await p2.setViewportSize({ width: 320, height: 568 });
  for (const r of ['', 'dias', 'dia-4', 'terco', 'terco-medalha', 'intencoes', 'oracoes', 'ajustes', 'sobre']) {
    await p2.goto(BASE + '#' + r);
    await p2.waitForTimeout(80);
    const over = await p2.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(over <= 0, `sem rolagem horizontal em #${r}`);
  }

  if (ARTIFACT) {
    console.log('16. Artefato: salvamento na área privada mesmo se o navegador esquecer');
    const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>' + fs.readFileSync(ARTIFACT, 'utf8') + '</body></html>';
    const cloud = new Map();
    const open = async () => {
      // contexto novo a cada abertura = armazenamento do navegador vazio
      const c = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const p = await c.newPage();
      p.on('pageerror', e => errors.push(e.message));
      await p.exposeFunction('__cloudGet', k => cloud.has(k) ? cloud.get(k) : null);
      await p.exposeFunction('__cloudSet', (k, v) => { cloud.set(k, v); });
      await p.addInitScript(() => {
        const doc = path => ({
          get: async () => { const v = await window.__cloudGet(path); return { exists: v != null, data: () => (v == null ? undefined : JSON.parse(v)) }; },
          set: async d => window.__cloudSet(path, JSON.stringify(d))
        });
        window.claude = { use: async name => name === 'db' ? { doc } : name === 'user' ? { id: async () => 'viewer-1' } : null };
      });
      await p.route('http://artifact.test/', r => r.fulfill({ contentType: 'text/html', body: html }));
      await p.goto('http://artifact.test/');
      await p.waitForSelector('.home');
      return { c, p };
    };
    let { c, p } = await open();
    await p.goto('http://artifact.test/#dia-1');
    await p.locator('[data-action="rosary"][data-value="nenhum"]').click();
    await p.locator('[data-action="start-day"]').click();
    await p.waitForSelector('.flow');
    await prayToEnd(p);
    await p.waitForTimeout(300);
    await c.close();
    check(cloud.has('data/users/viewer-1/novena'), 'cópia salva na área privada da pessoa');
    ({ c, p } = await open());
    await p.waitForFunction(() => document.querySelector('.progress-count') && document.querySelector('.progress-count').textContent.includes('1 de 9'), null, { timeout: 5000 }).catch(() => {});
    check((await p.locator('.progress-count').innerText()).includes('1 de 9'), 'ao reabrir sem armazenamento do navegador, o dia continua concluído');
    await c.close();
  }

  check(errors.length === 0, 'nenhum erro de JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log(failures ? `\n${failures} falha(s).` : '\nTodos os testes passaram.');
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
