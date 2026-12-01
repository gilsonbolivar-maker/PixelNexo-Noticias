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
- **Ouvir** toca os áudios gravados com o Piper (ver seção abaixo). Se um MP3 faltar, cai na voz do aparelho (`speechSynthesis`, pt-BR). **Não é a rádio**. Tem "Ouvir o boletim" no topo (Pausar / Continuar / Parar) e "Ouvir" em cada notícia. Lê título e texto; não lê data, fonte nem rodapé. Os botões são criados pelo script; não coloque botão dentro do `<article>` na mão. Se o aparelho não tiver voz, os botões ficam escondidos.
- Os 11 textos e o rodapé continuam iguais.

## O que este boletim não é

- Não é a rádio. A Rádio Aurora está fora do ar. Não ligue stream, icecast, liquidsoap, agendador, PWA da rádio nem rotas de rádio no túnel.
- Nada sai em nome do Gilson (e-mail, WhatsApp, post) sem a autorização dele.
- Não fale de assuntos pessoais do Gilson neste repositório.


## Onde o boletim está no ar (1º de dezembro de 2026)

- **Endereço principal, escolhido pelo Gilson:** https://noticias.pixelnexo.com.br/
- Cloudflare Pages, projeto `pixelnexo-noticias` (conta Gbolivarf), ligado ao GitHub `gilsonbolivar-maker/PixelNexo-Noticias`, branch `main`. Cada push em `main` publica. Build: `mkdir -p dist && cp index.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png dist/ && cp -r fonts icons audio dist/`, pasta de saída `dist`. Preview de outras branches está desligado. Endereço técnico: https://pixelnexo-noticias.pages.dev/
- DNS: CNAME `noticias.pixelnexo.com.br` → `pixelnexo-noticias.pages.dev`, com proxy da Cloudflare. Não mexa em `aurora`, `radio`, `n8n` nem nos outros registros.
- GitHub Pages continua no ar: https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/
- No site vão `index.html`, `audio/`, o PWA (`manifest.webmanifest`, `sw.js`, favicons, `icons/`) e `fonts/`. Não publique `CLAUDE.md`, `README.md` nem imagens de prévia.

## Status em 1º de dezembro de 2026

No ar está o boletim com as notícias de exemplo mais estas da Rádio 88 FM, reescritas: Barragem Luiz Vieira acima de 50%; teto do colégio Eva Rocha em Tanhaçu; prefeituras do Sudoeste e o orçamento de 2027; sorteio da Casa do Idoso Dom Hélio Paschoal em Livramento. O item de data centers em Igaporã e Caetité também tem a 88 FM como fonte.

## Áudios do boletim com Piper (1º de dezembro de 2026)

O Gilson gostou da voz da Oracle e pediu áudio em cada notícia. É de graça: roda nesta VM, sem API nem mensalidade.

### O que existe
- Motor: Piper (binário local) + voz `pt_BR-faber-medium` (masculina, neural, 22 kHz), tudo em `~/PixelNexo-Noticias-voz/` (fora do git). Nada instalado no sistema.
  - `piper/piper`, `voices/pt_BR-faber-medium.onnx(.json)`
  - `scripts/textos/intro.txt` e `scripts/textos/item-NN.txt`: **texto falado** (o que a voz lê)
  - `scripts/textos_falados.py`: fonte desses textos (INTRO + lista ITEMS); `python3 scripts/textos_falados.py scripts/textos` regrava os .txt
  - `scripts/gerar-mp3.sh`: gera tudo. Rode: `bash ~/PixelNexo-Noticias-voz/scripts/gerar-mp3.sh`
  - Saída: `site-audio/` (boletim.mp3, item-01..11.mp3, cues.json); trabalho em `wav/`, `mp3/`, log em `gerar-log.txt`
- No site: `audio/boletim.mp3`, `audio/item-01.mp3` … `item-11.mp3`, `audio/cues.json`. MP3 mono 96 kbps, volume normalizado.
- Tempo: ~1,5 min para gerar o boletim inteiro (~6 min de áudio). Uma notícia ~5–10 s.
- Hoje o script gera exatamente `item-01`..`item-11` (lista fixa no laço e no Python do concat). Se o número de notícias mudar, ajuste os dois lugares no `gerar-mp3.sh`.

### Como a página usa
- "Ouvir o boletim" toca `audio/boletim.mp3`; o destaque da notícia em andamento vem de `audio/cues.json` (início/fim de cada item no boletim).
- O "Ouvir" da N-ésima notícia na página toca `audio/item-NN.mp3` (NN = posição, 01 em cima). **A ordem dos `<article>` define o arquivo.**
- Os botões são criados pelo script; não coloque botão dentro do `<article>` na mão.
- Se um MP3 faltar ou der erro, aquele item/boletim cai na voz do aparelho.
- Um áudio por vez; Pausar/Continuar/Parar; `preload="metadata"`.

