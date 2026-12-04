# Lala com Gatos: plano de conteúdo em lote

Feito em 2026-12-04. Legenda: **[FONTE]** = dado de fonte citada. **[INFERÊNCIA]** = raciocínio meu, não comprovado. **[LACUNA]** = não achei dado confiável.

---

## Parte 1: Skills

Consultei com ListSkills e SearchSkills. Todas as skills abaixo existem e estão habilitadas na sua conta. Não inventei nenhuma.

### Úteis, nesta ordem de uso

| Ordem | Skill | Para quê | Observação |
|---|---|---|---|
| 1 | `adhd-productivity:adhd-focus` (e os comandos `braindump`, `next`, `breakdown`, `unstick`, `park`) | Montar e rodar a sessão de gravação sem sobrecarga. `next` dá uma única ação por vez. `park` guarda ideia que aparece no meio da gravação. | É a skill que sustenta o sistema. Use no dia de gravar. |
| 2 | `content-strategy` | Definir pilares e como decidir o que gravar. | Usada uma vez só, para fechar os 4 pilares. É genérica, voltada a blog/B2B, então aproveite só a parte de pilares. |
| 3 | `tiktok-skills:tt-content-planner` | Plano semanal e agenda de gravação em lote. | A skill já tem "hook-batching" (gravar vários ganchos de uma vez). Encaixa direto no seu caso. |
| 4 | `tiktok-skills:tt-hook-scripter` | Gancho dos primeiros 1 a 3 segundos de cada vídeo. | Use em lote: passe a lista de ideias e peça só o gancho. |
| 5 | `viral-tiktok-content` | Conferir o roteiro contra os sinais do algoritmo (completion rate por duração, ritmo de TikTok Shop). | Use como checagem final. Ela mesma avisa que "melhora as chances, não promete viralizar". |
| 6 | `tiktok-skills:tt-humanizer` (modo `--mode audit`) | Tirar cara de texto de IA do seu roteiro falado. | Importante para a sua marca ("essa tutora pensa como eu"). Use antes de gravar. |
| 7 | `tiktok-skills:tt-caption-writer` | Legenda, 3 a 5 hashtags e configurações do vídeo. | Você pode gerar as legendas em lote depois de gravar. |
| 8 | `roteiros-tiktok-shop` | Roteiro dos vídeos de produto (Wanpy). | Já é em português e para celular. Dê a ela a regra de "sem promessa de saúde" (Parte 4). |
| 9 | `tiktok-skills:tt-audience-insights` | Ler o nicho e os comentários. | Roda via Apify. Use depois de uns 15 vídeos postados, quando houver comentário para ler. |
| 10 | `tiktok-skills:tt-trend-mapper` | Adaptar trend de som/formato ao seu nicho. | Opcional. Deixe para depois, para não criar mais uma decisão. |

### Úteis só às vezes

- `tiktok-skills:tt-profile-optimizer`: use uma vez para bio, nome e vídeos fixados. É onde mora a apresentação completa (Parte 2c).
- `anthropic-skills:humanizar-texto`: serve se a `tt-humanizer` não soar como você. Ela já está configurada para a voz da Laís.
- `descript`/`video-editing`: só se você quiser legendas e cortes automáticos. Não são necessárias para começar.

### Não servem para este projeto

- `adhd` (a skill solta chamada "adhd"): é de brainstorm para agentes de código. **Não** é a de produtividade para TDAH. Não confunda com `adhd-productivity:*`.
- `agency-tiktok-strategist`: genérica, voltada a marcas. Repete o que as `tt-*` já fazem.
- `ornali-afiliados`: é do perfil ORNALI, outro projeto.
- `video-ad-specs`, `launch`, `anuncios-google-meta`, `revisao-de-copy`, `checagem-de-conformidade`: são de anúncio pago ou do Regulariza Saúde.
- `tt-repurposer`: só se você quiser reaproveitar texto de blog ou Instagram. Não é o caso.
- `video` (geração de vídeo por IA): você grava com o celular, então não precisa.

**Não consegui rodar nenhuma dessas skills de ponta a ponta.** Só li as descrições. Elas ainda não foram executadas com os seus dados.

