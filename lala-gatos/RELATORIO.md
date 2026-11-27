# Lala com Gatos — Inteligência de Conteúdo · Rodada 1 (2026-11-27)

> **Leia antes:** esta rodada usou busca web (resumos de resultados). **Nenhuma página foi aberta na íntegra** e eu **não tenho acesso direto** a TikTok, Instagram, Pinterest, YouTube, Google Trends nem à API do Reddit. Onde digo "tendência", é sinal de imprensa/mercado, não métrica de plataforma. Toda fonte está marcada "abrir e confirmar". Notas 1–5 são julgamento editorial, não dado.

## 1. Diagnóstico de ferramentas (verificado no ambiente)

| Ferramenta | Status | Função para o Lala | Limitações | Prioridade |
|---|---|---|---|---|
| **WebSearch** | Ativo (funcionou) | Imprensa, mercado, papers, espelhos de Reddit | Só EUA; não indexa TikTok/IG direito; sem Reddit oficial; sem volumes | Alta |
| **Tokscript** (conector) | Conectado | Transcrições e posts de TikTok/Instagram/YouTube de perfis e Shorts; biblioteca | Não testado nesta rodada; precisa dos perfis-alvo | **Alta** (rodada 2: concorrência e formatos) |
| **Notion** (conector) | Conectado | Banco de ideias com visualizações (Tabela/Galeria/Kanban) | Não criei nada lá sem sua escolha de destino | Alta |
| **Google Drive / Calendar** | Conectados | Guardar relatórios; agendar revisão semanal | Sheets **não conectado** (só Drive) | Média |
| **Supabase** | Conectado | Banco SQL se o banco crescer, com histórico por semana | Exige projeto e esquema; excesso por ora | Baixa |
| **Canva / Figma / Descript** | Conectados | Produção: carrosséis, Pinterest, edição | Não é pesquisa | Média (produção) |
| **Skills**: `deep-research`, `content-strategy`, `competitor-teardown`, `viral-tiktok-content`, `agency-tiktok-strategist`, `tiktok-skills:tt-trend-mapper / tt-audience-insights / tt-content-planner / tt-hook-scripter`, `brainstorming`, `council`, `xlsx`, `docs` | Instaladas | Métodos de pesquisa, ganchos, planejamento, planilhas | `tt-audience-insights` depende de Apify (credencial); não rodei | Média/Alta |
| **Subagentes** (Explore, general-purpose, `fork`) | Disponíveis | Rodar pesquisas independentes em paralelo | Só uso com sua autorização; eu pesquisei em linha | Alta |
| **CronCreate / ScheduleWakeup / triggers cloud** | Disponíveis | Atualização semanal automática | CronCreate só vive na sessão e expira em 30 dias; trigger cloud é o durável | Alta |
| GitHub plugin, Ryze (Google Ads) | **Falharam ao conectar** (proxy 403) | Ryze daria volume de busca (Keyword Planner) | Indisponível agora | Alta se voltar |
| Gmail, Google Sheets, Slides | Não conectados | — | — | — |
| `cats-automation` | Instalada | **Não é sobre gatos**: automação de "Cats" (ATS de recrutamento) | Irrelevante | Ignorar |
| Skills `ornali-afiliados`, Regulariza Saúde | Instaladas | Outras marcas suas; `ornali-afiliados` serve de modelo para aviso de afiliado | Não aplicam ao Lala | Baixa |
| Plugins claude.ai | Nenhum | — | — | — |

**Lacunas reais:** não existe skill instalada de social listening, Reddit nem pesquisa científica veterinária. Recomendo **criar 2 skills próprias** (`skill-creator`): `lala-curadoria` (pontuação + dedupe + checagem de fonte) e `lala-social-listening` (protocolo de coleta de threads). Não instalei nada.

## 2. Arquitetura recomendada

