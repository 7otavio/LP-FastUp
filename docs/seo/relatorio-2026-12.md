# Relatório de SEO: dezembro de 2026

Branch `seo-2026-12` (feita sobre a `redesign-visual`). Nada foi publicado na `main` ainda.

## a) Search Console

Nenhuma ação foi feita no Search Console nesta etapa: a sessão de trabalho não tinha acesso ao navegador. Ficam pendentes:

- Inspeção de URL e "Testar URL publicado" de `/solucoes/video-imobiliario-para-lancamentos-na-planta/` ("Detectada, mas não indexada") e pedido de indexação.
- "Testar URL publicado" da home e da `/proprietarios/` antes e depois do deploy, para confirmar que o Google passa a ver o H1, os textos e os links (o HTML gerado agora traz tudo; antes vinha vazio).
- Depois do deploy: reenviar o sitemap e pedir indexação, nesta ordem: home, `/proprietarios/`, `/marketing-imobiliario-bh/`, `/sobre/` e as 6 soluções novas; nos dias seguintes, os 14 posts (cota diária perto de 10 pedidos).

## b) Tabela das 48 páginas

Não montada: depende das exportações do Search Console (Desempenho por página e por consulta, últimos 3 meses, e Indexação → Páginas). Data do último rastreamento e canonical escolhido pelo Google só aparecem na Inspeção de URL de cada página. Dados conhecidos em 01/12/2026: 47 de 48 indexadas; 209 impressões, 5 cliques e posição média 42,6 nos últimos 3 meses; "Página com redirecionamento" para `http://sejafastup.com.br/` e `/proprietarios` sem barra (normal).

## c) Oportunidades e o que foi aplicado

| # | Oportunidade (dado do Search Console) | O que foi feito |
| --- | --- | --- |
| 1 | Home e /proprietarios/ com HTML vazio (`client:only`) | Renderização no build (`client:load`); H1, textos e links no HTML; validador agora reprova `client:only` |
| 2 | "crm corretor", posição 8 | Seção "CRM para corretor autônomo" em `/blog/crm-imobiliario/`, `updatedDate` |
| 3 | "ideias de conteúdo para corretor de imóveis", posição 18 | Seção renomeada para o termo exato e palavra-chave secundária em `/blog/conteudo-para-corretor-de-imoveis/`, links para 3 posts novos, `updatedDate` |
| 4 | "como gerar leads para o mercado imobiliário" caía em `/blog/`, posição 11 | Post novo `/blog/como-gerar-leads-imobiliarios/` com o termo como secundária |
| 5 | "tráfego pago para construtora" caía em lançamentos, posição 65 | Solução nova `/solucoes/trafego-pago-para-construtoras-e-incorporadoras/` |
| 6 | "mídia paga para construtoras e incorporadoras", posição 93 | Mesma solução, com o termo como palavra-chave secundária e na description |
| 7 | "fast up", posição 6 | Título da home começando por "Fast Up", schema Organization com nomes alternativos, página `/sobre/` |
| 8 | Nenhuma página citava Belo Horizonte (Perfil da Empresa é de BH e RMBH) | BH no Hero, Quem somos, Contato e rodapé; página `/marketing-imobiliario-bh/`; `areaServed` no schema |
| 9 | Página "Detectada, mas não indexada" (vídeo para lançamentos) | Recebe links das soluções novas de site para lançamento e de vídeo para construtoras; falta pedir indexação |
| 10 | Títulos cortados no Google (36 acima de 60 caracteres) | Validador passa a avisar; páginas novas com até 60; títulos antigos a revisar com os dados por página |

## d) O que mudou no site

