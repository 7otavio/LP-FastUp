# Reformulação visual: checklist das 48 páginas

Branch `redesign-visual`, dezembro de 2026. As 48 páginas saem de 6 modelos, então cada mudança de modelo vale para todas as páginas dele, com a particularidade de cada uma (capa, categoria, serviço, público, nicho, conteúdos relacionados e solução complementar).

## Como foi verificado

- **Build e tipos:** `npm run check` (astro check + build + `scripts/validar-site.mjs`) sem erros: um H1 por página, title/description/canonical únicos, nenhum link interno quebrado.
- **Responsividade:** as 48 páginas abertas em 3 larguras (celular 390 px, tablet 820 px, desktop 1440 px) com teste automático de estouro horizontal e de erros de JavaScript (144 verificações, nenhum problema). Revisão visual por captura de tela de cada modelo no desktop e no celular.
- **Funcionalidades:** teste automático de filtros, busca, estado vazio, limpar filtros, links por #hash, copiar link (sucesso e erro), FAQ, sumário ativo, barra de leitura, barra de WhatsApp no celular, menus móveis e animações de entrada. Todos os links de WhatsApp, Instagram e e-mail e o vídeo do curso foram mantidos.
- **O que não foi feito:** nenhum texto de post ou solução foi reescrito; nenhuma métrica foi inventada (os números exibidos são contagens reais do conteúdo).

## Modelos e componentes compartilhados

- [x] Design system em `src/index.css` (tipografia, botões, cards, badges, chips, campos, estados, mídia, artigo, tabelas) e tokens no `tailwind.config.js`
- [x] Cabeçalho das páginas de conteúdo: menu em pílula com página ativa, menu móvel em painel (`<dialog>`), barra de progresso de leitura
- [x] Menu da landing unificado com o mesmo `NAV` (inclui Soluções)
- [x] Rodapé com colunas Navegação, Blog (4 guias) e Soluções
- [x] Breadcrumb, FAQ animado, chamada para ação, cards de post e de solução, sumário, compartilhar, autoria, filtro reutilizável
- [x] Capas: 32 fotos do corpo viraram capa e 12 páginas sem foto receberam capa nova do Pexels (via a chave já configurada, sem nova integração); og:image e schema usam a capa de cada página
- [x] Tabelas dos artigos em container rolável com sombra de rolagem (antes espremiam no celular)

## Páginas

Legenda: M = mapeada · A = analisada · D = design modernizado · R = responsividade revisada · F = funcionalidades verificadas