```
        ┌───────── Rodada semanal (paralelo) ─────────┐
 A1 Trend Hunter ─┐
 A2 Social Listening ─┤
 A3 Gatificação ─┤      → pasta /inbox (1 CSV por agente, mesmo esquema)
 A4 Comportamento ─┤
 A5 Produtos ─┤
 A6 Concorrência ─┘
              ↓
 A7 Content Strategist  (transforma achados em ideias/ganchos)
              ↓
 A8 Curador  (dedupe, checa fonte e data, pontua, define status) → Banco (Notion/XLSX)
```
- **Paralelo:** A1–A6 (independentes). **Sequencial:** A7 depois, A8 por último.
- **Contrato de saída:** todos gravam linhas no esquema do `ideias.csv` + `Fonte`, `Data da fonte`, `Tipo de evidência`. A8 recusa linha sem fonte ou sem data.
- **Regra de evidência:** A4 só aceita paper/diretriz veterinária; A2 e A1 classificam como "experiência de usuários"; A5 nunca afirma venda sem dado.
- Execução: eu coordeno e disparo subagentes **quando você autorizar**; o agendamento semanal fica em trigger cloud (ver `ATUALIZACAO_SEMANAL.md`).

## 3. O que a pesquisa realmente mostrou

**Mercado (sinais, não vendas de produtos)**
- EUA: 53 mi de lares com gato (39%, +5%) — [Petfood Industry/APPA](https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15834866/report-cat-ownership-grows-to-53-million-us-households). Gato é a categoria que mais cresce — [Euromonitor, nov/2025](https://www.euromonitor.com/newsroom/press-releases/november-2025/pet-care-market-experiences-shift-as-feline-favouritism-drives-growth).
- Global: "Catnomics" >€100 bi — [Euronews, 18/11/2026](https://www.euronews.com/2026/11/18/catnomics-global-cat-market-exceeds-100bn-and-drives-pet-economy) (definições variam).
- Brasil: mercado pet >R$76 bi em 2025, +12,1% projetado — [Band, 14/04/2026](https://www.band.com.br/pets/noticias/pai-e-mae-de-pet-tutores-focam-em-longevidade-e-faz-mercado-crescer-12-202604141839). População de gatos: **30,8 mi a 33,3 mi** conforme a fonte (divergência).
- Lacuna de oferta: pesquisa citada pela Freedonia diz que 72% dos tutores sentem que o mercado trata gato como "segunda classe" (primário **não aberto**).

**Gatificação / design:** "catitetura", móveis de parede multifuncionais, materiais naturais, caixa de areia disfarçada. Fontes: [AOL](https://www.aol.com/lifestyle/catitecture-kitty-centric-home-design-150000825.html), [Tribesigns](https://tribesigns.com/blogs/furniture-knowledge/top-trending-cat-furniture-of-2026), [Domino](https://www.domino.com/content/pinterest-cat-home-design-trend/) (data do dado do Pinterest **não confirmada**, pode ser de 2022).

**Ciência utilizável (a melhor matéria-prima de autoridade)**
- Tutores perdem sinais de desconforto: 368 participantes, >44% ainda interagiam — [Univ. Adelaide, 11/11/2025](https://www.adelaide.edu.au/newsroom/news/list/2025/11/11/cats-hard-to-read-people-missing-distress-signals).
- Brinquedos e puzzles associados a menos busca de atenção em gatos indoor (4 semanas, **sem grupo controle**) — [Hoff et al., 2026](https://animalethics.ku.dk/companion-animals/behavior/dealing-with-annoying-cats/).
- Xixi fora da caixa como sintoma ambiental (caixa pequena, limpeza rara) — [LJMU](https://researchonline.ljmu.ac.uk/id/eprint/28509/3/Multifactorial%20drivers%20of%20house-soiling%20behaviour%20in%20domestic%20cats%20%28Felis%20catus%29-effects%20of%20social%20environment%2C%20management%2C%20care%20and%20health.pdf).
- Tensão entre gatos em 62–87% dos lares multigato; **mas** um estudo achou que número de recursos não previu conflito — o mito "uma caixa a mais" tem evidência **debatida** (bom conteúdo "mito x evidência").
- **Descartar:** posts do dev.to com "78% menos problemas" e "14.000 gatos" — não verificáveis.

**Brasil:** gatificação é pauta de imprensa regional e de varejo (Petz, RIC, ArchDaily). Arquiteto com passagens secretas teve 720 mil views no Instagram ([ND Mais, abr/2024](https://ndmais.com.br/animais/pets/apartamento-felino-arquiteto-cria-passagens-secretas-para-agucar-instintos-de-gatos-em-imovel/)). Areia biodegradável lidera pedidos em SP no [Mapa Shopee](https://mercadoeconsumo.com.br/13/04/2026/ecommerce/do-retrovisor-a-areia-para-gatos-o-que-cada-estado-mais-compra-na-shopee/amp/). **Não achei** nenhum criador brasileiro posicionado em *arquitetura felina + comportamento + vida real multigato* — isso é indício de espaço, **não prova**.

**Reddit:** só via espelhos do r/Catification. Dores recorrentes: sem furar parede, parede curva, closet vira quarto de gatos, gato idoso (árvore x prateleira). r/CatAdvice, r/CatBehavior e comunidades brasileiras **não foram acessados** → rodada 2.

## 4. Concorrência (rodada 1 = mapa de partida, não análise)
Nomes encontrados em fontes (perfil/follower **não verificados**): Jackson Galaxy e Kate Benjamin (origem do termo *Catification*), Pam Johnson-Bennett, Mieshelle Nagelschneider (The Cat Behavior Clinic), Dr. Marci Koski, "Cats of Brutalism" (arquitetura+gato), OGato Design (produtos, BR), portais Petz/Petlove. **Falta:** lista real de criadores BR no TikTok/IG. Plano: usar **Tokscript** nos perfis que você me passar para extrair posts, transcrições e formatos.
**Hipótese de diferenciação (a validar):** ninguém que eu tenha encontrado une planta baixa + evidência + humor + 5 gatos reais.

## 5. Sistema de pontuação (0–100)
`Score = 20 × (0,22·Viral + 0,22·Salvamento + 0,14·Comercial + 0,14·Autoridade + 0,10·Facilidade + 0,18·Diferenciação) × (0,85 + 0,03·Pilares)`
- Pilares (0–5): problema real · informação útil · apelo visual · identificação emocional · compartilhável. Com 5 pilares o multiplicador é 1,00.
- Prioridade: **A+ ≥85 · A ≥75 · B ≥65 · C <65**. No XLSX o score é **fórmula viva** — mude as notas e recalcula.
- "Interesse do público" entra pelos campos Viral/Salvamento; **substituir por dados reais** (views, salvamentos) conforme você publicar.
- Resultado desta rodada: 13 A+, 36 A, 47 B, 4 C.

## 6. Entrega (arquivos nesta pasta)
`lala-banco-de-ideias.xlsx` (aba principal + 10 visualizações + 30 problemas + 20 tendências + 30 produtos + fontes), CSVs equivalentes (importáveis no Notion/Sheets), `views/*.csv`. As visualizações são **recortes estáticos**; no Notion/Sheets recrie como filtros. Regere com `python3 build.py` após editar `dados.py`.

## 7. Limites desta rodada
1. Sem métricas de plataforma; 2. fontes não abertas; 3. Reddit só por espelho; 4. 47 ideias sem fonte (marcadas "Hipótese editorial") **não são fatos**: são pautas a validar; 5. 30 produtos = categorias, sem marcas nem vendas; 6. concorrentes BR não mapeados; 7. conteúdo de saúde é educativo, sem diagnóstico, e deve ser revisado por veterinário antes de publicar.
