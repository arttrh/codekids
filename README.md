# CodeKids 🤖

Aprenda computação e programação brincando, com o robô **Bit**. Funciona como o Duolingo:
trilhas de lições curtas, XP, sequência de dias (🔥), corações e medalhas.

Site: https://codekids-one.vercel.app

## Como rodar no computador

É um site estático (HTML, CSS e JavaScript puro). Basta servir a pasta:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | Página única |
| `style.css` | Visual |
| `data1.js`, `data2.js` | Conteúdo das unidades, lições, dicas e perguntas |
| `app.js` | Lógica: trilha, lições, XP, sequência, medalhas |

## Onde ficam os dados

O progresso fica salvo **no navegador do aparelho** (`localStorage`, chave `codekids-v2`).

⚠️ Não mude essa chave nem a ordem das lições já existentes: o progresso é guardado como
`idDaUnidade-númeroDaLição`. Conteúdo novo deve ser adicionado **no final**.
