# PixelNexo Notícias — como fazer e gerenciar o boletim

O Gilson pediu em 1º de dezembro de 2026 que o Claude Code neste repositório saiba montar e cuidar do boletim.

## O que é

Página estática de notícias de **Caetité e região** (sudoeste da Bahia), com a identidade da PixelNexo.

- Site no ar: https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/
- Repositório: `gilsonbolivar-maker/PixelNexo-Noticias` (público)
- GitHub Pages: branch `main`, pasta `/` (raiz). Um `git push` em `main` publica. Pode levar de alguns segundos a um ou dois minutos.
- Arquivo da página: `index.html`. Fontes em `fonts/` (woff2). Não troque as fontes por link do Google Fonts sem o Gilson pedir.
- Trabalhe neste clone da Oracle (`~/PixelNexo-Noticias`). Não dependa de `/tmp`.

## Identidade visual (não mude sem o Gilson pedir)

- Fundo `#16081F` / `#1A1020`, texto branco, dourado `#F5C518`.
- Marca: hexágono em rede + PIXEL em branco sobre NEXO em dourado.
- Cada notícia é um `<article class="item">` com `<h2>`, um ou dois `<p>` e `<p class="source">`.
- Notícia que não é de hoje leva `<p class="when">Publicado em …</p>` acima do título.
- Data do cabeçalho (`.dateline`) e o `<title>` acompanham o dia do boletim, em português, horário da Bahia (UTC-3).

## Como escrever as notícias

1. Leia a matéria original. Confira data, números, nomes e o link.
2. **Reescreva com as nossas palavras.** Não copie o texto da fonte.
3. Sempre coloque a fonte com o link da matéria original. Se a fonte citou outra (ex.: “com informações do 97 News”), mantenha essa citação.
4. Priorize o que é da região: Caetité, Igaporã, Guanambi, Brumado, Livramento, Rio de Contas, Tanhaçu, Malhada de Pedras, Candiba, Sertão Produtivo, Sudoeste da Bahia.
5. **Deixe de fora**, salvo se o Gilson pedir: mortes, acidentes fatais, crimes, afogamentos, violência, e notícia nacional ou de outra região sem ligação com aqui. Em 28/11 houve um afogamento em Caetité que ficou de fora de propósito.
6. Textos curtos, claros, em português do Brasil. Um parágrafo por notícia, em geral.
7. Ordem: o mais novo em cima. Hoje sem `.when`; dias anteriores com `.when`.
8. Não invente fato, número, nome ou link. Se não confirmou, não entra.
9. Rodapé continua dizendo que os textos foram reescritos, com crédito e link, e que as matérias originais não foram copiadas.

## Modelo de item

```html
<article class="item">
  <h2>Título reescrito</h2>
  <p>Texto nosso, com o fato, o lugar e o essencial.</p>
  <p class="source">Fonte: <a href="URL-DA-MATERIA">Nome da fonte</a></p>
</article>
```

Item de outro dia:

```html
<article class="item">
  <p class="when">Publicado em 30 de novembro</p>
  <h2>Título reescrito</h2>
  <p>Texto nosso.</p>
  <p class="source">Fonte: <a href="URL">Nome da fonte</a></p>
</article>
```

## Rotina para atualizar

1. `cd ~/PixelNexo-Noticias && git pull`
2. Escolha as notícias (região, sem o que a regra 5 manda deixar de fora).
3. Reescreva e coloque os `<article>` no `<main>`, na ordem certa.
4. Atualize `.dateline` e `<title>` se for um boletim de outro dia.
5. Confira o HTML (tags fechadas) e que cada link abre (HTTP 200).
6. **Mostre ao Gilson o texto das notícias novas antes de publicar**, a não ser que ele tenha pedido explicitamente para publicar.
7. Com o ok dele: `git add index.html && git commit -m "Boletim DD de mês de AAAA" && git push origin main`. Se mexer em `sw.js`, `manifest.webmanifest`, ícones ou fontes, inclua esses arquivos no commit e suba o `VERSION` em `sw.js` (ex.: `pn-v3-AAAA-MM-DD`).
8. Espere o Pages atualizar e confira https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/ (o texto novo tem que aparecer).
9. A Cloudflare **atualiza sozinha** com o `git push` em `main`. O projeto Pages `pixelnexo-noticias` está ligado ao GitHub. O build copia `index.html`, `manifest.webmanifest`, `sw.js`, favicons, `fonts/` e `icons/` para `dist/` (o `CLAUDE.md` e o `README.md` não vão pro ar). Não invente token nem rode wrangler. Espere o deploy da Cloudflare e confira https://noticias.pixelnexo.com.br/. Não publique um texto que o Gilson ainda não aprovou.
10. Avise o Gilson com o link principal: https://noticias.pixelnexo.com.br/

