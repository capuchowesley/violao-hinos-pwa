// ===== CONFIGURAÇÃO DO VÍDEO (botão "🎬 Vídeo") — edite só este arquivo =====
window.EDICAO_CFG = {
  // --- Vídeo ---
  altura: 1080,                      // 1080 (Full HD) ou 720 (mais leve para celulares fracos)
  fps: 30,
  corFundo: '#0b1030',               // cor de fundo/margem (mesma azul-marinho do outro app)
  corDestaque: '#e10600',            // vermelho da barra do título, dos avisos e do botão final

  // --- Título animado no começo ({n} = número do hino) ---
  titulo: ['Hino {n}', 'Fingerstyle CCB', 'by Wesley Capucho'],
  tituloSeg: 4.5,                    // quantos segundos fica na tela

  // --- CTAs (avisos) ao longo do vídeo, um de cada vez, em ciclo ---
  primeiroCtaSeg: 12,                // quando aparece o 1º aviso
  intervaloSeg: 22,                  // de quanto em quanto tempo aparece um novo
  duracaoCtaSeg: 5,                  // quanto tempo cada aviso fica
  posicaoCta: 'baixo-direita',       // 'baixo-direita' | 'baixo-esquerda' | 'topo-direita' | 'topo-esquerda'
  ctas: [
    { icone: '🔔', texto: 'Inscreva-se no canal!' },
    { icone: '👍', texto: 'Deixe seu like!' },
    { icone: '↗️', texto: 'Compartilhe com a igreja!' },
    { icone: '💬', texto: 'Peça seu hino nos comentários!' }
  ],

  // --- Marca d'água (logo) em todo o vídeo ---
  marca: {
    ativo: true,
    arquivo: 'marca.png',
    posicao: 'topo-direita',         // 'topo-direita' | 'topo-esquerda' | 'baixo-direita' | 'baixo-esquerda'
    tamanho: 1,                      // 1 = padrão; 0.8 menor, 1.3 maior
    opacidade: 0.95
  },

  // --- Final do hino: tela de venda + seu áudio (audio/venda.mp3) ---
  audioFinal: 'audio/venda.mp3',
  finalTitulo: 'Quer o aplicativo ou o Hinário em PDF?',
  finalTexto: 'Clique no link da BIO',
  finalSemAudioSeg: 6                // se o áudio não existir, a tela final dura este tempo
};
