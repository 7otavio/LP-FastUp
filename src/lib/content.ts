import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { AREA, SITE } from '@/config/site';
import { EMAIL, WHATSAPP_E164 } from '@/contact';

export type Post = CollectionEntry<'blog'>;
export type Solucao = CollectionEntry<'solucoes'>;

const byDate = <T extends { data: { pubDate: Date } }>(a: T, b: T) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export async function getPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(byDate);
}

export async function getSolucoes() {
  return (await getCollection('solucoes', ({ data }) => !data.draft)).sort((a, b) => a.data.title.localeCompare(b.data.title, 'pt-BR'));
}

/** Primeira letra maiúscula (nichos vêm em minúsculas: "imóveis na praia"). */
export const capitalizar = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

/** <title> da página: acrescenta " | Fast Up" só quando o total cabe em 60 caracteres. */
export const tituloPagina = (titulo: string) => (titulo.length + ' | Fast Up'.length <= 60 ? `${titulo} | Fast Up` : titulo);

/** Chave do nicho para agrupar soluções de serviços diferentes (ignora maiúsculas e acentos). */
export const chaveNicho = (nicho: string) => nicho.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

export const postUrl = (id: string) => `/blog/${id}/`;
export const solucaoUrl = (id: string) => `/solucoes/${id}/`;
export const absolute = (path: string) => new URL(path, SITE.url).href;

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** Conta palavras do Markdown (ignora sintaxe de links, títulos e listas). */
export function wordCount(markdown = '') {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|\-]+/g, ' ');
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function readingTime(markdown = '') {
  return Math.max(1, Math.round(wordCount(markdown) / 200));
}

/** Área de atendimento no formato do schema.org: Brasil (tráfego pago e cursos a distância), BH, a região metropolitana e as cidades citadas no site. */
export const AREA_SERVED = [
  { '@type': 'Country', name: 'Brasil' },
  { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Belo Horizonte' },
  ...AREA.cidades.map((cidade) => ({ '@type': 'City', name: `${cidade}, MG` })),
];

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.fullName,
  alternateName: [...SITE.alternateName],
  url: SITE.url,
  logo: absolute('/assets/logo-light.webp'),
  email: EMAIL,
  telephone: WHATSAPP_E164,
  sameAs: [SITE.instagram],
  areaServed: AREA_SERVED,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: WHATSAPP_E164,
    email: EMAIL,
    areaServed: 'BR',
    availableLanguage: 'Portuguese',
  },
};

type Capa = { src: ImageMetadata; alt: string };

/** Versão JPG da capa para og:image e para o schema (1200 px de largura, sem ampliar fotos menores). */
export async function imagemDeCompartilhamento(capa: Capa) {
  const width = Math.min(1200, capa.src.width);
  const img = await getImage({ src: capa.src, width, format: 'jpg', quality: 80 });
  return { src: img.src, width, height: Math.round((capa.src.height * width) / capa.src.width), alt: capa.alt };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqLd(items: { pergunta: string; resposta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: item.resposta },
    })),
  };
}