---

## Parte 2: Pesquisa

### 2a. Vídeo longo de "talking head" funciona em 2026?

- **[LACUNA]** Não achei nenhum dado oficial do TikTok sobre vídeos longos. Quase tudo vem de blogs de terceiros, e os números principais repetem uma única análise da Buffer com 1,1 milhão de vídeos. Um dos blogs diz que o TikTok "empurra" vídeos de 1 a 3 minutos, e outro afirma que o TikTok nunca publicou política formal sobre isso. Trate como especulação.
- **[FONTE]** Segundo a análise da Buffer (via blogs), vídeos com mais de 60 s tiveram cerca de 43% mais alcance e 64% mais tempo assistido do que os curtos. 86% dos posts ainda têm menos de 1 minuto.
- **[FONTE]** A taxa de conclusão cai com a duração. Um blog traz ~62% de conclusão em vídeos de 21 a 34 s e ~48% acima de 60 s. Outro sugere metas de ~60% (menos de 15 s), ~50% (15 a 30 s), ~40% (30 a 60 s) e ~30% (acima de 1 min).
- **[FONTE]** Vários blogs dizem que vídeo com mais de 50% de conclusão média recebe mais distribuição. Um deles diz que vídeos de 31 a 60 s ainda ganham mais tempo assistido total se a retenção ficar acima de 60%.
- **[INFERÊNCIA]** Os números variam muito entre os sites e não são do TikTok. Tempo assistido total e taxa de conclusão puxam em sentidos opostos. Vídeo longo só compensa se o roteiro segurar a pessoa. Para o seu formato (uma pessoa falando), o ponto de partida mais seguro é de 45 a 75 s, não 3 minutos. O seu próprio gráfico de retenção vai decidir.

