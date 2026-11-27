# Plano de atualização semanal

| Dia | Tarefa | Agente / ferramenta | Saída |
|---|---|---|---|
| Seg | Tendências e sinais novos (Google Trends, Pinterest Trends, imprensa BR/EUA) | A1 Trend Hunter · WebSearch (+ Ryze quando reconectar) | `inbox/trend.csv` |
| Seg | Threads novas e perguntas repetidas (r/Catification, r/CatAdvice, r/CatBehavior, comunidades BR) | A2 Social Listening | `inbox/social.csv` |
| Ter | Papers/diretrizes novos (Frontiers, JFMS, JVB, PubMed) | A4 Comportamento | `inbox/ciencia.csv` |
| Ter | Soluções espaciais e projetos | A3 Gatificação | `inbox/gatif.csv` |
| Qua | Produtos novos e preços; checar segurança | A5 Produtos | `inbox/produtos.csv` |
| Qua | 10 posts mais fortes dos perfis monitorados | A6 Concorrência · Tokscript | `inbox/conc.csv` |
| Qui | Transformar em ideias e ganchos | A7 Strategist | linhas novas |
| Qui | Dedupe, checagem de fonte/data, pontuação | A8 Curador | banco atualizado |
| Sex | Alimentar o banco com **desempenho real** (views, salvamentos, compartilhamentos) e recalibrar pesos | Você + Curador | pesos revisados |

**Regras:** nada entra sem link e data; tendência = ≥3 observações em ≥2 semanas (senão "pico"); ciência e saúde só com fonte primária; ideia com score ≥85 vira roteiro na semana; todo ciclo remove duplicatas (mesmo tema+subtema).

**Automação:** `CronCreate` só dura a sessão (30 dias no máximo). Para ser durável, crie um *scheduled task* de nuvem (peça a mim) que rode `A1–A8` toda segunda e grave em Notion/Drive. Revisão veterinária mensal de todo conteúdo de saúde.
