# Violão dos Hinos — DigitaHinos (PWA)

Aplicativo instalável (PWA) para **executar os 480 hinos do Hinário nº 5 em violão fingerstyle**.

- **Tela principal** → ⚙ **Configurações** → **Biblioteca de hinos (480)** → escolher um hino → **área de execução**.
- **Área de execução**
  - Em cima, a **partitura 16:9** (ideal para YouTube) com fundo sépia: pauta do violão, espaço, **letra** (do MXL), **diagramas de acordes** e **tablatura**.
  - Embaixo, o **violão animado**: números dos dedos da mão esquerda (1-4) e a digitação da mão direita (**p i m a**).
  - Arranjo automático: **melodia** (soprano) + **baixo com o polegar (p) nas tônicas** de cada acorde + **dedilhado** com as demais notas do acorde até a próxima mudança.
  - O tom é transposto automaticamente para as posições mais fáceis do violão (dá para mudar com − / + ou escolher "Original com capotraste" nas configurações).
- **Duas vozes/aparências de violão**: **náilon** (clássico, madeira clara, som quente) e **aço** (folk, sunburst escuro, som brilhante). O som é sintetizado no próprio aparelho (nenhum arquivo de áudio).
- **Técnicas na melodia**: o arranjo inclui **hammer-on (H)** e **slide (sl)** em trechos adequados (marcados na tablatura); a nota de chegada recebe um adorno rápido (nota anterior re-tocada + hammer ou slide).
- **Baixar PDF** (botão **⬇ PDF** na barra de cima da área de execução): gera um PDF A4 paisagem do hino como está sendo executado (tom, capotraste, dedilhado e tablatura atuais), uma página por tela da partitura, mais uma página de **letra completa** (todas as estrofes e o coro). Todas as páginas levam a marca d'água **Wesley Capucho**: pequena no rodapé e várias marcas diagonais quase transparentes ao longo da página. Funciona offline, sem bibliotecas externas.
- **Modo vídeo** (botão ⛶): esconde as barras e deixa só a partitura 16:9 + violão, para gravar a tela.

## Baixar vídeo editado (botão 🎬 Vídeo)
Na área de execução, toque em **🎬 Vídeo**: o app toca o hino e grava sozinho, com o som do violão, um arquivo **MP4/WebM** que baixa no final. A edição é contínua: **título animado** (Hino 194 / Fingerstyle CCB / por Wesley Capucho), **CTAs** em ciclo (inscrição, like, compartilhar, pedir hino), **marca d'água** (logo) e, no fim, a **tela de venda com a sua voz** (`audio/venda.mp3`). Em ⚙ Configurações (Vídeo) escolha: *partitura e depois só o violão* (padrão), só a partitura ou só o violão; e ligue/desligue a edição. Textos, tempos, cores e posições: `edicao-config.js`. Mantenha a tela aberta durante a gravação.

## Como publicar no GitHub Pages (pelo celular)

1. Crie um repositório novo (ex.: `violao-hinos`).
2. **Add file → Upload files** e envie **todos os arquivos desta pasta** (todos ficam na raiz, sem subpastas).
3. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.**
4. Abra `https://SEU-USUARIO.github.io/violao-hinos/` e use **Instalar app / Adicionar à tela inicial**.

> Ao atualizar qualquer arquivo, mude `VERSION` em `sw.js` (ex.: `v2`) para o aplicativo instalado baixar a nova versão.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html`, `app.css`, `app.js` | telas, biblioteca, configurações e controles |
| `arranger.js` | motor de arranjo: acordes → posições no violão → dedos (esquerda e p-i-m-a) → escolha do tom |
| `sheet.js` | partitura 16:9: pauta, letra, diagramas e tablatura |
| `guitar.js` | violão animado (náilon e aço) |
| `audio.js` | síntese do violão (Karplus-Strong) e reprodução sincronizada |
| `video.js`, `edicao-config.js`, `marca.png` + `marca-escura.png`, `audio/venda.mp3` | vídeo editado: gravação, título, CTAs, marca d'água e áudio de venda |
| `pdf.js` | exportação em PDF com marca d'água (para trocar o nome, altere `MARK` no início do arquivo) |
| `vexflow.js` | biblioteca de notação musical (VexFlow 4.2.5, licença MIT) |
| `hinos.json` | os 480 hinos convertidos dos MXL (melodia, letra, acordes, repetições) |
| `manifest.webmanifest`, `sw.js` | PWA instalável e funcionamento offline |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`, `icon.svg` | ícones |

## Observações

- Os acordes são **detectados automaticamente** a partir das 4 vozes do MXL (soprano, contralto, tenor e baixo). O baixo do arranjo toca sempre a **tônica** do acorde.
- Hinos com várias estrofes: a execução percorre todas (ou só a 1ª, nas configurações); a letra da estrofe atual aparece na partitura. O "Coro" é tocado após cada estrofe.
- Fermatas alongam o tempo; repetições e casas 1ª/2ª dos 4 hinos que as usam são respeitadas.
