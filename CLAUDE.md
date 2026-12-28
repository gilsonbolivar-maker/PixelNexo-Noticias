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

**Marca e “Boletim de Notícias” (4 de dezembro de 2026, pedido do Gilson):** a marca no topo permanece **PixelNexo Notícias**, exatamente como está: o wordmark Pixel/Nexo e o `<span class="section-name">Notícias</span>`. Mantenha também o `<div class="section-block">` com o `<span class="section-name">Notícias</span>` e o `<span class="horarios">ATUALIZA ÀS:<br>07h/14h/19h</span>` (horários das edições, pedido do Gilson em 8/12/2026) exatamente como estão; nunca remova nem altere. Não troque esse texto, o `<title>`, o `manifest` nem o `SHARE_TITLE`. O botão do áudio no `.listen-bar` (`#listen-all`) e o `aria-label` do grupo passam a ser **“Ouvir o Boletim de Notícias”**. O “▶ Ouvir” de cada notícia não muda. **Ao reescrever o `index.html` (edições das 7h, das 14h ou extra), mantenha a marca e esse rótulo do botão.** Não altere o rótulo nas páginas de arquivo (`AAAA-MM-DD.html` de dias anteriores). A abertura falada é “Picseunexo Notícias” (pronúncia corrigida por Gilson em 20/12/2026: dizer “picseunexo”, nunca “pichelnexo”).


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
5. **Casos de polícia e crime entram**, desde 3 de dezembro de 2026 (o Gilson pediu: “Vamos por casos de polícia sim”). Escreva em tom neutro e factual, só com o que a polícia ou a fonte oficial afirma, sem especulação. Não cite nome nem qualquer dado que identifique menor ou vítima. Sem detalhe gráfico e sem tom sensacionalista. **Sem fonte com link, a notícia não entra.** Notícia nacional ou de outra região, sem ligação com aqui, continua de fora, salvo se o Gilson pedir. Acidentes fatais e afogamentos só entram quando forem caso de polícia ou fato oficial da região, no mesmo tom. (Até 3/12 esses temas ficavam de fora; um afogamento em Caetité, em 28/11, ficou de fora de propósito, sob a regra antiga.)
6. Textos curtos, claros, em português do Brasil. Um parágrafo por notícia, em geral.
7. Ordem: o mais novo em cima. Hoje sem `.when`; dias anteriores com `.when`.
8. Não invente fato, número, nome ou link. Se não confirmou, não entra.
9. Rodapé continua dizendo que os textos foram reescritos, com crédito e link, e que as matérias originais não foram copiadas.

## Casos de polícia (3 de dezembro de 2026)

O Gilson pediu, em 3/12/2026: “Vamos por casos de polícia sim”. A regra 5 passou a **permitir** essas matérias nas edições das 7h, das 14h e nas atualizações extras, e também quando ele manda um link.

- Só entra o que tiver **fonte com link** que abra, e que seja da região (ou que o Gilson tenha pedido).
- Tom **neutro e factual**. Use apenas o que a polícia ou a fonte oficial afirma. Não especule, não antecipe culpa e não acrescente detalhe que a fonte não deu.
- **Nunca** cite nome, apelido, endereço, escola, parentesco ou qualquer dado que identifique menor ou vítima.
- Sem detalhe gráfico (descrição de ferimento, cena ou violência) e sem tom sensacionalista.
- Os filtros locais continuam: do Caetité Acontece, do G1 Bahia Caetité e do TCM-BA Caetité, só entra o que for de Caetité.

## Fontes para buscar (atualizado em 2 de dezembro de 2026)

Em cada edição das 7h e das 14h, procure notícias de Caetité e região nestes sites (e em outros da região, se a matéria tiver link que abra):

