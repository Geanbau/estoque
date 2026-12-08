# App de estoque da Baú Agrícola

Site publicado pelo GitHub Pages (ramo `main`, pasta raiz): https://geanbau.github.io/estoque/

Dono: Gean, que não programa. Responder em português simples.

## Atualizar o estoque (relatório novo)

Trocar **somente** `dados.json`, conferir o total contra o relatório e enviar para `main`. Formato:

- `date`: data do relatório novo; `prev`: data do relatório anterior (o `date` que estava antes).
- `items`: um por produto, agrupados por categoria na ordem HERBICIDAS, INSETICIDAS, FUNGICIDAS, ADJUVANTES / NUTRIENTES.
  - `n` nome, `p` princípio ativo, `c` categoria
  - `q`: quantidades `[Balsas, BF I, BF II, Graúna]`
  - `pq`: as mesmas quantidades no relatório anterior; `null` se o produto é novo
  - `gone: true`, com `q` zerado, para produto que acabou (estava no anterior e não está no novo)

O app pega o `dados.json` novo sozinho ao ser aberto com internet. O Pages leva 1 a 2 minutos para publicar.

## Mexer no app

`index.html` (tela), `sw.js` (funcionar sem internet; trocar `estoque-v1` só se mudar a lista de arquivos), `manifest.webmanifest` e `icone-*.png` (instalação e ícone).
O repositório é público: nunca guardar aqui senhas, preços ou relatórios originais.