Não apague notícia, arquivo ou commit antigo sem o Gilson decidir. Se precisar tirar algo da página, comente com ele antes. Não use `rm` em coisa que não foi combinado apagar.


## PWA e botão Ouvir (1º de dezembro de 2026)

O Gilson pediu o site instalável, responsivo, e o botão **Ouvir**.

- App instalável: `manifest.webmanifest` (nome PixelNexo Notícias, ícone PixelNexo), `sw.js` (página sempre busca a rede primeiro; fontes e ícones ficam em cache; se estiver offline, mostra a última página), ícones em `icons/`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`.
- Layout responsivo, sem barra de lado, de celular estreito a computador. Coluna até ~740px. Links de Fonte com área de toque maior no celular.
- **Ouvir** usa a voz do próprio aparelho (`speechSynthesis`, pt-BR). Não é servidor, não é áudio gravado e **não é a rádio**. Tem "Ouvir o boletim" no topo (Pausar / Continuar / Parar) e "Ouvir" em cada notícia. Lê título e texto; não lê data, fonte nem rodapé. Os botões são criados pelo script; não coloque botão dentro do `<article>` na mão. Se o aparelho não tiver voz, os botões ficam escondidos.
- Os 11 textos e o rodapé continuam iguais.

## O que este boletim não é

- Não é a rádio. A Rádio Aurora está fora do ar. Não ligue stream, icecast, liquidsoap, agendador, PWA da rádio nem rotas de rádio no túnel.
- Nada sai em nome do Gilson (e-mail, WhatsApp, post) sem a autorização dele.
- Não fale de assuntos pessoais do Gilson neste repositório.


## Onde o boletim está no ar (1º de dezembro de 2026)

- **Endereço principal, escolhido pelo Gilson:** https://noticias.pixelnexo.com.br/
- Cloudflare Pages, projeto `pixelnexo-noticias` (conta Gbolivarf), ligado ao GitHub `gilsonbolivar-maker/PixelNexo-Noticias`, branch `main`. Cada push em `main` publica. Build: `mkdir -p dist && cp index.html manifest.webmanifest sw.js favicon.svg favicon-32.png apple-touch-icon.png dist/ && cp -r fonts icons dist`, pasta de saída `dist`. Preview de outras branches está desligado. Endereço técnico: https://pixelnexo-noticias.pages.dev/
- DNS: CNAME `noticias.pixelnexo.com.br` → `pixelnexo-noticias.pages.dev`, com proxy da Cloudflare. Não mexa em `aurora`, `radio`, `n8n` nem nos outros registros.
- GitHub Pages continua no ar: https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/
- No site vão `index.html`, o PWA (`manifest.webmanifest`, `sw.js`, favicons, `icons/`) e `fonts/`. Não publique `CLAUDE.md`, `README.md` nem imagens de prévia.

## Status em 1º de dezembro de 2026

No ar está o boletim com as notícias de exemplo mais estas da Rádio 88 FM, reescritas: Barragem Luiz Vieira acima de 50%; teto do colégio Eva Rocha em Tanhaçu; prefeituras do Sudoeste e o orçamento de 2027; sorteio da Casa do Idoso Dom Hélio Paschoal em Livramento. O item de data centers em Igaporã e Caetité também tem a 88 FM como fonte.
