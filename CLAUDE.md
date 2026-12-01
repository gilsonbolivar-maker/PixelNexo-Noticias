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
3. **Nunca esqueça a fonte.** Sempre coloque o crédito e o link da matéria original em cada item. Se a fonte citou outra (ex.: “com informações do 97 News”), mantenha essa citação. **Sem fonte com link, a notícia não entra.** Não invente fonte nem URL.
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
3. Reescreva e coloque os `<article>` no `<main>`, na ordem certa: no mesmo dia, edição das 14h em cima, edição das 7h embaixo. Cada item com fonte e link. Sem fonte, não entra.
4. Atualize `.dateline` e `<title>` se for um boletim de outro dia. Às 7h, o index é página nova do dia; o dia anterior vai para `AAAA-MM-DD.html` quando essa estrutura estiver no ar (veja a seção "Duas edições por dia").
5. Confira o HTML (tags fechadas) e que cada link de fonte abre (HTTP 200).
6. **Inclusão automática autorizada em 1º/12/2026:** não é preciso mostrar o texto ao Gilson antes de publicar as edições das 7h e das 14h. As regras de reescrever, região, o que fica de fora e fonte em cada item continuam obrigatórias.
7. Publique: `git add index.html && git commit -m "Boletim DD de mês de AAAA" && git push origin main`. Se mexer em `sw.js`, `manifest.webmanifest`, ícones, fontes, `edicoes.json` ou páginas datadas, inclua esses arquivos no commit e suba o `VERSION` em `sw.js` (ex.: `pn-v6-AAAA-MM-DD-07h` ou `pn-v6-AAAA-MM-DD-14h`).
8. Espere o Pages atualizar e confira https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/ (o texto novo tem que aparecer).
9. A Cloudflare **atualiza sozinha** com o `git push` em `main`. O projeto Pages `pixelnexo-noticias` está ligado ao GitHub. O build copia `index.html`, `manifest.webmanifest`, `sw.js`, favicons, `fonts/` e `icons/` para `dist/` (o `CLAUDE.md` e o `README.md` não vão pro ar). Quando as páginas datadas entrarem no ar, o build também precisa copiar `edicoes.json` e os `AAAA-MM-DD.html`. Não invente token nem rode wrangler. Espere o deploy da Cloudflare e confira https://noticias.pixelnexo.com.br/.
10. O endereço principal continua sendo https://noticias.pixelnexo.com.br/.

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
2. Edite os `<article>` (regras de sempre; fonte em cada um; 14h em cima, 7h embaixo). A inclusão automática está autorizada (veja a seção "Duas edições por dia"): não precisa mostrar o texto antes de publicar.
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
- Inclusão automática autorizada (1º/12/2026): não precisa mostrar o texto antes de publicar. Fonte em cada item continua obrigatória.
- Suba o `VERSION` em `sw.js` (ex.: `pn-v6-AAAA-MM-DD-07h` ou `pn-v6-AAAA-MM-DD-14h`). O `sw.js` busca áudio na rede primeiro e não põe MP3 no cache de instalação.
- `git add index.html sw.js audio/ && git commit -m "Boletim DD de mês de AAAA com áudio" && git push origin main`
- A Cloudflare precisa copiar `audio/` para `dist`. Build correto: `mkdir -p dist && cp index.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png dist/ && cp -r fonts icons audio dist/`. Esse build **foi aplicado na Cloudflare em 1º/12, 13h47 (horário da Bahia)**, antes do push dos áudios. Não invente token nem use wrangler. Depois do deploy, confira que https://noticias.pixelnexo.com.br/audio/item-01.mp3 abre.

### Espaço
O Gilson combinou (1º/12) liberar espaço: `audio/` no site guarda **só o boletim atual**. O conjunto anterior vai para `~/PixelNexo-Noticias-voz/arquivo/<data>/` (passo 5). Não apague nada além disso sem ele decidir.

### Pronúncia
O Piper erra números com vírgula, ordinais, siglas e palavras em inglês ("data center", "megawatts", "Satoshi") e nomes raros ("Jhade"). Quando algo soar mal, reescreva só o texto falado (por extenso, separando sílabas ou trocando por sinônimo) e gere de novo.
- **Marca e Caetité na voz (Gilson aprovou em 1º/12):** no texto falado, escreva a marca como "Pícsel Nécsso" (com "Pixel Nexo" o Piper diz "pichéu nécsso"). Na abertura falada, use vírgula: "Pícsel Nécsso Notícias. Caetité, e região, …". Na página, continua "PixelNexo" e "Caetité e região". Só muda o texto falado.

