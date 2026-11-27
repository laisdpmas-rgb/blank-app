---
name: roteiro-video
description: Escreve roteiro/script de vídeo curto (15–45s) para TikTok Shop de produtos de casa, com gancho, falas, texto na tela, cenas e CTA. Use para "roteiro", "script", "vídeo de venda", "UGC", "demonstração".
---
# Roteiro de vídeo curto – TikTok Shop

Entrada: produto, ângulo (use o de `tiktokshop-produto` se existir), duração (padrão 30s), tom (padrão: pt-BR coloquial, sem exagero).

Formato de saída (tabela): **Tempo | Cena (visual) | Fala | Texto na tela**

Estrutura fixa:
- **0–3s Gancho**: dor ou resultado ("Parei de perder 10 min lavando isso") — nunca começar com "Oi gente".
- **3–10s Problema**: mostra a bagunça/dor real.
- **10–25s Demonstração**: produto resolvendo, 2–3 benefícios, 1 close do detalhe.
- **25–30s Prova + CTA**: avaliação/antes-depois, "clica no carrinho laranja", escassez só se for verdadeira.

Entregue também: 3 variações de gancho, legenda (≤ 150 caracteres + 3–5 hashtags), lista de planos/B-roll a filmar. Frases curtas, uma ideia por cena. Para ganchos aprofundados use `tt-hook-scripter`; para legenda final, `tt-caption-writer`.