- Rádio 88 FM
- Agora Sudoeste
- Achei Sudoeste
- iGuanambi
- Bahia Notícias (só o que for da região)
- **HR Bahia** (https://hrba.com.br/), "Notícias de Caetité e Região". O Gilson pediu para incluir em 2/12/2026. É um WordPress, e o feed https://hrba.com.br/feed/ funciona (HTTP 200) com as matérias mais novas. Mesmo assim, abra a matéria original antes de escrever. Vale para Caetité e a região toda. Ignore o que for só estadual (por exemplo SEFAZ e GovBa), nacional ou de outra região, as transmissões "AO VIVO". Casos de polícia e crime deste site entram, no tom neutro da regra 5. Reescreva com as nossas palavras; não copie o texto. O crédito é `Fonte: <a href="URL-DA-MATERIA">HR Bahia</a>`.
- **Caetité Acontece** (https://caetiteacontece.com.br/) — o Gilson pediu para incluir em 2/12/2026 e, no mesmo dia, para filtrar: **deste site, só entra matéria que seja sobre Caetité (a cidade/o município) ou que fale de Caetité de forma central.** Ignore notícia estadual, nacional e de outros municípios, mesmo da região (por exemplo Palmas de Monte Alto ou Guanambi), quando a fonte for este site. As outras fontes da lista continuam valendo para a região inteira. Vale a regra 5: casos de polícia e crime entram, em tom neutro, sem identificar menor ou vítima. Não confie em `/feed/` nem em `/rss` (dão 404); abra a capa e a matéria original. O crédito é `Fonte: <a href="URL-DA-MATERIA">Caetité Acontece</a>`.
- **G1 Bahia – Caetité** (https://g1.globo.com/ba/bahia/cidade/caetite/) — o Gilson pediu para incluir em 2/12/2026. A página abre (HTTP 200, HTML legível, não depende só de JavaScript; não há RSS nessa URL). A lista mistura notícia da Bahia com o que cita Caetité. **Deste endereço, só entra matéria que faça referência a Caetité (a cidade/o município).** Ignore estadual, nacional e outros municípios, mesmo que apareçam nessa página (por exemplo Guanambi). Vale a regra 5: casos de polícia e crime entram, em tom neutro, sem identificar menor ou vítima. O crédito é `Fonte: <a href="URL-DA-MATERIA">G1 Bahia</a>`.
- **TCM-BA – Caetité** (https://www.tcm.ba.gov.br/municipio-post/caetite/) — o Gilson pediu para incluir em 2/12/2026. Página oficial do Tribunal de Contas dos Municípios da Bahia sobre Caetité (HTTP 200, HTML legível). Tem dados do município, decisões de contas e uma lista “Notícias do Município” que também traz matéria de outras cidades. **Deste endereço, só entra o que fizer referência a Caetité (a cidade/o município).** Ignore Brumado, Urandi e demais municípios, mesmo da inspetoria. Os itens são decisões e contas oficiais: escreva com neutralidade e só o que a fonte afirma, sem acusação além do que o TCM publicou. Vale a regra 5: casos de polícia e crime entram, em tom neutro, sem identificar menor ou vítima. O crédito é `Fonte: <a href="URL-DA-MATERIA">TCM-BA</a>`.

**Sem fonte com link, a notícia não entra.** Não invente fonte nem URL. Confira que cada link abre (HTTP 200).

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

## Notícia que o Gilson manda com link (2 de dezembro de 2026)

Quando o Gilson manda uma matéria de outro site (link, às vezes com foto), ela entra mesmo que seja nacional ou de fora da região, porque foi ele que pediu. Antes de publicar:

1. **Confira a veracidade.** Abra a matéria original e confira data, números, nomes, instituições e de onde a informação veio (por exemplo, a revista científica citada). O Gilson elogiou essa conferência: mantenha sempre. Se algo não bater ou o link não abrir, não publique e avise.
2. Reescreva com as nossas palavras, sem exagerar o que a fonte diz. Estudo em animal ou fase experimental fica claro no título ou no texto.
3. Use `.when` com a data da matéria se ela não for de hoje. O crédito é `Fonte: <a href="URL">Nome do site</a>`, mantendo a citação que a fonte fizer ("com informações de …").
4. Para a foto, prefira a versão maior publicada pela própria fonte (`og:image`) e copie o crédito que a fonte deu (ex.: "Reprodução").

## Notícia da Redação PixelNexo (combinado em 2 de dezembro de 2026)

O Gilson pode mandar notícia escrita por ele. **Como reconhecer:** o texto termina com "da redação" (ou "Da redação"). Nesse caso:

1. Melhore a redação: título claro, texto curto em português do Brasil, sem mudar fato, nome, número nem sentido. Não acrescente nada que ele não disse. Tire o "da redação" do corpo do texto.
2. O crédito é `<p class="source">Fonte: <a href="https://noticias.pixelnexo.com.br/">Redação PixelNexo</a></p>`. Isto é a exceção à regra "sem fonte com link, não entra": vale só para o que o Gilson mandar com "da redação". Notícia que a gente pesquisa continua precisando da fonte original com link.
3. Entra no topo do `<main>` da página de hoje, numa faixa nova `<section class="edition" id="edicao-extra-HHMM">` com o título "Atualização das HH:MM" (horário da Bahia). Siga as regras da atualização extra: não apague, não reescreva e não reordene faixas já publicadas.
4. **Se vier com imagem**, ponha a imagem no item. Converta para WebP (largura máxima de 1200 px, qualidade de cerca de 80) e salve em `icons/fotos/AAAA-MM-DD-palavra-chave.webp`, com nome único (não sobrescreva). Use este modelo, entre o `<h2>` e o texto:
   ```html
   <figure class="foto">
     <img src="icons/fotos/AAAA-MM-DD-nome.webp" alt="Descrição curta do que aparece na foto" width="1200" height="800" loading="lazy" decoding="async">
     <figcaption>Foto: Redação PixelNexo</figcaption>
   </figure>
   ```
   Ponha `width` e `height` reais. O `figcaption` diz quem fez a foto; se o Gilson disser que a foto é de outra pessoa, use o nome dela. O `alt` descreve a imagem, sem repetir o título. A voz não lê a foto nem a legenda.
5. Gere de novo o áudio de **todos** os itens e o boletim (passo a passo do Piper). Suba o `VERSION` do `sw.js` para `pn-vN-AAAA-MM-DD-extra-HHMM`. Faça o commit incluindo `icons/fotos/` e publique.
6. As edições automáticas (7h, 14h, extra) **mantêm** as notícias da Redação e as imagens como estão. Na virada do dia, elas vão junto para o `AAAA-MM-DD.html`. Os caminhos `icons/fotos/…` continuam funcionando, porque as páginas datadas ficam na raiz. Nunca apague imagem.
7. Casos de polícia e crime entram (regra 5, desde 3/12/2026): tom neutro, só fato oficial, sem identificar menor ou vítima.

**Onde ficam as fotos (2/12/2026):** em `icons/fotos/`, porque o build da Cloudflare já copia `icons/` inteira (com subpastas) para `dist/`. Assim a foto vai para o ar sem mexer no painel da Cloudflare. O Gilson não tem como criar token nem trocar o build, então não peça isso a ele. Não crie pasta `imagens/` na raiz: ela não iria para noticias.pixelnexo.com.br. Depois de publicar, confira que `https://noticias.pixelnexo.com.br/icons/fotos/<arquivo>.webp` abre (HTTP 200).

## Rotina para atualizar

1. `cd ~/PixelNexo-Noticias && git pull`
2. Escolha as notícias (região; casos de polícia entram na regra 5).
3. Reescreva e coloque os `<article>` no `<main>`, na ordem certa: no mesmo dia, edição das 14h em cima, edição das 7h embaixo. Cada item com fonte e link. Sem fonte, não entra.
4. Atualize `.dateline` e `<title>` se for um boletim de outro dia. Às 7h, o index é página nova do dia; o dia anterior vai para `AAAA-MM-DD.html` (veja a seção "Duas edições por dia").
5. Confira o HTML (tags fechadas) e que cada link de fonte abre (HTTP 200).
6. **Inclusão automática autorizada em 1º/12/2026:** não é preciso mostrar o texto ao Gilson antes de publicar as edições das 7h e das 14h. As regras de reescrever, região, o que fica de fora e fonte em cada item continuam obrigatórias.
7. Publique: `git add index.html && git commit -m "Boletim DD de mês de AAAA" && git push origin main`. Se mexer em `sw.js`, `manifest.webmanifest`, ícones, fontes, `edicoes.json` ou páginas datadas, inclua esses arquivos no commit e suba o `VERSION` em `sw.js` (ex.: `pn-v6-AAAA-MM-DD-07h` ou `pn-v6-AAAA-MM-DD-14h`).
8. Espere o Pages atualizar e confira https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/ (o texto novo tem que aparecer).
9. A Cloudflare **atualiza sozinha** com o `git push` em `main`. O projeto Pages `pixelnexo-noticias` está ligado ao GitHub. O build copia `index.html`, `404.html`, `sw.js`, `manifest.webmanifest`, favicons, `edicoes.json`, `fonts/`, `icons/`, `audio/` e os `AAAA-MM-DD.html` para `dist/` (o `CLAUDE.md` e o `README.md` não vão pro ar). Não invente token nem rode wrangler. Espere o deploy da Cloudflare e confira https://noticias.pixelnexo.com.br/.
10. O endereço principal continua sendo https://noticias.pixelnexo.com.br/.

Não apague notícia, arquivo ou commit antigo sem o Gilson decidir. Se precisar tirar algo da página, comente com ele antes. Não use `rm` em coisa que não foi combinado apagar.


## PWA e botão Ouvir (1º de dezembro de 2026)

O Gilson pediu o site instalável, responsivo, e o botão **Ouvir**.

- App instalável: `manifest.webmanifest` (nome PixelNexo Notícias, ícone PixelNexo), `sw.js` (página sempre busca a rede primeiro; fontes e ícones ficam em cache; se estiver offline, mostra a última página), ícones em `icons/`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`.
- Layout responsivo, sem barra de lado, de celular estreito a computador. Coluna até ~740px. Links de Fonte com área de toque maior no celular.
- **Ouvir** toca os áudios gravados com o Piper (ver seção abaixo). Se um MP3 faltar, cai na voz do aparelho (`speechSynthesis`, pt-BR). **Não é a rádio**. Tem "Ouvir o Boletim de Notícias" no topo (Pausar / Continuar / Parar) e "Ouvir" em cada notícia. Lê título e texto; não lê data, fonte nem rodapé. Os botões são criados pelo script; não coloque botão dentro do `<article>` na mão. Se o aparelho não tiver voz, os botões ficam escondidos.
- O rodapé de crédito continua em toda página do boletim.

## O que este boletim não é

- Não é a rádio. A Rádio Aurora está fora do ar. Não ligue stream, icecast, liquidsoap, agendador, PWA da rádio nem rotas de rádio no túnel.
- Nada sai em nome do Gilson (e-mail, WhatsApp, post) sem a autorização dele.
- Não fale de assuntos pessoais do Gilson neste repositório.


## Onde o boletim está no ar (1º de dezembro de 2026)

- **Endereço principal, escolhido pelo Gilson:** https://noticias.pixelnexo.com.br/
- Cloudflare Pages, projeto `pixelnexo-noticias` (conta Gbolivarf), ligado ao GitHub `gilsonbolivar-maker/PixelNexo-Noticias`, branch `main`. Cada push em `main` publica. Build: `mkdir -p dist && cp index.html 404.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png edicoes.json dist/ && cp -r fonts icons audio dist/ && (cp 20[0-9][0-9]-[0-9][0-9]-[0-9][0-9].html dist/ 2>/dev/null || true)`, pasta de saída `dist`. Preview de outras branches está desligado. Endereço técnico: https://pixelnexo-noticias.pages.dev/
- DNS: CNAME `noticias.pixelnexo.com.br` → `pixelnexo-noticias.pages.dev`, com proxy da Cloudflare. Não mexa em `aurora`, `radio`, `n8n` nem nos outros registros.
- GitHub Pages continua no ar: https://gilsonbolivar-maker.github.io/PixelNexo-Noticias/
- No site vão `index.html`, `404.html`, `edicoes.json`, as páginas `AAAA-MM-DD.html`, `audio/`, o PWA (`manifest.webmanifest`, `sw.js`, favicons, `icons/`) e `fonts/`. Não publique `CLAUDE.md`, `README.md` nem imagens de prévia.

## Status em 1º de dezembro de 2026

No ar está o boletim com as notícias de exemplo mais estas da Rádio 88 FM, reescritas: Barragem Luiz Vieira acima de 50%; teto do colégio Eva Rocha em Tanhaçu; prefeituras do Sudoeste e o orçamento de 2027; sorteio da Casa do Idoso Dom Hélio Paschoal em Livramento. O item de data centers em Igaporã e Caetité também tem a 88 FM como fonte.

## Áudios do boletim com Piper (1º de dezembro de 2026)

O Gilson gostou da voz da Oracle e pediu áudio em cada notícia. É de graça: roda nesta VM, sem API nem mensalidade.

### O que existe
- Motor: Piper (binário local) + voz `pt_BR-faber-medium` (masculina, neural, 22 kHz), tudo em `~/PixelNexo-Noticias-voz/` (fora do git). Nada instalado no sistema.
  - `piper/piper`, `voices/pt_BR-faber-medium.onnx(.json)`
  - `scripts/textos/intro.txt` e `scripts/textos/item-NN.txt`: **texto falado** (o que a voz lê)
  - `scripts/textos_falados.py`: **legado** (só tem os 11 textos de 1º/12 e um `assert` de 11). Não use para as edições novas: escreva `scripts/textos/intro.txt` e `scripts/textos/item-NN.txt` direto.
  - `scripts/gerar-mp3.sh`: gera tudo. Rode: `bash ~/PixelNexo-Noticias-voz/scripts/gerar-mp3.sh`
  - Saída: `site-audio/` (boletim.mp3, item-01..11.mp3, cues.json); trabalho em `wav/`, `mp3/`, log em `gerar-log.txt`
- No site: `audio/boletim.mp3`, `audio/item-01.mp3` … `item-11.mp3`, `audio/cues.json`. MP3 mono 96 kbps, volume normalizado.
- Tempo: ~1,5 min para gerar o boletim inteiro (~6 min de áudio). Uma notícia ~5–10 s.
- O `gerar-mp3.sh` agora **conta** os `scripts/textos/item-NN.txt` (01..N, sem buracos, sem sobra) e gera N itens. Rode com `DIA=AAAA-MM-DD`: o dia e N vão para `cues.json` (`dia`, `itens`), e a página só toca o MP3 se o dia e o número de itens baterem com a página; senão cai na voz do aparelho. Ele também move (`mv`) o `site-audio/` anterior para `arquivo/site-audio-<data-hora>/`. Cópia do script antigo: `scripts/gerar-mp3.sh.antes-2026-12-01-11fixos`.

### Como a página usa
- "Ouvir o Boletim de Notícias" toca `audio/boletim.mp3`; o destaque da notícia em andamento vem de `audio/cues.json` (início/fim de cada item no boletim).
- O "Ouvir" da N-ésima notícia na página toca `audio/item-NN.mp3` (NN = posição, 01 em cima). **A ordem dos `<article>` define o arquivo.**
- Os botões são criados pelo script; não coloque botão dentro do `<article>` na mão.
- Se um MP3 faltar ou der erro, aquele item/boletim cai na voz do aparelho.
- Um áudio por vez; Pausar/Continuar/Parar; `preload="metadata"`.
- **Carimbo nos MP3 (2/12/2026):** a página toca `audio/item-NN.mp3?v=<versao>` e `audio/boletim.mp3?v=<versao>`, com a `versao` do `cues.json` (gravada pelo `gerar-mp3.sh`). Motivo: os nomes dos MP3 se repetem a cada edição e a Cloudflare manda o navegador guardar MP3 por 4 horas (`max-age=14400`). Sem o carimbo, quem ouviu a edição anterior ouvia o áudio velho, com as notícias trocadas. Ao reescrever o `index.html`, **mantenha o script do Ouvir como está** (`audioVer`, `withVer`, `itemSrc`, `allSrc()`). Não tire o `cues.json` nem o campo `versao`.

### Passo a passo quando o boletim mudar
1. `cd ~/PixelNexo-Noticias && git pull`
2. Edite os `<article>` (regras de sempre; fonte em cada um; 14h em cima, 7h embaixo). A inclusão automática está autorizada (veja a seção "Duas edições por dia"): não precisa mostrar o texto antes de publicar.
3. Escreva o **texto falado** em `~/PixelNexo-Noticias-voz/scripts/textos/`: `intro.txt` e `item-01.txt` … `item-NN.txt` (título + texto; sem data `.when`, sem Fonte, sem rodapé), **na mesma ordem da página** (14h em cima, 7h embaixo). Abertura (`intro.txt`): "Picseunexo Notícias. Caetité, e região, <dia da semana>, <data por extenso>." Em edição das 7h (dia novo), mova a pasta antiga: `mv ~/PixelNexo-Noticias-voz/scripts/textos ~/PixelNexo-Noticias-voz/arquivo/textos-AAAA-MM-DD-HHMM && mkdir ~/PixelNexo-Noticias-voz/scripts/textos`. Em edição das 14h, os textos das 7h já estão lá: renumere (as novas ficam em `item-01…`, as das 7h seguem) sem deixar buraco nem sobra. Expanda para a voz:
   - números e porcentagens: "51,23%" → "cinquenta e um vírgula vinte e três por cento"; "1,5 milhão" → "um milhão e quinhentos mil"
   - datas: "1º" → "primeiro"; "quarta (2)" → "quarta, dia dois"; anos por extenso
   - "R$ 35 mil" → "trinta e cinco mil reais"; "8h às 14h" → "oito horas às quatorze horas"; "nº 302" → "número trezentos e dois"; "Dra." → "Doutora"; "17º BPM" → "décimo sétimo Batalhão de Polícia Militar"; "m³" → "metros cúbicos"; "5 MW" → "cinco megawatts"
   - siglas soletradas com espaço: "U B S", "F P M", "I C M S", "C G N"; "INMET" → "Inmet"
   - "PixelNexo" → "Picseunexo" (pronúncia corrigida por Gilson em 20/12/2026: "picseunexo", nunca "pichelnexo"); tire travessões e aspas; tire parênteses
   - **Não mude o sentido.** O texto da página continua o original.
4. (Passo antigo do `textos_falados.py`: não se usa mais.)
5. Arquive o `audio/` atual do site antes de trocar: `mkdir -p ~/PixelNexo-Noticias-voz/arquivo/AAAA-MM-DD-HHMM && mv ~/PixelNexo-Noticias/audio/* ~/PixelNexo-Noticias-voz/arquivo/AAAA-MM-DD-HHMM/` (nunca `rm`).
6. `DIA=AAAA-MM-DD bash ~/PixelNexo-Noticias-voz/scripts/gerar-mp3.sh` (gera itens, boletim com vinheta + pausas de 0,65 s, e `cues.json` com `dia` e `itens`). Dura uns 2 minutos.
7. `cp ~/PixelNexo-Noticias-voz/site-audio/* ~/PixelNexo-Noticias/audio/`
8. Se entrou, saiu ou mudou a ordem de notícia: regenere **todos** os itens e o boletim, nunca só um.

### Conferir antes de mostrar
- Número de `item-NN.mp3` = número de `<article class="item">` na página (somando as duas edições); nenhum arquivo vazio; `cues.json` com `dia` = o dia do `data-dia` do `index.html` e `itens` = esse número.
- `gerar-log.txt`: `words_per_sec` entre ~2,4 e 3,1 em todos (fora disso, algo foi cortado ou travou).
- `cues.json` tem um item por notícia e `total` ≈ duração do boletim.
- Textos da página iguais, menos as notícias novas aprovadas.
- Ouça pelo menos o começo de um item se puder.

### Publicar
- Inclusão automática autorizada (1º/12/2026): não precisa mostrar o texto antes de publicar. Fonte em cada item continua obrigatória.
- Suba o `VERSION` em `sw.js` (ex.: `pn-v6-AAAA-MM-DD-07h` ou `pn-v6-AAAA-MM-DD-14h`). O `sw.js` busca áudio na rede primeiro e não põe MP3 no cache de instalação.
- `git add index.html sw.js audio/ && git commit -m "Boletim DD de mês de AAAA com áudio" && git push origin main`
- A Cloudflare precisa copiar `audio/`, `edicoes.json`, `404.html` e os `AAAA-MM-DD.html` para `dist`. Build correto (já aplicado em 1º/12): `mkdir -p dist && cp index.html 404.html sw.js manifest.webmanifest favicon.svg favicon-32.png apple-touch-icon.png edicoes.json dist/ && cp -r fonts icons audio dist/ && (cp 20[0-9][0-9]-[0-9][0-9]-[0-9][0-9].html dist/ 2>/dev/null || true)`. Esse build **foi aplicado na Cloudflare em 1º/12, 13h47 (horário da Bahia)**, antes do push dos áudios. Não invente token nem use wrangler. Depois do deploy, confira que https://noticias.pixelnexo.com.br/audio/item-01.mp3 abre.

### Espaço
O Gilson combinou (1º/12) liberar espaço: `audio/` no site guarda **só o boletim atual**. O conjunto anterior vai para `~/PixelNexo-Noticias-voz/arquivo/<data>/` (passo 5). Não apague nada além disso sem ele decidir.

### Pronúncia
O Piper erra números com vírgula, ordinais, siglas e palavras em inglês ("data center", "megawatts", "Satoshi") e nomes raros ("Jhade"). Quando algo soar mal, reescreva só o texto falado (por extenso, separando sílabas ou trocando por sinônimo) e gere de novo.
- **Marca e Caetité na voz (pronúncia corrigida por Gilson em 20/12/2026):** no texto falado, escreva a marca como "Picseunexo" para sair "picseunexo" (nunca "pichelnexo" nem "Pícsel Nécsso"). Na abertura falada, use vírgula: "Picseunexo Notícias. Caetité, e região, …". Na página, continua "PixelNexo" e "Caetité e região". Só muda o texto falado.

## Botão Instalar (1º de dezembro de 2026)

O Gilson pediu um botão **Instalar** no Notícias. Fica no topo, à direita, **ao lado do Compartilhar**, dentro de `<div class="masthead-actions">`: `#install-noticias` (mesmas cores #F6D732 / #1B0F00; redondo só com ícone no celular, com a palavra "Instalar" a partir de 720px), e logo abaixo do cabeçalho o aviso `#install-hint`. O script usa `beforeinstallprompt` (Chrome/Android/Edge) e chama `prompt()`; no iPhone/iPad e no Firefox mostra a explicação de como adicionar à tela inicial; some se o app já estiver instalado. Em toda edição (7h, 14h, dia novo), **mantenha esse botão, o aviso e o script** como estão; não remova nem mude sem o Gilson pedir.

## Curtiu / não curtiu (2 de dezembro de 2026)

O Gilson pediu 👍 e 👎 abaixo de cada notícia, com a **contagem visível para todos**.

- Os botões são criados por um `<script>` no fim do `index.html`, logo antes do registro do service worker. Ficam ao lado do "Ouvir" e não vão à mão dentro do `<article>`. **Ao reescrever o index (7h, 14h, extra), mantenha esse script e o CSS `.votos` / `.voto-btn`.**
- Os votos ficam no Supabase, num projeto **só do Notícias**: `pixelnexo-noticias` (ref `rgrdanwveyruexzsbbuz`, São Paulo, plano gratuito). **Não use o outro projeto do Gilson**, que tem dados de clínica.
- Tabela `public.pn_votos` (dia, item, aparelho, voto 1/-1). O público não lê nem grava a tabela direto: só pelas funções `pn_votar(p_dia, p_item, p_aparelho, p_voto)` e `pn_contagem(p_dia)`. A chave da página é a publicável (`sb_publishable_…`), que pode ser pública. Nunca ponha a chave `service_role` no site.
- A notícia é identificada pelo dia (`data-dia`) e por um código feito a partir do título (`h2`), com até 40 letras sem acento. **Se o título mudar, os votos daquela notícia recomeçam do zero.** Evite mexer em título já publicado.
- O "aparelho" é um código aleatório no `localStorage` do navegador. Não há nome, e-mail nem telefone. Cada aparelho tem um voto por notícia; clicar de novo no mesmo botão tira o voto.
- Para ver os votos quando o Gilson pedir: `select dia, item, count(*) filter (where voto=1) as curtiu, count(*) filter (where voto=-1) as nao_curtiu from pn_votos group by 1,2 order by 1 desc, 3 desc;` no projeto `pixelnexo-noticias`.
- Se o Supabase falhar, os botões continuam aparecendo sem números, e o voto volta ao estado anterior. A página não quebra.
- O plano gratuito pausa projeto parado há uma semana. Se os números sumirem, confira se o projeto está pausado.

## Avisos no celular (Web Push), desde 3 de dezembro de 2026

O Gilson escolheu a **opção A**: avisar **só nas edições das 7h e das 14h** (desde 7/12/2026 também **das 19h**, no máximo 3 avisos por dia). Atualização extra, notícia da Redação e notícia que ele manda **não** geram aviso.

- **Na página:** o botão "🔔 Receber avisos" (`#avisos-bar`, `#avisos-btn`, `#avisos-msg`) fica logo abaixo do "Ouvir o Boletim de Notícias". O `<script>` dos avisos fica no fim do `index.html`, antes do registro do service worker. **Ao reescrever o index, mantenha o botão, o CSS `.avisos-*` e esse script.**
- No iPhone, os avisos só funcionam com o app instalado na tela inicial (iOS 16.4 ou mais novo); o botão explica isso. No Android e no computador, funcionam direto.
- **`sw.js`:** os eventos `push` (mostra o aviso) e `notificationclick` (abre o boletim) ficam no fim do arquivo. Mantenha.
- **Inscrições:** ficam no Supabase `pixelnexo-noticias`, tabela `pn_push`, com o endereço técnico do navegador e nenhum dado pessoal. O público só chama `pn_push_inscrever` e `pn_push_sair`. A lista só sai por `pn_push_listar`, com a senha.
- **Envio:** `~/PixelNexo-Noticias-voz/push/enviar.js 07h|14h|19h|teste [--seco]` (Node + `web-push`). As chaves VAPID e a senha ficam em `~/.config/pixelnexo/push.env` (fora do git, chmod 600); nunca copie esse arquivo para o repositório nem para o site. A chave pública VAPID fica no `index.html` (é pública mesmo).
- O `edicao.sh` chama `enviar.js` sozinho no fim das edições 07h/14h/19h, **só se a linha `RESULTADO:` for `PUBLICADO`**. Cada edição é avisada uma vez só (`push/enviados.log`). O texto do aviso é "📰 PixelNexo Notícias · Edição das 7h", com o título da primeira notícia da faixa e "e mais N notícias".
- Quando você (Claude) roda pelo cron, **não chame `enviar.js`**: quem chama é o `edicao.sh`.
- Teste manual, quando o Gilson pedir: `node ~/PixelNexo-Noticias-voz/push/enviar.js teste`. Isso manda "Aviso de teste" para todos os inscritos, então use com cuidado depois que houver leitores inscritos.

## "Destaques do dia" = chamada para o WhatsApp (2 de dezembro de 2026)

Quando o Gilson pedir **"destaques do dia"** (ou "chamada do boletim"), ele quer um texto pronto para copiar e mandar pelo WhatsApp. Não pergunte para onde é.

1. `git pull` e leia o `index.html` de hoje (o que está no ar).
2. Escolha de 3 a 5 destaques: o que é de Caetité primeiro, depois a região, e as notícias da Redação PixelNexo e as que o Gilson mandou. Use os títulos da página, encurtados se precisar, sem inventar nada.
3. Entregue num bloco de código, para ele copiar fácil, neste formato (negrito do WhatsApp é `*texto*`):
   ```
   📰 *PixelNexo Notícias — <dia da semana>, <dia> de <mês>*

   Hoje no boletim:
   <emoji> <destaque 1>
   <emoji> <destaque 2>
   <emoji> <destaque 3>
   📚 E mais notícias de Caetité e região

   🔊 Leia ou *ouça* o boletim completo:
   👉 https://noticias.pixelnexo.com.br/

   Tem notícia ou sugestão? Fale com a gente: (77) 98110-2138
   ```
4. Um emoji por destaque, combinando com o assunto. Caso de polícia só entra no destaque numa linha curta e neutra, sem nome de menor ou vítima e sem detalhe gráfico.
5. Só entregue o texto: **não envie nada** pelo WhatsApp nem por outro canal. Quem manda é o Gilson.

## Contato WhatsApp da PixelNexo (2 de dezembro de 2026)

- O Gilson pediu o WhatsApp **da PixelNexo** como contato no fim da página: **(77) 98110-2138**, link `https://wa.me/5577981102138` com a mensagem "Olá! Vim pelo PixelNexo Notícias.". Fica em `<aside class="contato" id="contato">`, depois do `nav-arquivo`.
- É o número comercial da PixelNexo, autorizado por ele para o site. A regra de não publicar telefone ou dado particular do Gilson continua valendo para qualquer outro dado.
- **Ao reescrever o index, mantenha esse bloco.**

## Botão Compartilhar (1º de dezembro de 2026)

- No topo, à direita, `#share-noticias` com as cores do pixelnexo.com.br (fundo #F6D732, ícone #1B0F00). Usa `navigator.share`; se não tiver, abre `https://wa.me/?text=` com o link https://noticias.pixelnexo.com.br/. Não mude sem o Gilson pedir.

## Duas edições por dia (7h e 14h) — no ar desde 1º de dezembro de 2026

> **Desde 7 de dezembro de 2026 são TRÊS edições por dia: 7h, 14h e 19h (Bahia).** Onde esta seção diz “duas edições”, leia também a das 19h; ela fica no topo, acima da das 14h. Veja “Terceira edição (19h)” logo abaixo.

O Gilson pediu duas buscas por dia, no horário da Bahia (UTC-3): **7h** e **14h**. Autorizou a inclusão automática das notícias e reforçou: **nunca esquecer de citar a fonte**. Quem faz as buscas é o **Claude Code desta VM, por cron** (seção "Rotina automática" mais abaixo).

### Como a página funciona

- `index.html` é **sempre o dia de hoje (Bahia)**. Tem `<body data-dia="AAAA-MM-DD">`.
- Dentro de `<main>`, uma `<section class="edition">` por edição, **a das 14h em cima, a das 7h embaixo**:

```html
<section class="edition" id="edicao-14h" aria-labelledby="titulo-edicao-14h">
  <h3 class="edition-head" id="titulo-edicao-14h">Edição das 14h</h3>
  <article class="item"> … </article>
</section>
<section class="edition" id="edicao-7h" aria-labelledby="titulo-edicao-7h">
  <h3 class="edition-head" id="titulo-edicao-7h">Edição das 7h</h3>
  <article class="item"> … </article>
</section>
```

  Se a das 14h ainda não rodou, só existe a das 7h. O rótulo da faixa é a edição que realmente rodou.
- Dias anteriores: `AAAA-MM-DD.html` na raiz. **Nunca `rm`.**
- `edicoes.json` na raiz lista os dias: `{"hoje": "AAAA-MM-DD", "dias": [{"id": "AAAA-MM-DD", "url": "index.html" ou "AAAA-MM-DD.html", "rotulo": "2 de dezembro de 2026"}, …]}`. O `rotulo` não leva "(hoje)": a página acrescenta. No fim de **toda** página, o script lê o `edicoes.json` e monta: botão **Voltar** (dia anterior que existir; desativado se não houver), botão **Hoje** (só em dia antigo) e o **seletor de datas**. Por isso as páginas antigas não precisam ser reescritas.
- Fim da página (depois do rodapé de crédito): `<nav class="archive-nav" id="nav-arquivo">` com `#voltar`, `#hoje-btn` e `#seletor-datas`. Não mexa nesse bloco nem no script dele.
- `404.html`: endereço inexistente (dia que não foi publicado) mostra "Esta página não existe" com botão para o dia de hoje.

### Edição das 7h (abre o dia novo)

1. Pesquise, escolha e reescreva as notícias (regras de sempre, **fonte com link em cada uma**).
2. Se o `data-dia` do `index.html` for de outro dia: `cp index.html AAAA-MM-DD.html` (data do `data-dia` do index que está saindo). Se esse arquivo datado já existir, primeiro `mv` o antigo para `~/PixelNexo-Noticias-voz/arquivo/`. Atualize o `edicoes.json`: o dia que saiu passa a `"url": "AAAA-MM-DD.html"`, entra o dia novo (`"url": "index.html"`) e `hoje` vira o dia novo.
3. Reescreva o `index.html` do dia novo: `data-dia`, `<title>`, `.dateline` e **só** a faixa "Edição das 7h" com as notícias novas (mantenha cabeçalho, botões Ouvir e Compartilhar, scripts, rodapé e o bloco `nav-arquivo`). Não deixe notícias do dia anterior no index novo.
4. Áudio (seção Piper), `sw.js` com `VERSION` `pn-vN-AAAA-MM-DD-07h`, commit, push, conferir no ar.

### Edição das 14h

1. Pesquise de novo. Só entra o que **não** está na página de hoje. Coloque a nova `<section id="edicao-14h">` no **topo** do `<main>` (acima de atualizações extras e da das 7h), no mesmo `index.html`. Não apague, não reescreva e não reordene faixas já publicadas hoje (7h ou "Atualização").
2. Se o `data-dia` do index não for o de hoje (a das 7h não rodou), faça primeiro a abertura do dia como na das 7h; a página terá só a faixa das 14h.
3. Áudio de **todos** os itens da página (faixa mais nova no topo), `VERSION` `pn-vN-AAAA-MM-DD-14h`, commit, push, conferir no ar.

### Terceira edição (19h) — pedida pelo Gilson em 7/12/2026

O Gilson pediu mais uma edição automática, às **19h da Bahia (22:00 UTC)**. Ela se comporta como a das 14h:

1. Pesquise de novo. Só entra o que **não** está na página de hoje. Coloque `<section class="edition" id="edicao-19h" aria-labelledby="titulo-edicao-19h">` com `<h3 class="edition-head" id="titulo-edicao-19h">Edição das 19h</h3>` no **topo** do `<main>`, acima de **tudo** que já saiu hoje (atualizações extras, 14h e 7h). Não apague, não reescreva e não reordene faixas já publicadas.
2. Se o `data-dia` do index não for o de hoje, abra o dia novo como na das 7h; a página terá só a faixa das 19h.
3. Ordem na página, de cima para baixo: 19h, 14h, 7h (atualizações extras ficam onde já estiverem, sempre acima da edição que já existia quando saíram).
4. Áudio de **todos** os itens (faixa mais nova no topo), `VERSION` `pn-vN-AAAA-MM-DD-19h`, commit, push, conferir no ar. Sem notícia que valha: `RESULTADO: SEM-PUBLICACAO`. A das 14h **não** é a última do dia.
5. Aviso no celular (Web Push) também às 19h, só se publicou: "📰 PixelNexo Notícias · Edição das 19h" (id `edicao-19h`). Isso vale no lugar do “só 7h e 14h” da seção de avisos.

### Atualização extra (comando /atualizar do Jarvis)

O Gilson pode pedir uma busca fora das 7h e das 14h: no Telegram, `/atualizar` ou por voz uma frase clara como "atualizar notícias", "atualiza as notícias" ou "buscar notícias agora". O Jarvis chama `edicao.sh extra`. Vale as mesmas regras de sempre (fonte com link, região, o que fica de fora).

1. Só entra o que **ainda não** está na página de hoje. Não apague, não reescreva, não reordene e não junte faixas que já saíram (7h, 14h ou atualização anterior).
2. Se o `data-dia` do index já for o de hoje: acrescente no **topo** do `<main>` uma faixa nova `<section class="edition" id="edicao-extra-HHMM">` com o título "Atualização das HH:MM" (horário da Bahia). Se já houver outra atualização extra no dia, mantenha-a e coloque esta acima.
3. Se o index ainda não for o de hoje, abra o dia novo como na das 7h; a faixa será só esta atualização (título "Atualização das HH:MM", não "Edição das 7h").
4. Áudio de **todos** os itens da página, `VERSION` `pn-vN-AAAA-MM-DD-extra-HHMM`, commit, push, conferir no ar.

### Se não houver notícia que valha a pena

Deixe o site como está, não crie commit e escreva no log "SEM-PUBLICACAO" com o motivo. Isso vale para as edições das 7h, das 14h e para as atualizações extras. Se a edição das 7h não tiver nada, o index continua o do dia anterior até a de 14h, uma atualização extra, ou a das 7h do dia seguinte, abrir o dia novo.

### Fonte, sempre

**Nunca esqueça de citar a fonte.** Cada `<article class="item">` leva o crédito e o **link da matéria original** em `<p class="source">`. Se a fonte citou outra, mantenha essa citação. **Sem fonte com link, a notícia não entra.** Não invente fonte, URL, fato, número ou nome. Confira que cada link abre (HTTP 200).

### Inclusão automática

Em 1º de dezembro de 2026 o Gilson autorizou a inclusão automática, desde já. **Não precisa mostrar o texto a ele antes de publicar.** As outras regras valem: reescrever com as nossas palavras, região, o que fica de fora, fonte em cada item.

### Áudio (Piper) com duas edições

- A ordem dos `<article class="item">` na página manda no arquivo: o primeiro item da página é `item-01.mp3`. A faixa mais nova fica no topo (atualização extra, depois 14h, depois 7h, conforme o que já tiver saído).
- "Ouvir o Boletim de Notícias" toca um único `audio/boletim.mp3` com **o que está no index hoje**. Abertura falada: "Picseunexo Notícias. Caetité, e região, …" com a data. Na página o texto continua "PixelNexo" e "Caetité e região".
- Às 14h regenere **todos** os itens e o boletim do dia (nunca só os novos), seguindo o "Passo a passo". Rode `DIA=AAAA-MM-DD bash scripts/gerar-mp3.sh`.
- `audio/` no site guarda **só o boletim atual** (o do `index.html`). A página só toca o MP3 se `cues.json` tiver o `dia` igual ao `data-dia` e `itens` igual ao número de notícias; em página de dia antigo ou se não bater, cai na voz do aparelho. O áudio velho fica em `~/PixelNexo-Noticias-voz/arquivo/`; nada se apaga.
- Na página a linha "Fonte:" nunca pode faltar, mesmo que a voz não a leia.

### Service worker

- A cada publicação suba o `VERSION` em `sw.js`: `pn-vN-AAAA-MM-DD-07h`, `pn-vN-AAAA-MM-DD-14h` ou, numa atualização extra, `pn-vN-AAAA-MM-DD-extra-HHMM`.
- Páginas do boletim (index e `AAAA-MM-DD.html`) e `edicoes.json`: rede primeiro; fontes e ícones em cache; áudio na rede primeiro, sem MP3 no `addAll`. Não coloque os `AAAA-MM-DD.html` no `STATIC`.

### Compartilhar e PWA

- Compartilhar usa o link da página que a pessoa está vendo (`https://noticias.pixelnexo.com.br/` no index, `.../AAAA-MM-DD.html` em dia antigo). Cores: botão `#F6D732` com `#1B0F00`; fundo `#16081F` / `#1A1020`.
- PWA: `start_url` `./` (abre no dia de hoje). Mantenha manifest, ícones, fontes, Ouvir e Compartilhar.

## Rotina automática (cron na Oracle) — criada em 1º de dezembro de 2026

- **Quem roda:** Claude Code (`claude -p`, v2.1.332, login do Gilson) na VM, pelo `crontab` do usuário `ubuntu`. Em 1º/12/2026 o Gilson renovou a assinatura Claude: a rotina segue sem data de corte. Se um dia ele pedir para trocar de agente (Codex ou a Erika), basta mudar o comando do `claude -p` em `edicao.sh`; o resto serve igual. De 11 a 13/12/2026 a rotina rodou com o Codex (`codex exec`). **Em 13/12/2026 o Gilson pediu para voltar ao Claude**, e o `edicao.sh` voltou a usar o `claude -p`; a versão do Codex ficou guardada em `~/PixelNexo-Noticias-voz/arquivo/edicao.sh.codex-20261213`. Não troque de agente sem o Gilson pedir. **Login do Claude na rotina (13/12/2026):** o `edicao.sh` usa um token de longa duração (`claude setup-token`, cerca de 1 ano, vence por volta de 12/2027), guardado em `~/.config/pixelnexo/claude.env` (fora do git, chmod 600). Nunca copie esse token para o repositório, o site ou o log. Quando faltar mais ou menos um mês para vencer, ou se as edições começarem a falhar por login, gere um novo com o Gilson, do mesmo jeito: rodar `claude setup-token`, ele abre o link e cola o código.
- **Horário:** a VM está em UTC. Bahia (UTC-3) 7h = **10:00 UTC**; Bahia 14h = **17:00 UTC**:
  - `0 10 * * * /home/ubuntu/PixelNexo-Noticias-voz/scripts/edicao.sh 07h`
  - `0 17 * * * /home/ubuntu/PixelNexo-Noticias-voz/scripts/edicao.sh 14h`
  - `0 22 * * * /home/ubuntu/PixelNexo-Noticias-voz/scripts/edicao.sh 19h` (Bahia 19h = 22:00 UTC; incluída em 7/12/2026 a pedido do Gilson)
  - A linha antiga do AA232 (`*/10 * * * * … atualiza-auto.sh`) não é desta rotina: não mexa.
- **Script:** `~/PixelNexo-Noticias-voz/scripts/edicao.sh 07h|14h|19h|extra` (também `teste` e `teste-perm`, que não publicam). O modo `extra` é disparado pelo Jarvis (`/atualizar` ou voz), só pelo chat do Gilson, com o mesmo `flock` do cron (`/tmp/pn-edicao.lock`): se já houver uma edição em andamento, o Jarvis avisa e não começa outra. Usa `flock`, confere que o git está limpo, `git pull --ff-only`, copia o estado atual para `~/PixelNexo-Noticias-voz/arquivo/pre-edicao-…` e chama `claude -p` com `--permission-mode dontAsk`, ferramentas liberadas (Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, Bash) e **proibidos** `rm`, `unlink`, `find -delete`, `git clean`, `git reset --hard`, `git push --force`, `sudo`, `crontab`, `systemctl`, `ssh`, `wrangler`. No fim confere o git e o site no ar.
- **Log:** `~/PixelNexo-Noticias-voz/logs/edicao.log`. Cada execução termina com `RESULTADO: PUBLICADO <hash>`, `SEM-PUBLICACAO <motivo>` ou `FALHOU <motivo>`.
- Para pausar: o Gilson ou a Erika comentam as três linhas das edições no `crontab -e`. Não ligue outro agendador para o Notícias.
- Quando você (Claude) for chamado por esse cron ou por uma atualização extra do Jarvis, não pergunte nada: siga este arquivo, publique ou deixe como está, e feche com a linha `RESULTADO:`.

## Regras que não mudam

- Região: Caetité, Igaporã, Guanambi, Brumado, Livramento, Rio de Contas, Tanhaçu, Malhada de Pedras, Candiba, Sertão Produtivo, Sudoeste da Bahia.
- Casos de polícia e crime entram (desde 3/12/2026): tom neutro e factual, só o que a polícia ou a fonte oficial afirma, sem especulação; não identifique menor ou vítima; sem detalhe gráfico nem tom sensacionalista; com fonte e link. Notícia nacional ou de outra região, sem ligação com aqui, continua de fora, salvo se o Gilson pedir.
- Reescreva com as nossas palavras. Não copie a matéria.
- Arquive áudio e página antiga com `mv` ou `cp`. **Nunca use `rm`** em boletim, áudio ou página que não tenha sido combinado apagar.
- Isto não é a rádio. A Rádio Aurora está fora do ar. Não ligue stream, icecast, liquidsoap, agendador da rádio, PWA da rádio nem rotas de rádio no túnel.
- Nada sai em nome do Gilson (e-mail, WhatsApp, post) sem a autorização dele. Não fale de assuntos pessoais dele neste repositório. Não coloque no site nem no repositório endereço, telefone ou dado particular dele.
- Não mexa em `aurora`, `radio`, `n8n` nem nos outros registros de DNS.


## Botão "Atualizar notícias" e quadro da previsão do tempo (2 de dezembro de 2026)

- O botão (com "Última atualização…") e o quadro do tempo no topo da página são desenhados por `atualizar.js`, carregado pela tag `<script src="atualizar.js" defer></script>` no fim do `<body>` do `index.html`. **Ao reescrever o index (edição 7h, 14h ou extra), mantenha essa tag.** Não crie nem edite o botão nem o quadro do tempo no HTML. Se a tag sumir, o `edicao.sh` religa sozinho.
- A previsão (Open-Meteo, Caetité-BA) vem de `clima.json`, que o `edicao.sh` busca (via `~/PixelNexo-Noticias-voz/scripts/pn-clima.py`) e publica sozinho no fim de cada edição. Não edite `clima.json` nem inclua ele no seu commit; se a busca falhar, fica a previsão anterior. **Quadro novo (6/12/2026, pedido do Gilson: "a mais completa e bonita"; segue visível para TODOS):** resumo com ícone, temperatura agora, sensação, máxima/mínima, umidade, vento (km/h e direção), chuva do dia (% e mm) e índice UV; faixa dos próximos 5 dias; e "Ver detalhes" (expansível) com as próximas 12 horas, nascer e pôr do sol e 7 dias. O `clima.json` v2 mantém os campos antigos (`agora.temp/codigo`, `dias[].data/codigo/min/max/chuva`) e acrescenta `agora.sensacao/umidade/vento/direcao/dia`, `horas[]` e `dias[].chuva_mm/uv/nasce/poe/vento_max`; o quadro ignora o que faltar, então um JSON antigo não quebra. Ao reescrever o index ou o `atualizar.js`, mantenha o quadro e não esconda a previsão.
- **O botão só aparece para o Gilson (6 de dezembro de 2026, pedido dele: "não quero que o Atualizar notícias apareça para todos, só para mim").** O `atualizar.js` só desenha o botão, a linha "Última atualização…" e a dica "clique para ver se tem novidade" se o aparelho tiver o flag `pn_dono` = `1` no `localStorage`. Visitante comum vê só o quadro da previsão do tempo. O flag liga ao abrir `https://noticias.pixelnexo.com.br/?dono=1`, ao tocar 5 vezes seguidas na marca "PixelNexo Notícias" no topo (é o jeito no app instalado/PWA, que tem armazenamento separado do Safari) ou ao voltar do login do Access (`/?atualizar=1`). Desliga com `/?dono=0` ou com os mesmos 5 toques. Esconder é só visual: o disparo continua protegido no servidor (Access + JWT na Function). **Ao reescrever o index ou o `atualizar.js`, não desfaça isso: não coloque o botão no HTML e não mostre o botão sem o flag.**
- O clique no botão só dispara a busca depois de login no Cloudflare Access (e-mail + código, só os dois e-mails do Gilson). A Function `/api/atualizar` (em `functions/`) chama o gatilho da VM (`pn-gatilho`, só em 127.0.0.1, via túnel, com segredo). Não mexa em `functions/`, no túnel nem no Access.
- A hora e a origem ("por você" ou "automática") vêm de `~/PixelNexo-Noticias-voz/status/ultima.json`, gravado pelo `edicao.sh` no fim de cada rodada. Não edite.

## Manchetes clicáveis: âncora por notícia e sumário da edição (27 de dezembro de 2026)

O Gilson pediu em 27/12/2026: clicar numa manchete leva direto àquela notícia.

- Quem faz isso é o bloco **"Manchetes clicáveis" no fim do `atualizar.js`** (uma IIFE separada, depois da IIFE do botão Atualizar). Ele roda junto porque o `index.html` já carrega `<script src="atualizar.js" defer></script>` em toda edição — **não há tag nova para manter**; basta manter a tag do `atualizar.js` de sempre. Não crie o sumário nem as âncoras na mão no HTML.
- **Por que não é um arquivo novo:** o build da Cloudflare copia só os arquivos conhecidos do repositório; um `manchetes.js` novo na raiz não foi para o ar (devolveu 404 em noticias.pixelnexo.com.br, embora o GitHub Pages o servisse). Por isso o bloco mora dentro do `atualizar.js`, que o build já copia. Não recrie arquivo separado sem antes garantir que ele entra no build.
- O bloco cria o próprio CSS e os próprios blocos: cada `<article class="item">` ganha `id` com o slug do título (`h2`) — minúsculas, sem acento, palavras separadas por hífen, até ~60 letras; slug repetido ganha `-2`, `-3`… Se o `<article>` já tiver `id` no HTML, ele é respeitado.
- No topo de cada `<section class="edition">`, logo depois do `.edition-head`, o bloco monta um sumário "Nesta edição" só com as manchetes daquela edição, cada uma ligando para `#<slug>` da sua notícia na mesma página. Assim, `https://noticias.pixelnexo.com.br/#<slug>` abre a página já posicionada naquela notícia.
- **Não quebre o áudio:** o bloco só acrescenta o `id` no `<article>` e o sumário na seção; ele não mexe no texto, na ordem dos itens nem nos botões de ouvir. O player individual de cada notícia (Piper, `audio/item-NN.mp3` pela ordem dos `<article>`) e o "Ouvir o Boletim de Notícias" (ouvir todas em sequência) continuam exatamente como estão. A ordem dos `<article>` continua mandando no número do MP3. Conferido em prévia de teste em 27/12/2026: 12 itens, 12 botões "Ouvir", botão geral presente, sumários nas 3 edições.
- As páginas de arquivo (`AAAA-MM-DD.html` de dias anteriores) não mudam: a novidade vale para o `index.html` a partir da edição das 7h de 27/12/2026.

## Entrevistas por escrito (4 de dezembro de 2026)

O Gilson pediu um aplicativo de entrevista: ele manda perguntas, a pessoa responde **por escrito**, e as respostas viram notícia. Só ele usa o painel.

- **Painel do Gilson:** `https://noticias.pixelnexo.com.br/icons/entrevista/painel`, arquivo `icons/entrevista/painel.html`. Entra com a chave (`PN_ENTREVISTA_SEGREDO` em `~/.config/pixelnexo/push.env`; no banco fica só o hash). Nele o Gilson cria a entrevista (nome, assunto, perguntas), manda o link pelo WhatsApp, vê o status e lê as respostas.
- **Página de quem responde:** `https://noticias.pixelnexo.com.br/icons/entrevista/?c=<token>`, arquivo `icons/entrevista/index.html`. A pessoa confirma nome, ocupação e cidade e marca a autorização para publicar; o rascunho fica no celular dela.
- **Banco:** Supabase `pixelnexo-noticias`, tabela `pn_entrevistas`, funções `pn_ent_abrir`, `pn_ent_responder`, `pn_ent_criar`, `pn_ent_listar` e `pn_ent_status`.
- **Regra do Gilson: perguntas e respostas não podem ser alteradas.** O banco trava isso com o trigger `pn_ent_trava`. Depois de criada, a entrevista não muda as perguntas. Depois de respondida, não muda as respostas, não pode ser apagada e não volta a ficar aberta. **Não tente contornar a trava.**
- **Virar notícia:** quando o Gilson disser que alguém respondeu, leia a entrevista pelo banco: `select * from pn_entrevistas where status='respondida'`. Escreva a notícia da Redação PixelNexo:
  - fala entre aspas é **exatamente** o que a pessoa escreveu, sem corrigir nem cortar dentro das aspas (o que estiver fora das aspas pode ser resumido);
  - a pessoa é identificada como ela pediu (nome, ocupação, cidade);
  - o crédito é `Fonte: <a href="https://noticias.pixelnexo.com.br/">Redação PixelNexo</a>`, com "Entrevista por escrito à Redação PixelNexo" no texto.
- **Nada de entrevista é publicado de imediato (o Gilson reforçou em 4/12/2026: "preciso conferir").** As edições automáticas (7h, 14h, extra) **nunca** usam entrevistas. Só escreva a notícia quando o Gilson pedir, mostre o rascunho completo (título, texto, falas entre aspas) e publique **só depois que ele aprovar** expressamente. Se ele pedir mudança, mude e mostre de novo.
- **Mostre o texto ao Gilson e espere a aprovação antes de publicar.** Isso é exceção à inclusão automática. Depois de publicar, marque a entrevista como `publicada` (`pn_ent_status`).
- Só entra entrevista com `autorizou = true`.
- A entrevista "Teste Claude" (cancelada, 4/12) foi o teste do sistema e ficou travada no banco; ignore.

## Áudios: só os últimos 7 dias, e histórico do git enxuto (13 de dezembro de 2026)

O Gilson pediu: "Não salve áudios com mais de 7 dias" e "Limpe os áudios do GitHub". Isso muda a regra antiga de nunca apagar áudio:

- **Arquivo local:** `~/PixelNexo-Noticias-voz/scripts/pn-limpeza-audio.sh` roda todo dia às 03h30 (Bahia), pelo cron. Ele apaga só os `.mp3` e `.wav` do `arquivo/` com mais de 7 dias. Páginas, textos falados, `cues.json` e cópias de scripts continuam guardados. Log em `logs/limpeza.log`.
- **Histórico do git/GitHub:** `~/PixelNexo-Noticias-voz/scripts/pn-enxugar-git.sh` roda todo domingo às 04h (Bahia). Ele:
  - tira a pasta `audio/` de todo o histórico com `git filter-repo` e põe de volta os áudios atuais num commit novo;
  - confere que o conteúdo final é idêntico;
  - faz push forçado com lease e troca o clone local;
  - usa o lock das edições.

  Log em `logs/enxugar-git.log`. Depois disso, **os hashes de commit antigos mudam**: não estranhe.
- Esses dois scripts são a única exceção combinada às regras de "nunca `rm`" e "nunca `git push --force`". Nas edições, continua proibido apagar ou forçar qualquer coisa.


## Contagem invisível de acessos (27 de dezembro de 2026)

- Pedido do Gilson: saber "quantas pessoas acessaram hoje" **sem mostrar contador nenhum** — nada de número, selo ou texto novo na página. Só ele consulta, perguntando à Clara.
- Quem conta é o bloco **"Contagem invisível" no fim do `atualizar.js`** (IIFE depois da das manchetes clicáveis): um sinal discreto (`sendBeacon`) no carregamento de cada página para `POST /api/visita`, um por sessão e página. Ele **não cria elemento nem muda o visual**.
- A Function `functions/api/visita.js` repassa para a VM (`pn-gatilho.py`, `POST /visita`, com o segredo de sempre), levando o IP e o navegador do visitante. A VM grava em `~/PixelNexo-Noticias-voz/status/visitas/visitas-<dia Bahia>.jsonl`: hora (Bahia), página, edição, aparelho simples (celular/tablet/computador/robô), navegador e um **hash curto do visitante** (segredo + IP + navegador). **O IP não fica guardado.**
- O mesmo visitante repetido em menos de 30 min conta uma vez só (deduplicação na VM).
- Consulta: `python3 ~/PixelNexo-Noticias-voz/scripts/pn-visitas.py [AAAA-MM-DD]` na VM mostra acessos, visitantes únicos estimados e a quebra por página/aparelho. Também existe `GET /visitas?dia=` no gatilho (com segredo).

## Canal oficial no WhatsApp (28 de dezembro de 2026)

- O Gilson criou o canal oficial do PixelNexo Notícias no WhatsApp em 28/12/2026: `https://whatsapp.com/channel/0029VbEunkJICVfuXq2DfK0L`.
- O convite permanente fica só na página inicial e é montado pelo bloco **"Canal oficial no WhatsApp" no fim do `atualizar.js`**: uma faixa discreta no rodapé, depois da navegação do arquivo e antes do contato, com o texto "Siga o PixelNexo Notícias no WhatsApp" ligando para o canal. Não coloque a faixa à mão no HTML e não recrie arquivo `.js` separado sem garantir que ele entra no build da Cloudflare.
- O canal é divulgação. **Não poste nada dentro dele**: quem posta é o Gilson, pelo WhatsApp dele.
- Os agendamentos das edições incluem o convite com o link na legenda/divulgação do story, mas a entrega dos relatos continua no chat principal + Messenger, sem WhatsApp; o adesivo de link do story continua apontando para o site.