### Passo a passo quando o boletim mudar
1. `cd ~/PixelNexo-Noticias && git pull`
2. Edite os `<article>` (regras de sempre; mostre o texto ao Gilson).
3. Escreva o **texto falado** de cada notícia em `scripts/textos_falados.py` (título + texto; sem data `.when`, sem Fonte, sem rodapé), **na mesma ordem da página**. Atualize `INTRO` com a data do `.dateline`. Expanda para a voz:
   - números e porcentagens: "51,23%" → "cinquenta e um vírgula vinte e três por cento"; "1,5 milhão" → "um milhão e quinhentos mil"
   - datas: "1º" → "primeiro"; "quarta (2)" → "quarta, dia dois"; anos por extenso
   - "R$ 35 mil" → "trinta e cinco mil reais"; "8h às 14h" → "oito horas às quatorze horas"; "nº 302" → "número trezentos e dois"; "Dra." → "Doutora"; "17º BPM" → "décimo sétimo Batalhão de Polícia Militar"; "m³" → "metros cúbicos"; "5 MW" → "cinco megawatts"
   - siglas soletradas com espaço: "U B S", "F P M", "I C M S", "C G N"; "INMET" → "Inmet"
   - "PixelNexo" → "Pixel Nexo"; tire travessões e aspas; tire parênteses
   - **Não mude o sentido.** O texto da página continua o original.
4. `python3 ~/PixelNexo-Noticias-voz/scripts/textos_falados.py ~/PixelNexo-Noticias-voz/scripts/textos`
5. Arquive o conjunto atual antes de trocar: `mkdir -p ~/PixelNexo-Noticias-voz/arquivo/AAAA-MM-DD && mv ~/PixelNexo-Noticias/audio/* ~/PixelNexo-Noticias-voz/arquivo/AAAA-MM-DD/` (data do boletim antigo).
6. `bash ~/PixelNexo-Noticias-voz/scripts/gerar-mp3.sh` (gera itens, boletim com vinheta + pausas de 0,65 s, e cues.json).
7. `cp ~/PixelNexo-Noticias-voz/site-audio/* ~/PixelNexo-Noticias/audio/`
8. Se entrou, saiu ou mudou a ordem de notícia: regenere **todos** os itens e o boletim, nunca só um.

### Conferir antes de mostrar
- Número de `item-NN.mp3` = número de `<article class="item">` na página; nenhum arquivo vazio.
- `gerar-log.txt`: `words_per_sec` entre ~2,4 e 3,1 em todos (fora disso, algo foi cortado ou travou).
- `cues.json` tem um item por notícia e `total` ≈ duração do boletim.
- Textos da página iguais, menos as notícias novas aprovadas.
- Ouça pelo menos o começo de um item se puder.

### Publicar
- Mostre ao Gilson antes, a não ser que ele tenha dito explicitamente para publicar.
- Suba o `VERSION` em `sw.js` (ex.: `pn-v4-AAAA-MM-DD`). O `sw.js` busca áudio na rede primeiro e não põe MP3 no cache de instalação.
- `git add index.html sw.js audio/ && git commit -m "Boletim DD de mês de AAAA com áudio" && git push origin main`
- A Cloudflare precisa copiar `audio/` para `dist`. Build correto: `mkdir -p dist && cp index.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png dist/ && cp -r fonts icons audio dist/`. Esse build **foi aplicado na Cloudflare em 1º/12, 13h47 (horário da Bahia)**, antes do push dos áudios. Não invente token nem use wrangler. Depois do deploy, confira que https://noticias.pixelnexo.com.br/audio/item-01.mp3 abre.

### Espaço
O Gilson combinou (1º/12) liberar espaço: `audio/` no site guarda **só o boletim atual**. O conjunto anterior vai para `~/PixelNexo-Noticias-voz/arquivo/<data>/` (passo 5). Não apague nada além disso sem ele decidir.

### Pronúncia
O Piper erra números com vírgula, ordinais, siglas e palavras em inglês ("data center", "megawatts", "Satoshi") e nomes raros ("Jhade"). Quando algo soar mal, reescreva só o texto falado (por extenso, separando sílabas ou trocando por sinônimo) e gere de novo.
- **Marca e Caetité na voz (Gilson aprovou em 1º/12):** no texto falado, escreva a marca como "Pícsel Nécsso" (com "Pixel Nexo" o Piper diz "pichéu nécsso"). Na abertura falada, use vírgula: "Pícsel Nécsso Notícias. Caetité, e região, …". Na página, continua "PixelNexo" e "Caetité e região". Só muda o texto falado.

## Botão Compartilhar (1º de dezembro de 2026)

- No topo, à direita, `#share-noticias` com as cores do pixelnexo.com.br (fundo #F6D732, ícone #1B0F00). Usa `navigator.share`; se não tiver, abre `https://wa.me/?text=` com o link https://noticias.pixelnexo.com.br/. Não mude sem o Gilson pedir.
