/**
 * Portfólio: vídeos reais produzidos pela Fast Up (pasta Fast Up/Conteúdos, comprimidos em public/videos/portfolio).
 * Só entra material real. Pessoas que aparecem nos vídeos: confirmar a autorização de uso no site.
 */
export type ItemPortfolio = {
  id: string;
  tipo: string;
  titulo: string;
  descricao: string;
  video: string;
  poster: string;
  largura: number;
  altura: number;
  /** Duração em segundos (aparece no card). */
  duracao: number;
  /** Vídeo sem áudio (bastidores). */
  mudo?: boolean;
};

export const PORTFOLIO: ItemPortfolio[] = [
  {
    id: 'tour-apartamento',
    tipo: 'Tour do imóvel',
    titulo: 'Apartamento com área privativa',
    descricao: 'A corretora conduz o tour pelos ambientes, na ordem de uma visita, com legendas e a marca no vídeo.',
    video: '/videos/portfolio/tour-apartamento.mp4',
    poster: '/videos/portfolio/tour-apartamento.jpg',
    largura: 464,
    altura: 832,
    duracao: 99,
  },
  {
    id: 'corretora-apresenta-imovel',
    tipo: 'Apresentação com corretora',
    titulo: 'Imóvel no bairro Ouro Preto, em BH',
    descricao: 'Vídeo gravado no local, com a corretora apresentando o imóvel e o que fica perto, editado com legendas.',
    video: '/videos/portfolio/corretora-apresenta-imovel.mp4',
    poster: '/videos/portfolio/corretora-apresenta-imovel.jpg',
    largura: 720,
    altura: 1280,
    duracao: 22,
  },
  {
    id: 'reels-imovel-vazio',
    tipo: 'Reels',
    titulo: 'Dicas para gravar imóvel vazio',
    descricao: 'Reels publicado pela Fast Up com imagens reais de um imóvel vazio e técnicas de edição.',
    video: '/videos/portfolio/reels-imovel-vazio.mp4',
    poster: '/videos/portfolio/reels-imovel-vazio.jpg',
    largura: 720,
    altura: 1280,
    duracao: 28,
  },
  {
    id: 'bastidores-gravacao',
    tipo: 'Bastidores',
    titulo: 'Um dia de gravação',
    descricao: 'Captação com estabilizador num prédio residencial, com a corretora em cena.',
    video: '/videos/portfolio/bastidores-gravacao.mp4',
    poster: '/videos/portfolio/bastidores-gravacao.jpg',
    largura: 576,
    altura: 1024,
    duracao: 22,
    mudo: true,
  },
];