Fontes:
- [OpusClip: Ideal TikTok Length & Format for Retention](https://www.opus.pro/blog/tiktok-length-format-retention-data)
- [Retensis: TikTok Retention Rate Benchmarks 2026](https://retensis.com/blog/tiktok-retention-rate-benchmarks-2026)
- [Transclipper: How Long Should a TikTok Video Be](https://transclipper.ai/blog/how-long-should-a-tiktok-video-be)
- [Influencers-Time: Longer-Video Retention](https://www.influencers-time.com/tiktok-longer-video-retention-means-rewrite-your-creator-bri/)
- [Socialync: TikTok Retention Math 2026](https://www.socialync.io/blog/tiktok-viral-retention-rate-2026)

### 2b. Vale para o nicho de gatos?

- **[LACUNA]** Não achei nenhum dado sobre a duração de vídeos de tutor falando para a câmera sobre a vida com gato. Quem disser um número exato aqui está chutando.
- **[FONTE]** Uma análise da Virlo com 2.136 demos de produtos de pet mostra que "apresentadora falando para a câmera" teve 45,2% de taxa de acerto (2x a média do perfil), e "ação no primeiro frame" teve 46,5%. O exemplo destacado tinha 24 s. É sobre demo de produto, não sobre vlog de tutor. Fonte: [Virlo](https://virlo.ai/tiktok-ideas/pets/product-demos).
- **[FONTE]** Catster cita "dia na vida do gato" e vídeos com voz para os gatos como formatos comuns. Fonte: [Catster](https://www.catster.com/lifestyle/how-to-make-my-cat-tiktok-famous/).
- **Perfis brasileiros que achei** (só pela busca e pela ferramenta de perfil, sem ter assistido aos vídeos):
  - [@brunanri](https://www.tiktok.com/@brunanri) (Bruna Pinheiro), 1,1 mi de seguidores. Rotina com gatos. **[FONTE]** O único vídeo que transcrevi dura 60 s e é publi da Friskies.
  - [@14bigodes](https://www.tiktok.com/@14bigodes) ("A casa dos 16 gatos"), cerca de 118 mil seguidores pela ferramenta. Rotina dos gatos e apresentação de cada um.
  - Há outros citados em matérias (Cristine de Christo, Vanessa Primo), mas sem perfil confirmado.
- **[LACUNA]** Não consegui confirmar nenhum perfil brasileiro de tutora **sentada falando para a câmera** como o seu formato. Pode haver espaço no nicho, ou pode ser que o formato rode pior. Eu não sei.

### 2c. Estrutura de abertura

- **[LACUNA]** Não achei teste controlado comparando as 3 estruturas.
- **[FONTE]** O que existe é indireto e vem de blogs. Dizem que a maioria decide nos primeiros 3 s (a estatística de "71%" é de blog, sem estudo por trás). Dizem também que o gancho e a apresentação são trabalhos separados. Um exemplo citado foi um gancho de 2 a 3 s seguido de ponte curta para a história, não de apresentação completa. Fontes: [Opus: hook formulas](https://www.opus.pro/blog/tiktok-hook-formulas), [Virlo: primeiros segundos](https://virlo.ai/blog/why-the-first-few-seconds-matter), [Influencers-Time: storytime](https://www.influencers-time.com/storytime-text-overlays-scripting-hooks-that-hold-retention/).

**Comparação (toda a análise abaixo é INFERÊNCIA):**

| Estrutura | Vantagem | Risco |
|---|---|---|
| (1) gancho → apresentação → história | Quem chega pelo For You sabe quem você é. | A apresentação vem justo no ponto em que o interesse é frágil. Quem já segue ouve a mesma coisa toda vez. |
| (2) gancho → história → apresentação curta no meio ou no fim | A história já prende antes da apresentação. | Se for longa demais, a pessoa sai antes de saber quem você é. |
| (3) história direta | Mais rápida. | Perde o contexto "arquiteta + 5 gatos", que é o seu diferencial. |

**Recomendação:** a estrutura (2), com apresentação de **uma frase só**, falada por volta dos 8 a 15 s, em versões que você alterna. Exemplo: "Eu sou a Laís, arquiteta e tutora de cinco gatos." A apresentação completa vai na **bio e em um vídeo fixado**. Assim, quem já segue não ouve tudo de novo. Para aliviar a decisão, você pode usar a frase fixa e só trocá-la quando enjoar. Teste de verdade: poste 3 vídeos com a frase e 3 sem, e compare o gráfico de retenção.

### 2d. Tokscript (resultado real, incompleto)

- **Pedi 5 a 10 transcrições e consegui só 1.** A listagem de vídeos por perfil exige plano Pro, então só consegui transcrever URLs que eu já tinha. Só tinha um URL de vídeo completo, achado em busca.
- **[FONTE]** Esse vídeo é de [@brunanri](https://www.tiktok.com/@brunanri/video/7490695295777525047), de abril de 2025. Tem 60 s, 160,7 mil views, 28,1 mil curtidas e 378 comentários, e é **publi da Friskies**.
  - É voz sobre cenas dos gatos, não talking head.
  - Começa com fala direta aos gatos aos 4 s.
  - Não tem apresentação.
  - O CTA está na legenda ("é assim por aí também?"), não na fala.
  - A transcrição veio automaticamente traduzida para inglês e com erros ("varro de Novo", "sandbox"). Dá para ver o tom, mas não o texto exato.
- **Conclusão:** uma amostra de 1 vídeo **não** serve para extrair padrão de abertura, duração e CTA. Se você quiser essa análise, preciso de 5 a 10 URLs de vídeos de tutoras que falam para a câmera (cole aqui, uma por linha) ou o plano Pro do Tokscript.

---

## Parte 3: Padrão de vídeo

### Template principal: "Papo de tutora" (gravação sentada)

**Duração-alvo: 45 a 60 s** (nunca passar de 75 s no começo). **[INFERÊNCIA]** Faz sentido porque fica acima dos 40 s dos benchmarks de retenção, sem depender de vídeo longo sem dado oficial.

| Bloco | Tempo | O que fazer |
|---|---|---|
| **Gancho** | 0 a 3 s | Uma frase que já entra no assunto. Já com a câmera ligada e olhando para a lente, sem "oi gente". Texto na tela repete a frase. |
| **Contexto rápido** | 3 a 10 s | 1 a 2 frases sobre a situação: o que aconteceu e com qual gato. |
| **Micro-apresentação** | ~10 a 14 s | **Uma frase**, opcional: "Eu sou a Laís, arquiteta e tutora de cinco gatos." Alternar com vídeos sem ela. |
| **Desenvolvimento** | 14 a 45 s | A história ou opinião em 2 a 3 pontos. Aqui entra a **cena do gato** (5 a 8 s, corte para a imagem e volta). |
| **Fechamento** | 45 a 55 s | Uma frase de conclusão, com humor ou o "plot twist" ("e eu continuo com o sofá"). |
| **CTA** | 55 a 60 s | Uma pergunta só, fácil de responder: "O seu gato também faz isso?" Não pedir curtir, seguir e compartilhar tudo junto. |

**Quando mostrar cena dos gatos:** no ponto em que você fala do comportamento. Mostre o gato 1 vez no desenvolvimento (5 a 8 s) e, se tiver, 1 cena rápida no fechamento. Não mostre o gato antes do gancho, a não ser que ele seja o gancho.

### Variação (máximo 1): "Rápido com cena" (20 a 30 s)

Para ideias simples, de produto e de "só tutor entende": gancho em 2 s, 1 fala curta, 1 cena do gato, CTA em pergunta. Sem apresentação. Use para completar o lote quando o assunto for pequeno.

### Fluxo de gravação em lote (1 sessão por semana)

**Antes (10 min, uma vez):** `adhd-productivity:braindump` com a lista de assuntos, depois `tt-hook-scripter` para o gancho de cada um. Não precisa de roteiro completo: só gancho, 2 a 3 pontos e CTA, em um cartão por vídeo.

**Passo semanal de buscas (5 min, antes de montar o lote):**
1. No TikTok, abra "Informações de pesquisas para criadores" e use o filtro "Lacuna de conteúdo" (buscas com muita procura e pouco vídeo).
2. Salve **no máximo 2** buscas ligadas a gatos, tutora, casa ou compras para pet. Ignore o resto (templates, viagem etc.). Não decida mais do que isso.
3. Encaixe cada busca em um cartão do lote usando a tabela abaixo. Se não houver encaixe, pule a semana.
4. Meta: no máximo 2 dos 6 a 10 vídeos da semana nascem dessa tela. O resto vem do banco de ideias.

Tabela de encaixe (baseada na tela de 2026-12-04; os números mudam, então revise a cada semana):

| Busca vista | Pilar | Ideias do banco | Cuidado |
|---|---|---|---|
| Rotina de cuidados para gatos (176 mil, +195,3%) | A | 1, 3, 10 | Só rotina. Sem orientação de saúde. |
| Gatos educados (82,1 mil, ≥1.000%) | B | 11, 14, 15 | Conte o seu caso. Sem dica de comportamento ou adestramento. |
| Imagens de memes com felinos (95 mil, +433,7%) | C | 21 a 30 | Use o formato "Rápido com cena". |
| Vlog de compras com economia (277 mil, ≥1.000%) | D | 36, 37 | Avise publi/afiliada. Sem preço nem "corre que acaba". |

**[INFERÊNCIA]** Não sei a janela de tempo dos números da tela nem se "lacuna" garante bom desempenho. Trate como sinal de demanda e confirme com o seu gráfico de retenção.

**Dia da sessão (cerca de 90 min):**
1. **Fixos, sem pensar:** mesma roupa, mesmo lugar do sofá, mesma luz, celular no tripé na altura dos olhos. Deixe tudo marcado no chão e no celular. Zero decisão visual.
2. **Aquecimento:** 1 vídeo de teste que você pode apagar.
3. **Ordem:** os 6 a 10 cartões já numerados. Grave na ordem, sem escolher. Se errar, repita a frase, não o vídeo todo (corte depois).
4. **Cenas dos gatos:** grave no fim, num bloco único de 15 min, com todos os gatos juntos e a lista de cenas ("Simba arranhando", "todos no sofá"). Isso evita ter de interromper a gravação sentada.
5. **Pausas:** 5 min a cada 3 vídeos. Se travar, `adhd-productivity:unstick`.
6. **Fim:** `tt-caption-writer` em lote para as legendas. Poste 1 por dia, ou agende.

**Regras para cansar menos:**
- Uma coisa por vez: roteiro numa tarde, gravação em outra, se isso ajudar.
- Se um vídeo ficar ruim, descarte. Banco de ideias é abundante, então não há culpa.
- Meta mínima: 6 vídeos. Mais que isso é bônus.
- **[INFERÊNCIA]** Todo esse fluxo é uma proposta minha para TDAH/autismo, sem estudo por trás. Ajuste ao que funcionar no seu corpo.

---

## Parte 4: Banco de ideias (40)

**Como ler:** Gancho (fala de abertura) | Ideia central | Monetização. "Sim" = pode virar vídeo com produto ou parceria. "Indireta" = ajuda a crescer a audiência. "Não" = conteúdo de relação.

> **Regras da pilar de produtos (Wanpy):**
> - Não prometer saúde, benefício ou resultado ("faz bem para o pelo", "ajuda na digestão"). Você não pode comprovar. Nem dizer que o gato "só come isso" ou que "é o melhor".
> - Falar só do que você viu: "os meus gatos gostam", "eles vêm correndo quando abro". É observação sua, não promessa.
> - Se o produto foi ganho ou há comissão no TikTok Shop, **avise** (use a marcação de conteúdo comercial do TikTok e/ou escreva "publi" ou "afiliada"). Isso vale também para mostrar compra própria com link.
> - Parecer vida real: mostre a cena do gato primeiro, o produto aparece no meio. Nada de "corre que está acabando" ou preço na fala.
> - Sugestão: não falar de ingredientes nem de dieta, e não comparar com outras marcas.

### Pilar A: Rotina dos gatos (10)

| # | Gancho | Ideia central | Monetização |
|---|---|---|---|
| 1 | "Minha manhã começa às 5h e ninguém me avisou." | Rotina de manhã com 5 gatos pedindo comida. | Indireta |
| 2 | "Cinco gatos, cinco jeitos de me acordar." | Cada gato tem seu método. | Indireta |
| 3 | "Eu limpo a caixa de areia quantas vezes por dia? Prefiro nem contar." | Rotina de limpeza, sem julgamento. | Sim (areia, caixa, tapete) |
| 4 | "Tem gato que não come se o outro não estiver olhando." | Dinâmica na hora de comer. | Indireta |
| 5 | "O horário que eu mais amo no dia é o do silêncio dos gatos." | A hora da soneca e a casa quieta. | Não |
| 6 | "Como eu divido a atenção entre cinco gatos sem culpa." | Tutora honesta sobre atenção. | Indireta |
| 7 | "Apresentando o Simba, o destruidor oficial do sofá." | Apresentação de um gato, com cena. | Indireta |
| 8 | "Apresentando a [nome], a que manda na casa." | Apresentação de outro gato. | Indireta |
| 9 | "O que acontece quando eu chego em casa." | Recepção dos 5 gatos. | Não |
| 10 | "Domingo de tutora: o que eu faço com cinco gatos." | Rotina de fim de semana. | Indireta |

### Pilar B: Arquitetura e casa com gatos (10)

| # | Gancho | Ideia central | Monetização |
|---|---|---|---|
| 11 | "O Simba arranha o sofá e eu deixo. Já explico." | Você quer trocar de sofá mesmo, então deixa. Humor com decisão de arquiteta. | Indireta |
| 12 | "Como arquiteta, eu errei isso na minha casa com gatos." | Erro de projeto que o gato revelou. | Indireta |
| 13 | "Se eu fosse escolher o sofá de novo, escolheria este." | Material de estofado e gatos (opinião sua, sem garantia). | Sim (afiliado de sofá/revestimento) |
| 14 | "Gato não vê a casa como a gente: vê como parkour." | Prateleiras e nichos para os gatos. | Sim (prateleiras, arranhador) |
| 15 | "Por que meus gatos ignoram o arranhador de R$ 200." | O que funcionou e o que não. | Sim (arranhador) |
| 16 | "A janela é a TV dos meus gatos." | Cantinho da janela. | Sim (rede/tela, caminha de janela) |
| 17 | "Planta e gato: o que eu tirei de casa." | Escolha de plantas (consultar veterinário sobre toxicidade; não afirmar sozinha). | Indireta |
| 18 | "O cantinho dos gatos que ninguém vê, mas eu projetei." | Onde ficam comida, água e caixa. | Sim (comedouro, fonte) |
| 19 | "Projeto de reforma pensando em gato: o que eu mudaria." | Dicas de planta baixa para quem tem gato. | Indireta |
| 20 | "Meu piso aguentou cinco gatos? Resposta honesta." | Durabilidade real depois de anos. | Indireta |

### Pilar C: "Só tutor entende" (10)

| # | Gancho | Ideia central | Monetização |
|---|---|---|---|
| 21 | "Você vai levantar da cama porque o gato mandou." | Gato manda, tutor obedece. | Não |
| 22 | "Só quem tem gato sabe esse barulho de madrugada." | Zoomies às 3h. | Não |
| 23 | "Comprei caminha nova. Eles dormem na caixa." | Clássico da caixa de papelão. | Indireta |
| 24 | "Fui ao banheiro. Tenho plateia." | Gato que acompanha o tutor. | Não |
| 25 | "A gente finge que não gosta do gato mais bagunceiro, mas gosta." | Favorito secreto. | Não |
| 26 | "Pelo no café, pelo na roupa, pelo na vida." | Vida com pelo. | Sim (rolo, escova) |
| 27 | "O que eu falo para o gato quando ninguém está ouvindo." | A tutora conversando com os gatos. | Não |
| 28 | "Tutora de 5 gatos tentando trabalhar em casa." | Home office interrompido. | Indireta |
| 29 | "O gato derruba o copo olhando para mim." | O olhar de desafio. | Não |
| 30 | "Eu achei que ia ter um gato. Tenho cinco." | Como a família cresceu. | Não |

### Pilar D: Produtos / TikTok Shop (10)

| # | Gancho | Ideia central | Monetização |
|---|---|---|---|
| 31 | "Quando eu abro esse pacote, todo mundo aparece." | Petisco Wanpy: cena dos gatos correndo. Só o que você viu. | Sim (TikTok Shop) |
| 32 | "Testei o petisco com os cinco. Resultado honesto." | Cada gato reagiu de um jeito, inclusive os que não curtiram. Mostra que não é anúncio. | Sim |
| 33 | "O gato mais exigente da casa e esse petisco." | O exigente aceitou? Se não aceitou, conte. | Sim |
| 34 | "Petisco como hora de brincar com eles." | Uso como recompensa/brincadeira. Sem falar de treino ou saúde. | Sim |
| 35 | "Minha gaveta de petiscos virou um problema." | Organização do estoque em casa. | Sim |
| 36 | "Compras para os gatos que valeram a pena (e as que não)." | Lista honesta, com o que foi decepção. | Sim (vários links) |
| 37 | "O que eu comprei para gatos esse ano e usaria de novo." | Retrospectiva de fim de ano. | Sim |
| 38 | "Unboxing com gatos ajudando (ou atrapalhando)." | Chegada de caixa e o gato invade. | Sim |
| 39 | "O petisco que eu não compro mais, e por quê." | Honestidade gera confiança. Sem ataque a marca. | Indireta |
| 40 | "Como eu escolho produto para os gatos sem cair em propaganda." | Critério pessoal de compra. Sem afirmar nada técnico. | Indireta |

**Observação de risco:** nas ideias 17 (plantas) e 34 (petiscos), não dê orientação de saúde. Se alguém perguntar, indique um veterinário.

---

## O que eu não fiz ou não consegui verificar

- Tokscript: apenas 1 transcrição (Parte 2d). Sem amostra de padrões reais de abertura, duração e CTA.
- Nenhum dado oficial do TikTok sobre vídeo longo. O que há vem de blogs de terceiros.
- Não encontrei perfil brasileiro de tutora falando para a câmera para comparar.
- Não executei as skills; só as listei e li as descrições.
- Os gostos reais dos seus gatos e o que a Wanpy permite dizer em campanha (se houver parceria) não foram verificados. Cheque as regras da marca.
