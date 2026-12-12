/**
 * Conteúdo da página /vender-meu-imovel/ (usado pelo componente React e pelo schema FAQPage da rota Astro).
 * Palavra-chave principal: "vender meu imóvel". A Fast Up tem CRECI (confirmado pelo Otávio em 12/12/2026)
 * e cuida da divulgação e da venda.
 */

export const DIFERENCIAIS_PROPRIETARIO = [
  {
    titulo: 'Fotos profissionais do imóvel',
    texto: 'Ambientes arrumados, boa luz e os ângulos que mostram o espaço de verdade. A foto é a primeira coisa que o comprador vê no anúncio.',
  },
  {
    titulo: 'Vídeo com roteiro e edição',
    texto: 'Gravamos o imóvel na ordem de uma visita, da fachada aos cômodos, com legendas e cortes curtos para as redes sociais.',
  },
  {
    titulo: 'Anúncios digitais na região certa',
    texto: 'Campanhas no Instagram e no Facebook para pessoas com perfil de comprador, nas cidades e nos bairros que fazem sentido para o seu imóvel.',
  },
  {
    titulo: 'Atendimento até a venda',
    texto: 'Recebemos os interessados, tiramos as dúvidas, combinamos as visitas com você e levamos as propostas para a sua decisão.',
  },
];

export const ETAPAS_PROPRIETARIO = [
  {
    titulo: 'Conversa sobre o imóvel',
    texto: 'Você conta pelo WhatsApp onde fica o imóvel, o tipo, o valor que espera e o prazo que tem em mente.',
  },
  {
    titulo: 'Fotos e vídeo no local',
    texto: 'Combinamos um horário, deixamos os ambientes prontos e registramos fachada, entorno, cômodos e diferenciais.',
  },
  {
    titulo: 'Divulgação do imóvel',
    texto: 'Com o material pronto, colocamos os anúncios no ar para quem procura um imóvel como o seu na região.',
  },
  {
    titulo: 'Visitas, propostas e venda',
    texto: 'Atendemos os interessados, acompanhamos as visitas e conduzimos a negociação. A decisão final é sempre sua.',
  },
];

export const ENTREGAS_PROPRIETARIO = [
  'Fotos profissionais do imóvel, prontas para os anúncios',
  'Vídeo editado, com legendas, e cortes para Reels e Stories',
  'Texto do anúncio com as informações que o comprador procura',
  'Campanha no Instagram e no Facebook direcionada à região do imóvel',
  'Atendimento aos interessados e agendamento das visitas',
  'Acompanhamento da negociação até a venda',
];

/** Guias do blog que ajudam quem vai vender (links internos por assunto). */
export const GUIAS_PROPRIETARIO = [
  {
    titulo: 'Como definir o preço do imóvel',
    texto: 'Comece por imóveis parecidos na mesma região e considere estado de conservação, vagas e andar. Preço muito acima do mercado afasta o comprador logo no anúncio.',
    href: '/blog/como-precificar-imovel-para-venda/',
    link: 'Ver como precificar um imóvel para venda',
  },
  {
    titulo: 'Como preparar a casa para as fotos',
    texto: 'Guarde objetos pessoais, abra cortinas, acenda as luzes e resolva os reparos pequenos. O comprador precisa enxergar o espaço, não a bagunça do dia a dia.',
    href: '/blog/como-fotografar-imovel-com-celular/',
    link: 'Ver como fotografar um imóvel',
  },
  {
    titulo: 'Onde o imóvel deve ser anunciado',
    texto: 'Portais, redes sociais e anúncios pagos alcançam pessoas em momentos diferentes da busca. O melhor caminho depende do tipo de imóvel e da região.',
    href: '/blog/como-anunciar-imoveis-na-internet/',
    link: 'Ver como anunciar imóveis na internet',
  },
];

export const FAQ_PROPRIETARIO = [
  {
    pergunta: 'O que preciso fazer para vender meu imóvel com a Fast Up?',
    resposta: 'Basta chamar no WhatsApp e contar onde fica o imóvel, o tipo e o valor que você espera. A partir daí combinamos as fotos e o vídeo, colocamos os anúncios no ar e atendemos os interessados.',
  },
  {
    pergunta: 'Quanto custa vender meu imóvel com a Fast Up?',
    resposta: 'As condições dependem do imóvel e do trabalho de divulgação. Tudo é explicado na conversa inicial e combinado por escrito antes de o anúncio ir ao ar, para você decidir com clareza.',
  },
  {
    pergunta: 'Em quanto tempo consigo vender meu imóvel?',
    resposta: 'Ninguém consegue prometer prazo: a venda depende do preço, da localização, do estado do imóvel e do momento do mercado. O que está ao nosso alcance é apresentar bem o imóvel, divulgar para quem tem perfil de comprador e responder rápido aos interessados.',
  },
  {
    pergunta: 'Quais documentos preciso para vender meu imóvel?',
    resposta: 'Em geral, são pedidos a matrícula atualizada do imóvel, os documentos pessoais dos proprietários, o carnê do IPTU e, em prédios e condomínios, a declaração de quitação do condomínio. A lista pode mudar em casos como financiamento, inventário ou divórcio, então confirme o seu caso antes de assinar qualquer contrato.',
  },
  {
    pergunta: 'Posso vender um imóvel que ainda está financiado?',
    resposta: 'Sim, na maioria dos casos. O saldo devedor costuma ser quitado na própria venda ou no financiamento do comprador, conforme as regras do banco. Peça ao banco o saldo atualizado e conte essa informação na primeira conversa.',
  },
  {
    pergunta: 'Vocês atendem imóveis fora de Belo Horizonte?',
    resposta: 'As fotos e gravações presenciais são em Belo Horizonte e na região metropolitana. Se o seu imóvel fica em outra cidade, chame no WhatsApp para ver como podemos ajudar.',
  },
];