| # | Página | URL | Modelo | Capa | M | A | D | R | F |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Home (landing) | `/` | Landing React (SSR + hidratação) | Animação de marca + fotos dos guias | [x] | [x] | [x] | [x] | [x] |
| 2 | Para proprietários | `/proprietarios/` | Landing React (SSR + hidratação) | Foto existente (interior.jpg) | [x] | [x] | [x] | [x] | [x] |
| 3 | Índice do blog | `/blog/` | Índice com filtro | Nova do Pexels (Polina Kovaleva) | [x] | [x] | [x] | [x] | [x] |
| 4 | Índice de soluções | `/solucoes/` | Índice com filtro | Nova do Pexels (Lin Htet Tun) | [x] | [x] | [x] | [x] | [x] |
| 5 | Anúncios de imóveis que não geram leads: diagnóstico em 5 passos | `/blog/anuncios-de-imoveis-que-nao-geram-leads/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 6 | Como anunciar imóveis na internet: canais, anúncio e atendimento | `/blog/como-anunciar-imoveis-na-internet/` | Post do blog | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 7 | Como captar imóveis para vender: canais, abordagem e exclusividade | `/blog/como-captar-imoveis/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 8 | Como fazer vídeo de imóvel que gera contato: guia passo a passo | `/blog/como-fazer-video-de-imovel/` | Post do blog | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 9 | Como responder lead imobiliário no WhatsApp: mensagens e prazos | `/blog/como-responder-lead-imobiliario-no-whatsapp/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 10 | Conteúdo para corretor de imóveis: o que postar para ganhar autoridade | `/blog/conteudo-para-corretor-de-imoveis/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 11 | CRM imobiliário: o que é, para que serve e como escolher | `/blog/crm-imobiliario/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 12 | Funil de vendas imobiliário: como montar o seu, etapa por etapa | `/blog/funil-de-vendas-imobiliario/` | Post do blog | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 13 | Gestão de equipe de corretores: rotina, metas e acompanhamento | `/blog/gestao-de-equipe-de-corretores/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 14 | Google Ads para imóveis: quando vale a pena e como começar | `/blog/google-ads-para-imoveis/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 15 | Qualificação de leads imobiliários: perguntas e critérios práticos | `/blog/qualificacao-de-leads-imobiliarios/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 16 | Quanto custa tráfego pago para imobiliária e como calcular o seu | `/blog/quanto-custa-trafego-pago-para-imobiliaria/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 17 | Tráfego pago para imobiliárias: como gerar leads que viram visita | `/blog/trafego-pago-para-imobiliarias/` | Post do blog | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 18 | Vídeo de imóvel com drone: quando vale a pena e o que mostrar | `/blog/video-de-imovel-com-drone/` | Post do blog | Primeira foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 19 | Anúncios para captar imóveis: proprietários que chamam você | `/solucoes/trafego-pago-para-captacao-de-imoveis/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 20 | Tráfego pago para condomínios fechados: anúncios para quem busca casa | `/solucoes/trafego-pago-para-condominios-fechados/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 21 | Tráfego pago para corretor de imóveis: anúncios com verba enxuta | `/solucoes/trafego-pago-para-corretor-autonomo/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 22 | Leads para equipe de corretores: campanhas e distribuição organizadas | `/solucoes/trafego-pago-para-equipes-de-corretores/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 23 | Tráfego pago para estoque de construtora: vender as últimas unidades | `/solucoes/trafego-pago-para-estoque-de-construtora/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 24 | Tráfego pago para imobiliária de bairro: anúncios para a sua região | `/solucoes/trafego-pago-para-imobiliaria-de-bairro/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 25 | Tráfego pago para imobiliária de locação: menos tempo de imóvel vago | `/solucoes/trafego-pago-para-imobiliaria-de-locacao/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 26 | Anúncios para imóveis comerciais: salas, lojas e galpões | `/solucoes/trafego-pago-para-imoveis-comerciais/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 27 | Anúncios para imóveis de alto padrão: menos curioso, mais comprador | `/solucoes/trafego-pago-para-imoveis-de-alto-padrao/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 28 | Anúncios para imóveis econômicos: contatos de quem consegue financiar | `/solucoes/trafego-pago-para-imoveis-economicos/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 29 | Anúncios para imóveis na praia: compradores de outras cidades | `/solucoes/trafego-pago-para-imoveis-na-praia/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 30 | Anúncios de imóveis para investidores: números claros, sem promessa | `/solucoes/trafego-pago-para-imoveis-para-investidores/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 31 | Tráfego pago para imóveis rurais: chácaras, sítios e fazendas | `/solucoes/trafego-pago-para-imoveis-rurais/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 32 | Tráfego pago para lançamentos imobiliários na planta | `/solucoes/trafego-pago-para-lancamentos-na-planta/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 33 | Anúncios para locação por temporada: mais reservas diretas | `/solucoes/trafego-pago-para-locacao-por-temporada/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 34 | Tráfego pago para loteamentos: contatos de quem quer comprar lote | `/solucoes/trafego-pago-para-loteamentos/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 35 | Vídeo para captação de imóveis: o argumento que convence o proprietário | `/solucoes/video-imobiliario-para-captacao-de-imoveis/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 36 | Vídeo de condomínio fechado: a casa e a rotina que vêm junto | `/solucoes/video-imobiliario-para-condominios-fechados/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 37 | Vídeo para corretor autônomo: imóvel e autoridade no mesmo conteúdo | `/solucoes/video-imobiliario-para-corretor-autonomo/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 38 | Vídeo de bairro para imobiliária: mostrar a região que você conhece | `/solucoes/video-imobiliario-para-imobiliaria-de-bairro/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 39 | Vídeo de imóvel para alugar: tour rápido que filtra o inquilino | `/solucoes/video-imobiliario-para-imobiliaria-de-locacao/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 40 | Vídeo de imóvel comercial: o que a empresa precisa ver antes da visita | `/solucoes/video-imobiliario-para-imoveis-comerciais/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 41 | Vídeo de imóvel de alto padrão: produção à altura do imóvel | `/solucoes/video-imobiliario-para-imoveis-de-alto-padrao/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 42 | Vídeo de imóvel na praia: tour completo para quem compra de longe | `/solucoes/video-imobiliario-para-imoveis-na-praia/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 43 | Vídeo de imóvel rural: a propriedade inteira, da porteira à água | `/solucoes/video-imobiliario-para-imoveis-rurais/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 44 | Vídeo para imóveis usados: mostrar o imóvel como ele é e gerar visita | `/solucoes/video-imobiliario-para-imoveis-usados/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 45 | Vídeo para lançamento imobiliário: como mostrar o que ainda não existe | `/solucoes/video-imobiliario-para-lancamentos-na-planta/` | Página de solução | Nova do Pexels | [x] | [x] | [x] | [x] | [x] |
| 46 | Vídeo para imóvel de temporada: mostrar a estadia, não só a casa | `/solucoes/video-imobiliario-para-locacao-por-temporada/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 47 | Vídeo para loteamento: mostrar o terreno, a infraestrutura e o entorno | `/solucoes/video-imobiliario-para-loteamentos/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |
| 48 | Vídeo de acompanhamento de obra: confiança para quem comprou na planta | `/solucoes/video-imobiliario-para-obras-em-andamento/` | Página de solução | Foto do corpo virou capa | [x] | [x] | [x] | [x] | [x] |

### Detalhe das páginas únicas

- **Home (landing)** (`/`): HTML completo no build (antes vinha vazio); menu unificado com "Soluções"; nova seção "Conteúdo e soluções" com 3 guias e atalho para as 30 soluções; botões e rótulos do design system; schema Organization + WebSite; description reduzida para 158 caracteres.
- **Para proprietários** (`/proprietarios/`): HTML completo no build; topo com foto em moldura e cartão flutuante; etapas numeradas ligadas por linha; bloco final de WhatsApp; og:image própria e breadcrumb no schema.
- **Índice do blog** (`/blog/`): Topo com foto e indicadores reais (artigos, categorias, horas de leitura); "Guias completos" com destaque + 3 compactos; filtro por categoria com contagem, busca sem acento, estado vazio, "Limpar filtros" e link por #categoria; schema Blog.
- **Índice de soluções** (`/solucoes/`): Topo com foto e indicadores reais; cartões de serviço que filtram; filtro por público + busca; estado vazio; nova tabela "Soluções por tipo de operação" (tráfego × vídeo por nicho); schema ItemList.

### O que muda em todos os posts (14)

Capa grande com crédito, selo da categoria e de guia completo, data e tempo de leitura; sumário fixo na lateral que acompanha a leitura (no celular, sumário recolhível); artigo com subtítulos marcados, tabelas roláveis e legendas de foto; compartilhar (WhatsApp, LinkedIn, copiar link com aviso); FAQ; bloco de autoria; chamada para ação da categoria e cartão de WhatsApp fixo na lateral; soluções relacionadas e "Leia também" com fotos.

### O que muda em todas as soluções (30)

Topo em duas colunas com capa, cartão do serviço e ficha (serviço, público, tipo de operação); desafios numerados; artigo; processo em linha do tempo; painel "O que você recebe"; link para a solução complementar do mesmo nicho (tráfego ↔ vídeo), quando existe; FAQ; conteúdos para aprofundar com fotos; chamada para ação; outras soluções; barra de WhatsApp fixa no celular.

## Pendências

- Publicar: a branch ainda não foi para o ar. Depois de aprovada, fazer o merge na `main` e o deploy no Netlify.
- Depois do deploy: pedir reindexação da home e de `/proprietarios/` no Search Console (Inspeção de URL), já que agora o HTML delas tem conteúdo.