## Botão Compartilhar (1º de dezembro de 2026)

- No topo, à direita, `#share-noticias` com as cores do pixelnexo.com.br (fundo #F6D732, ícone #1B0F00). Usa `navigator.share`; se não tiver, abre `https://wa.me/?text=` com o link https://noticias.pixelnexo.com.br/. Não mude sem o Gilson pedir.


## Duas edições por dia (7h e 14h) — 1º de dezembro de 2026

O Gilson pediu duas buscas por dia, no horário da Bahia (UTC-3): **7h** e **14h**. Também autorizou a inclusão automática das notícias, desde já, e reforçou: nunca esquecer de citar a fonte.

### Situação neste momento

- Estas regras de busca, ordem, fonte e inclusão automática valem desde já.
- A navegação de arquivo (páginas `AAAA-MM-DD.html`, botão **Voltar** e **seletor de datas** no fim da página) está descrita abaixo, mas **ainda não está no ar**. Não publique essa estrutura e não ligue cron, timer nem agenda sozinho.
- Enquanto a estrutura de arquivo não estiver no ar, as duas edições do mesmo dia ficam no `index.html`, com as das 14h em cima e as das 7h embaixo.

### Horários e ordem

- **7h:** busque notícias da região, reescreva, e **abra uma página nova no `index.html`**. O que estava no index (o dia anterior) vai para trás, numa página datada, quando essa estrutura estiver no ar. Na página nova entram só as notícias desta busca das 7h.
- **14h:** busque de novo, reescreva, e coloque as notícias novas **acima** das das 7h, na mesma página do dia. As das 7h permanecem embaixo.
- Na página, rotule as faixas: **Edição das 14h** e **Edição das 7h**. Se a busca das 14h ainda não aconteceu, a página do dia tem só a edição das 7h.

### Inclusão automática

Em 1º de dezembro de 2026 o Gilson autorizou a inclusão automática das notícias, desde já. **Não é preciso mostrar o texto a ele antes de publicar** o boletim das 7h ou das 14h. As outras regras continuam valendo: reescrever com as nossas palavras, priorizar a região, deixar de fora o que a regra 5 manda deixar de fora, e colocar fonte em cada item. O endereço principal, depois de publicado, continua sendo https://noticias.pixelnexo.com.br/.

### Fonte, sempre

**Nunca esqueça de citar a fonte.** Cada `<article class="item">` leva o crédito e o **link da matéria original** em `<p class="source">`. Se a fonte citou outra, mantenha essa citação. **Sem fonte com link, a notícia não entra.** Não invente fonte, URL, fato, número ou nome.

### Páginas do dia e arquivo (quando essa estrutura entrar no ar)

- `index.html` é sempre o dia de hoje (horário da Bahia).
- Dias anteriores: `AAAA-MM-DD.html` na raiz do site (ex.: `2026-12-01.html`). **Não use `rm`.** Para abrir o dia novo às 7h: `cp index.html AAAA-MM-DD.html` (use a data do boletim que está saindo do index), depois reescreva o `index.html` com a edição das 7h do dia novo. Se precisar substituir um arquivo datado que já existe, arquive o anterior com `mv` para `~/PixelNexo-Noticias-voz/arquivo/` e só então copie o novo no lugar. Nada se apaga.
- No **final da página** (depois do rodapé de crédito), em toda página de boletim:
  - **Voltar:** vai para o dia anterior que existir (o arquivo datado mais recente antes desta página). Não é o "voltar" do navegador. Se não houver dia anterior, o botão fica desativado.
  - **Seletor de datas:** lista só os dias que já têm página. "Hoje" aponta para `index.html`. Os outros apontam para `AAAA-MM-DD.html`.
- Para não ter de reescrever o seletor em todas as páginas antigas a cada manhã, use um `edicoes.json` na raiz, com a data de `hoje` e a lista de `dias` (`id`, `url`, `rotulo`). O script da página monta o seletor e decide o destino do Voltar. O service worker busca esse JSON na rede primeiro.
- PWA: o `start_url` continua `./` (quem abre o app cai no dia de hoje). Continuam o `manifest`, os ícones, as fontes e os botões **Ouvir** e **Compartilhar**. Cores: fundo `#16081F` / `#1A1020`, dourado do texto `#F5C518`, botão Compartilhar e o Voltar no padrão do pixelnexo.com.br (`#F6D732` no fundo, `#1B0F00` no ícone/texto). Nas páginas datadas, os caminhos de fontes, ícones e manifest são os mesmos do `index.html` (tudo na raiz do site).
- Compartilhar no index: https://noticias.pixelnexo.com.br/. Em página de outro dia, o link compartilhado é o dessa página (`https://noticias.pixelnexo.com.br/AAAA-MM-DD.html`), para a pessoa mandar aquele boletim pelo WhatsApp.
- Build da Cloudflare, quando essa estrutura entrar no ar: também copiar `edicoes.json` e os `AAAA-MM-DD.html` para `dist/`. Modelo: `mkdir -p dist && cp -f index.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png edicoes.json dist/ && cp -f [0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].html dist/ ; cp -r fonts icons audio dist/`. Não invente token nem use wrangler.

### Áudio (Piper) com duas edições

- A ordem dos `<article class="item">` na página continua mandando no arquivo: o primeiro item da página é `item-01.mp3`. Depois das 14h, as notícias da tarde vêm primeiro.
- "Ouvir o boletim" toca um único `audio/boletim.mp3` com o que está na página naquele momento (às 7h, só a manhã; depois das 14h, a tarde e em seguida a manhã). Introdução falada: "Pícsel Nécsso Notícias. Caetité, e região, …", com a data do `.dateline`. Na página, o texto continua "PixelNexo" e "Caetité e região".
- Às 14h, arquive o conjunto das 7h com `mv` (nunca `rm`) para `~/PixelNexo-Noticias-voz/arquivo/AAAA-MM-DD-07h/` e gere de novo **todos** os itens e o boletim do dia, nunca só os novos.
- `audio/` no site continua guardando **só o boletim atual** (o do `index.html`). Nos dias anteriores, o "Ouvir" cai na voz do aparelho se o MP3 daquele dia não estiver no site. Os MP3 antigos permanecem no arquivo da Oracle; nada se apaga.
- No texto falado das notícias não é preciso ler a linha "Fonte:". A fonte **não pode faltar** no HTML da página.

### Service worker

- A cada publicação de edição (7h e 14h), suba o `VERSION` em `sw.js`, no formato `pn-vN-AAAA-MM-DD-07h` ou `pn-vN-AAAA-MM-DD-14h`.
- Continue: página e `edicoes.json` na rede primeiro; fontes e ícones no cache; áudio na rede primeiro, sem MP3 no `addAll` da instalação; se estiver offline, mostre a última cópia.
- Não coloque todos os `AAAA-MM-DD.html` no `STATIC` da instalação (a lista cresceria sem parar). Quando a pessoa abrir um dia antigo, busque na rede e, se responder, pode guardar essa página no cache da versão atual.
- Não trate só o `index.html` no pedido de navegação: qualquer página do boletim nesta origem deve seguir a rede primeiro.

### Regras que não mudam

- Região: Caetité, Igaporã, Guanambi, Brumado, Livramento, Rio de Contas, Tanhaçu, Malhada de Pedras, Candiba, Sertão Produtivo, Sudoeste da Bahia.
- Deixe de fora, salvo se o Gilson pedir: mortes, acidentes fatais, crimes, afogamentos, violência, e notícia nacional ou de outra região sem ligação com aqui.
- Reescreva com as nossas palavras. Não copie a matéria.
- Arquive áudio e página antiga com `mv` ou `cp`. **Nunca use `rm`** em boletim, áudio ou página que não tenha sido combinado apagar.
- Isto não é a rádio. A Rádio Aurora está fora do ar. Não ligue stream, icecast, liquidsoap, agendador da rádio, PWA da rádio nem rotas de rádio no túnel.
- Nada sai em nome do Gilson (e-mail, WhatsApp, post) sem a autorização dele. Não fale de assuntos pessoais dele neste repositório. Não coloque no site nem no repositório endereço, telefone ou dado particular dele.
- Não mexa em `aurora`, `radio`, `n8n` nem nos outros registros de DNS.