- Velocidade: fontes Sora e Inter no próprio site com preload (sem Google Fonts), fundo animado e animação Remotion carregando depois do conteúdo (no celular, a animação só carrega se a pessoa tocar em "Ver animação"), hidratação da landing com `client:idle`, capas dos vídeos aplicadas só quando o vídeo chega perto da tela, fotos do topo em WebP, `width` e `height` em todas as imagens, cache longo para `/_astro/` e `/fonts/`.
- Lighthouse no celular (local, com compressão, 01/12/2026): home com performance 91, LCP 2,0 s e 249 KB na abertura; `/proprietarios/` 97 e LCP 2,5 s; post 98; solução 98; `/marketing-imobiliario-bh/` 96 e LCP 2,7 s. SEO, acessibilidade e boas práticas em 100 nas cinco. Na mesma medição, a home atual no ar tinha performance 77, LCP 4,4 s e 559 KB. Conferir de novo no PageSpeed depois do deploy.
- Telefone oficial (31) 97304-2537 no site e no schema.
- `/proprietarios/` reescrita: marketing para quem vende, sem intermediação (sem CRECI), etapas, entregas e FAQ com FAQPage; contato falando com o proprietário.
- Portfólio com 4 vídeos reais da Fast Up na home, nas soluções de vídeo, em `/sobre/` e em `/marketing-imobiliario-bh/`.
- Novo serviço "Site e landing page"; mapa de soluções com 3 serviços; bloco "Combine com" por nicho.
- Sitemap com as páginas novas e `lastmod` na home e na `/proprietarios/`.

### Páginas novas (22)

Fixas: `/marketing-imobiliario-bh/`, `/sobre/`.

Soluções: `/solucoes/site-para-corretor-de-imoveis/`, `/solucoes/site-para-imobiliaria/`, `/solucoes/site-para-lancamento-imobiliario/`, `/solucoes/site-para-loteamento/`, `/solucoes/trafego-pago-para-construtoras-e-incorporadoras/`, `/solucoes/video-imobiliario-para-construtoras-e-incorporadoras/`.

Posts: `/blog/formulario-ou-whatsapp-em-anuncios-de-imoveis/`, `/blog/publico-para-anuncios-de-imoveis/`, `/blog/remarketing-para-imoveis/`, `/blog/criativos-para-anuncios-de-imoveis/`, `/blog/roteiro-de-reels-para-imoveis/`, `/blog/como-fotografar-imovel-com-celular/`, `/blog/ia-para-corretores-de-imoveis/`, `/blog/tour-virtual-de-imovel/`, `/blog/instagram-para-imobiliaria/`, `/blog/como-gerar-leads-imobiliarios/`, `/blog/portais-imobiliarios/`, `/blog/google-meu-negocio-para-imobiliaria/`, `/blog/como-precificar-imovel-para-venda/`, `/blog/plano-de-marketing-imobiliario/`.

## e) Pendências que dependem do Otávio

1. OK para publicar (merge de `redesign-visual` + `seo-2026-12` na `main`).
2. Acesso ao Search Console nesta sessão (extensão Claude in Chrome) ou as exportações citadas no item b.
3. ~~Área de atendimento~~: respondido em 02/12/2026. Gravação presencial em BH e região; tráfego pago e cursos também atendem outras cidades, a distância. Site e schema (`areaServed` com Brasil) já ajustados.
4. Autor dos posts (pergunta 6): nome, cargo e bio para trocar o autor do BlogPosting de Organization para Person e mostrar o autor nos posts. Hoje aparece "Equipe Fast Up".
5. Autorização de uso no site das pessoas que aparecem nos vídeos do portfólio (corretoras dos vídeos de 14/10 e do bairro Ouro Preto).
6. Confirmar o que a página de BH afirma sobre o atendimento: gravação presencial em BH e região, e acompanhamento pelo WhatsApp.
7. Atualizar o telefone do Perfil da Empresa, se ainda não for o (31) 97304-2537, e o link do Perfil quando existir (vai no `sameAs` do schema).

## Rotina semanal

Uma vez por semana: conferir Páginas e Sitemaps; pedir indexação do que estiver como não indexado; comparar cliques, impressões e posição com a semana anterior; atualizar esta lista de oportunidades.
