/**
 * Configuração central do site e do conteúdo (blog e soluções).
 * Os campos `category`, `servico` e `publico` dos arquivos Markdown
 * só aceitam os slugs definidos aqui (o schema valida no build).
 */

export const SITE = {
  name: 'Fast Up',
  fullName: 'Fast Up — MKT Imobiliário',
  alternateName: ['Fast Up MKT Imobiliário', 'Fast Up Marketing Imobiliário'],
  url: 'https://sejafastup.com.br',
  description:
    'Marketing digital focado no mercado imobiliário: produção de vídeo, tráfego pago, sites e o curso Corretor de Autoridade.',
  ogImage: '/assets/brand-original-3.png',
  instagram: 'https://www.instagram.com/sejafastup/',
} as const;

/**
 * Área de atendimento: gravação presencial em Belo Horizonte e região metropolitana (a mesma do Perfil da
 * Empresa no Google); tráfego pago e cursos também atendem outras cidades, a distância (confirmado em 02/12/2026).
 * Usada no texto das páginas e no areaServed do schema. Não há uma página por cidade:
 * a única página regional é /marketing-imobiliario-bh/.
 */
export const AREA = {
  regiao: 'Belo Horizonte e região metropolitana',
  curta: 'BH e região metropolitana',
  cidades: ['Belo Horizonte', 'Contagem', 'Betim', 'Nova Lima', 'Sabará', 'Santa Luzia', 'Lagoa Santa', 'Vespasiano', 'Ribeirão das Neves', 'Ibirité', 'Brumadinho', 'Pedro Leopoldo'],
} as const;

/** Data da última alteração da home, da /marketing-imobiliario-bh/ e da /sobre/ (lastmod no sitemap). */
export const PAGINAS_FIXAS_ATUALIZADAS = '2026-12-01';

/** Data da última alteração da /vender-meu-imovel/ (lastmod no sitemap). */
export const VENDER_ATUALIZADA = '2026-12-12';

/** Categorias do blog. Cada categoria tem (ou terá) um post pilar. */
export const CATEGORIES = [
  {
    slug: 'trafego-pago',
    nome: 'Tráfego pago',
    descricao: 'Meta Ads, Google Ads e campanhas para gerar contatos de compradores de imóveis.',
  },
  {
    slug: 'video-imobiliario',
    nome: 'Vídeo imobiliário',
    descricao: 'Roteiro, gravação e edição de vídeos de imóveis que prendem a atenção e geram visitas.',
  },
  {
    slug: 'leads-e-atendimento',
    nome: 'Leads e atendimento',
    descricao: 'Onde anunciar, como receber contatos e como responder para transformar lead em visita.',
  },
  {
    slug: 'gestao-comercial',
    nome: 'Gestão comercial',
    descricao: 'Funil de vendas, metas, rotina da equipe e indicadores para vender mais imóveis.',
  },
] as const;

/** Serviços que a Fast Up vende. Base das páginas de soluções. */
export const SERVICOS = [
  {
    slug: 'trafego-pago',
    nome: 'Tráfego pago',
    descricao: 'Campanhas no Meta Ads (Instagram e Facebook) com contatos direto no WhatsApp.',
  },
  {
    slug: 'video-imobiliario',
    nome: 'Produção de vídeo imobiliário',
    descricao: 'Roteiro, captação e edição de vídeos de imóveis para anúncios e redes sociais.',
  },
  {
    slug: 'site',
    nome: 'Site e landing page',
    descricao: 'Sites e landing pages para corretores, imobiliárias e empreendimentos, feitos para receber o tráfego e gerar contato.',
  },
] as const;

/** Públicos atendidos. */
export const PUBLICOS = [
  { slug: 'imobiliarias', nome: 'Imobiliárias' },
  { slug: 'corretores', nome: 'Corretores' },
  { slug: 'incorporadoras', nome: 'Construtoras e incorporadoras' },
  { slug: 'loteadoras', nome: 'Loteadoras' },
] as const;

/**
 * Navegação principal, usada no cabeçalho da landing (React) e das páginas de conteúdo (Astro).
 * `section` marca os links que levam a uma seção da home. O logo leva ao início;
 * os menus móveis e o rodapé acrescentam o link "Início" (NAV_INICIO).
 */
export const NAV: { href: string; label: string; section?: string }[] = [
  { href: '/#quem-somos', label: 'Quem somos', section: 'quem-somos' },
  { href: '/#servicos', label: 'Serviços', section: 'servicos' },
  { href: '/#curso', label: 'Curso', section: 'curso' },
  { href: '/solucoes/', label: 'Soluções' },
  { href: '/blog/', label: 'Blog' },
  { href: '/#contato', label: 'Contato', section: 'contato' },
];

export const NAV_INICIO = { href: '/', label: 'Início' };

/** Links do rodapé: posts pilar do blog e atalhos para as soluções. */
export const FOOTER_LINKS = {
  blog: [
    { href: '/blog/trafego-pago-para-imobiliarias/', label: 'Tráfego pago para imobiliárias' },
    { href: '/blog/como-fazer-video-de-imovel/', label: 'Como fazer vídeo de imóvel' },
    { href: '/blog/como-anunciar-imoveis-na-internet/', label: 'Como anunciar imóveis na internet' },
    { href: '/blog/funil-de-vendas-imobiliario/', label: 'Funil de vendas imobiliário' },
    { href: '/blog/', label: 'Todos os artigos' },
  ],
  solucoes: [
    { href: '/solucoes/#trafego-pago', label: 'Tráfego pago por tipo de imóvel' },
    { href: '/solucoes/#video-imobiliario', label: 'Vídeo imobiliário por tipo de imóvel' },
    { href: '/solucoes/#site', label: 'Site e landing page' },
    { href: '/marketing-imobiliario-bh/', label: 'Marketing imobiliário em BH' },
    { href: '/vender-meu-imovel/', label: 'Vender meu imóvel' },
    { href: '/sobre/', label: 'Sobre a Fast Up' },
  ],
};

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export type ServicoSlug = (typeof SERVICOS)[number]['slug'];
export type PublicoSlug = (typeof PUBLICOS)[number]['slug'];

export const slugs = <T extends readonly { slug: string }[]>(list: T) =>
  list.map((item) => item.slug) as [T[number]['slug'], ...T[number]['slug'][]];

export const categoria = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const servico = (slug: string) => SERVICOS.find((s) => s.slug === slug);
export const publico = (slug: string) => PUBLICOS.find((p) => p.slug === slug);
