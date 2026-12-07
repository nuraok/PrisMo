// ============================================================
// noticias.js — dados das notícias (só dados, sem layout)
// ============================================================
// Cada notícia é um objeto. O secoes.js mostra as mais recentes primeiro (8 de cada vez,
// com o botão "Ver mais notícias").
//
// titulo, resumo -> textos do card (resumos escritos com palavras próprias, a partir da fonte)
// fonte          -> veículo da notícia
// data           -> "AAAA-MM-DD", "AAAA-MM" ou "AAAA" (quando o dia não foi confirmado); null não mostra data
// regiao         -> região da notícia ("Norte"... ou null para o Brasil todo)
// imagem         -> foto de capa: caminho local (assets/imgs/noticias/...) ou link; null = o card fica só com texto
// credito        -> crédito da foto, mostrado no card
// url            -> link da notícia original
//
// Para colocar uma foto: salve o arquivo em assets/imgs/noticias/ e use o caminho em "imagem" (e o crédito em "credito").
// As notícias foram pesquisadas em dezembro de 2026; confira os links antes de publicar.

const NOTICIAS = [
    {
        id: "maracatu-unesco",
        titulo: "Maracatu Nação é reconhecido pela Unesco como Patrimônio Imaterial da Humanidade",
        resumo: "A Unesco reconheceu o Maracatu Nação, de Pernambuco, em 2 de dezembro, em cerimônia realizada em Xiamen, na China.",
        fonte: "Correio Braziliense",
        data: "2026-12-02",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://www.correiobraziliense.com.br/brasil/2026/12/7547805-maracatu-nacao-vira-patrimonio-imaterial-da-humanidade-pela-unesco.html"
    },
    {
        id: "unesco-avalia-maracatu-yaokwa",
        titulo: "Unesco avalia o Maracatu Nação e o ritual indígena Yaokwa",
        resumo: "Uma reunião na China definiria o possível reconhecimento das duas manifestações como patrimônio cultural imaterial da humanidade.",
        fonte: "Correio da Manhã",
        data: "2026-11-26",
        regiao: null,
        imagem: null,
        credito: null,
        url: "https://www.correiodamanha.com.br/cultura/2026/11/338497-unesco-avalia-maracatu-e-ritual-indigena.html"
    },
    {
        id: "cocos-do-nordeste",
        titulo: "Iphan registra os Cocos do Nordeste como patrimônio cultural do Brasil",
        resumo: "Aprovado por unanimidade, o registro reconhece uma expressão de raízes afro-brasileiras e indígenas que une música, dança e poesia, como o coco de roda e o coco de embolada.",
        fonte: "Agência Gov (Iphan)",
        data: "2026-11-25",
        regiao: "Nordeste",
        imagem: "https://agenciagov.ebc.com.br/noticias/202611/iphan-reconhece-mais-dois-novos-bens-como-patrimonio-cultural-do-brasil-1/@@images/2387d630-39f6-4971-811f-89f22c64e132.jpeg",
        credito: "Foto: Mari Alves/Iphan (via Agência Gov)",
        url: "https://agenciagov.ebc.com.br/noticias/202611/iphan-reconhece-mais-dois-novos-bens-como-patrimonio-cultural-do-brasil-1"
    },
    {
        id: "cerro-de-porongos",
        titulo: "Cerro de Porongos, no RS, é tombado como sítio histórico do massacre dos Lanceiros Negros",
        resumo: "O local, em Pinheiro Machado, lembra o massacre de 14 de novembro de 1844, no fim da Guerra dos Farrapos, em que dezenas de soldados, a maioria escravizados, foram mortos.",
        fonte: "Agência Gov (Iphan)",
        data: "2026-11-25",
        regiao: "Sul",
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202611/iphan-reconhece-mais-dois-novos-bens-como-patrimonio-cultural-do-brasil-1"
    },
    {
        id: "acervo-nosso-sagrado",
        titulo: "Acervo Nosso Sagrado tem o tombamento rerratificado pelo Iphan",
        resumo: "O conjunto reúne 517 objetos de religiões de matriz africana confiscados em ações policiais contra terreiros no Rio de Janeiro, entre 1890 e 1946.",
        fonte: "Agência Gov (Iphan)",
        data: "2026-11-25",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202611/iphan-reconhece-mais-dois-novos-bens-como-patrimonio-cultural-do-brasil-1"
    },
    {
        id: "festa-do-bonfim",
        titulo: "Registro da Festa do Senhor do Bonfim é revalidado pelo Iphan",
        resumo: "A celebração de janeiro, em Salvador, reúne devoção católica e manifestações de matriz africana; o registro, de 2013, foi revalidado e pede um plano de salvaguarda.",
        fonte: "Agência Gov (Iphan)",
        data: "2026-11-25",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202611/iphan-reconhece-mais-dois-novos-bens-como-patrimonio-cultural-do-brasil-1"
    },
    {
        id: "aleijadinho-vaticano",
        titulo: "Museus do Papa inauguram exposição inédita de Aleijadinho",
        resumo: "A mostra, no Vaticano, é dedicada ao escultor e arquiteto do barroco mineiro, segundo a agência ANSA.",
        fonte: "ANSA Brasil",
        data: "2026-11-18",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://ansabrasil.com.br/brasil/noticias/cultura/2026/11/18/museus-do-papa-inauguram-exposicao-inedita-de-aleijadinho_ec679692-3ddf-42c4-98d1-ba1099fce072.html"
    },
    {
        id: "exposicao-joao-candido",
        titulo: "Exposição no Rio resgata a delicadeza e a humanidade de João Cândido",
        resumo: "A mostra revisita a trajetória de João Cândido, o líder da Revolta da Chibata, de 1910.",
        fonte: "Agência Brasil",
        data: "2026-11-15",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-11/exposicao-no-rio-resgata-delicadeza-e-humanidade-de-joao-candido"
    },
    {
        id: "mamafrica-mab",
        titulo: "No MAB, exposição ‘Mamáfrica’ reúne 68 artistas do Brasil e de Cuba",
        resumo: "A mostra fica em cartaz no Museu de Arte de Brasília de 17 de novembro até 22 de janeiro de 2027.",
        fonte: "Agência Brasília",
        data: "2026-11-14",
        regiao: "Centro-Oeste",
        imagem: null,
        credito: null,
        url: "https://www.agenciabrasilia.df.gov.br/w/no-mab-exposicao-mamafrica-reune-68-artistas-do-brasil-e-de-cuba"
    },
    {
        id: "cirio-2026",
        titulo: "Círio de Nazaré reúne cerca de 2,3 milhões de pessoas em Belém",
        resumo: "O 234º Círio, em 11 de outubro, percorreu 3,6 km até a Basílica Santuário, com o tema “Maria, Mãe Missionária que nos dá Jesus”; foram 14 procissões entre 7 e 26 de outubro.",
        fonte: "O Liberal",
        data: "2026-10-11",
        regiao: "Norte",
        imagem: null,
        credito: null,
        url: "https://www.oliberal.com/belem/cerca-de-2-3-milh-es-de-pessoas-acompanharam-o-cirio-neste-domingo-11-1.1181573"
    },
    {
        id: "iphan-90-anos",
        titulo: "Iphan se aproxima dos 90 anos com investimento do Novo PAC",
        resumo: "O instituto completa 90 anos em janeiro de 2027; até 2026, o Novo PAC destina R$ 771 milhões a 249 ações de preservação em todo o país.",
        fonte: "Brasil 61 (MinC)",
        data: "2026-10-14",
        regiao: null,
        imagem: null,
        credito: null,
        url: "https://brasil61.com/n/iphan-atua-na-protecao-e-na-promocao-do-patrimonio-cultural-brasileiro-ha-quase-noventa-anos-cult260404.amp"
    },
    {
        id: "biblioteca-nacional-diversidade",
        titulo: "Diversidade e direitos humanos estão entre os vencedores do Prêmio Literário Biblioteca Nacional",
        resumo: "A premiação de 2026 destacou obras ligadas à diversidade e aos direitos humanos.",
        fonte: "Agência Gov",
        data: "2026-10",
        regiao: null,
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202610/diversidade-direitos-humanos-destaque-premio-literario-biblioteca-nacional"
    },
    {
        id: "marilia-mendonca-mis",
        titulo: "Cantora Marília Mendonça ganha exposição sensorial no MIS",
        resumo: "A mostra, em São Paulo, homenageia a cantora nascida em Cristianópolis (GO), em 1995, e morta em 2021 em um acidente de avião.",
        fonte: "Agência Brasil",
        data: "2026-10",
        regiao: "Sudeste",
        imagem: "https://imagens.ebc.com.br/m-BluWw1SePei1IiQ3ybog9iz7k=/754x0/smart/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/10/08/_int8717.jpg?itok=ZFNQ8Qxp",
        credito: "Foto: Paulo Pinto/Agência Brasil",
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-10/cantora-marilia-mendonca-ganha-exposicao-sensorial-no-mis"
    },
    {
        id: "tom-ze-90-anos",
        titulo: "Exposição em São Paulo celebra os 90 anos de Tom Zé",
        resumo: "A mostra homenageia o compositor baiano, um dos nomes do Tropicalismo, que faz 90 anos em 2026.",
        fonte: "Agência Brasil",
        data: "2026-10",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-10/exposicao-em-sao-paulo-celebra-os-90-anos-de-tom-ze"
    },
    {
        id: "mostra-cinema-50-anos",
        titulo: "Mostra de Cinema de SP chega aos 50 anos com homenagem a James Gray",
        resumo: "A programação tem 380 filmes de 93 países, duas exposições, lançamentos de livros, shows e debates.",
        fonte: "Agência Brasil",
        data: "2026-10",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-10/mostra-de-cinema-de-sp-chega-aos-50-anos-com-homenagem-james-gray"
    },
    {
        id: "paraense-semifinalista",
        titulo: "Paraense é semifinalista do maior prêmio da literatura brasileira",
        resumo: "Segundo o jornal DOL, um autor do Pará está entre os semifinalistas do prêmio.",
        fonte: "DOL",
        data: "2026-09-29",
        regiao: "Norte",
        imagem: null,
        credito: null,
        url: "https://dol.com.br/entretenimento/cultura/964139/paraense-e-semifinalista-do-maior-premio-da-literatura-brasileira"
    },
    {
        id: "festival-radio-nacional",
        titulo: "Festival de Música Rádio Nacional apresenta novo cronograma",
        resumo: "O show da final do 17º festival foi remarcado para 12 de dezembro, na Caixa Cultural Brasília.",
        fonte: "Agência Brasil",
        data: "2026-09-14",
        regiao: "Centro-Oeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-09/festival-de-musica-radio-nacional-apresenta-novo-cronograma"
    },
    {
        id: "iphan-114-reuniao",
        titulo: "Iphan reconhece novos bens como Patrimônio Cultural do Brasil",
        resumo: "A 114ª reunião do Conselho Consultivo, em 22 e 23 de setembro, apreciou novos processos de proteção e salvaguarda do patrimônio.",
        fonte: "Brasil 61 (MinC)",
        data: "2026-09-22",
        regiao: null,
        imagem: null,
        credito: null,
        url: "https://brasil61.com/n/iphan-reconhece-novos-bens-como-patrimonio-cultural-do-brasil-cult260396.amp"
    },
    {
        id: "quilombo-rj-tombado",
        titulo: "Iphan tomba o primeiro quilombo do Rio de Janeiro e revalida registros",
        resumo: "O instituto aprovou o tombamento do primeiro quilombo do estado do Rio e a revalidação de registros de patrimônio.",
        fonte: "Agência Brasil",
        data: "2026-09",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/justica/noticia/2026-09/iphan-tomba-primeiro-quilombo-do-RJ-e-revalida-registros-de-patrimonio"
    },
    {
        id: "premio-sp-literatura",
        titulo: "Prêmio SP de Literatura abre inscrições para 2026",
        resumo: "Duas categorias serão premiadas, com R$ 200 mil para cada vencedor; podem concorrer romances publicados em 2025.",
        fonte: "Jornal Cruzeiro do Sul",
        data: "2026-09-03",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://www.jornalcruzeiro.com.br/cultura/noticias/2026/09/764904-premio-sp-de-literatura-abre-inscricoes-para-edicao-de-2026.html"
    },
    {
        id: "grande-otelo-2026",
        titulo: "Prêmio Grande Otelo 2026 destaca “Manas” e “O Agente Secreto”",
        resumo: "Na cerimônia no Theatro Municipal do Rio, “Manas” levou Melhor Roteiro Original e “Homem com H”, sobre Ney Matogrosso, foi o destaque, com seis troféus.",
        fonte: "Agência Brasil",
        data: "2026-08-05",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-08/premio-grande-otelo-2026-destaca-manas-e-o-agente-secreto"
    },
    {
        id: "flipelo-itamar",
        titulo: "Itamar Vieira Junior lança “Coração sem medo” na 10ª Flipelô",
        resumo: "O escritor apresentou o livro no Largo do Pelourinho, em Salvador, durante a 10ª Festa Literária Internacional do Pelourinho.",
        fonte: "Agência Brasil",
        data: "2026-08-07",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/foto/2026-08/10a-festa-literaria-internacional-do-pelourinho-1786162004-2"
    },
    {
        id: "teatros-da-amazonia",
        titulo: "Teatros da Amazônia são eleitos Patrimônio Mundial pela Unesco",
        resumo: "Com a inscrição, o Brasil passa a ter 26 bens na lista, 9 naturais e 16 culturais, segundo o Jornal de Brasília; entre os teatros está o Teatro Amazonas.",
        fonte: "Jornal de Brasília",
        data: "2026-07-27",
        regiao: "Norte",
        imagem: null,
        credito: null,
        url: "https://jornaldebrasilia.com.br/noticias/mundo/teatros-da-amazonia-sao-eleitos-novos-patrimonios-culturais-mundiais-da-unesco/"
    },
    {
        id: "sao-joao-campina-grande",
        titulo: "São João de Campina Grande reúne 3,4 milhões de pessoas e cresce 6,7%",
        resumo: "A 43ª edição durou 33 dias e terminou em 5 de julho, segundo a prefeitura e a organizadora do evento.",
        fonte: "Jornal da Paraíba",
        data: "2026-07-06",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://jornaldaparaiba.com.br/_/219358"
    },
    {
        id: "sao-joao-caruaru",
        titulo: "São João de Caruaru supera 4 milhões de pessoas e movimenta R$ 805 milhões",
        resumo: "A festa encerrou a edição de 2026 com recordes de público e de impacto econômico e 97% de aprovação.",
        fonte: "Billboard Brasil",
        data: "2026",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://billboard.com.br/sao-joao-de-caruaru-supera-4-milhoes-de-pessoas-e-movimenta-r-805-mi/"
    },
    {
        id: "parintins-2026",
        titulo: "Boi Caprichoso vence o Festival de Parintins por menos de um ponto",
        resumo: "O boi azul e branco somou 1.259,0 pontos contra 1.258,3 do Garantido e levou o 27º título, com o tema “Brinquedo que Canta Seu Chão”.",
        fonte: "Agência Brasil",
        data: "2026-06-29",
        regiao: "Norte",
        imagem: "https://imagens.ebc.com.br/gvgE4Yy6ABCjA4nm3yLCw-TA7xc=/1170x700/smart/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/06/29/festival-de-parintins-2026-boi-caprichoso-encerra-apresentacoes-destacando-cultura-memoria-e-tradicoes-da-regiao-norte-2_foto-mauro-neto-e-tiago-correa-secom.jpeg?itok=zpbdZGM3",
        credito: "Foto: Mauro Neto/Secom AM",
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-06/boi-caprichoso-vence-o-festival-de-parintins-por-menos-de-um-ponto"
    },
    {
        id: "isabelle-nogueira-despede",
        titulo: "Isabelle Nogueira se despede do posto de cunhã-poranga do Garantido",
        resumo: "A artista anunciou a saída do cargo durante o Festival de Parintins de 2026.",
        fonte: "Itatiaia",
        data: "2026-06-29",
        regiao: "Norte",
        imagem: null,
        credito: null,
        url: "https://www.itatiaia.com.br/entretenimento/boi-caprichoso-vence-festival-de-parintins-2026-amazonas/"
    },
    {
        id: "tv-brasil-festejos-juninos",
        titulo: "TV Brasil transmite os festejos juninos de Caruaru e Campina Grande",
        resumo: "A faixa Arraiá Brasil leva as celebrações de São João das duas cidades ao ar nos dias 5 e 6 de junho.",
        fonte: "Agência Brasil",
        data: "2026-06-05",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2026-06/festejos-juninos-de-caruaru-e-campina-grande-sao-atracao-da-tv-brasil"
    },
    {
        id: "forro-candidatura-unesco",
        titulo: "Brasil entrega à Unesco a candidatura do Forró Tradicional",
        resumo: "O dossiê foi apresentado em 31 de março; o forró já é Patrimônio Cultural Imaterial do Brasil desde 2021, com o registro das Matrizes Tradicionais do Forró.",
        fonte: "Agência Gov (Iphan)",
        data: "2026-03-31",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202603/brasil-entrega-candidatura-forro-patrimonio-imaterial-humanidade"
    },
    {
        id: "carnaval-rio-viradouro",
        titulo: "Viradouro é campeã do Carnaval do Rio com nota máxima",
        resumo: "A escola de Niterói fez 270 pontos e conquistou o 4º título com uma homenagem ao mestre de bateria Ciça.",
        fonte: "Band",
        data: "2026-02-18",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://www.band.com.br/entretenimento/carnaval/noticias/viradouro-e-campea-do-carnaval-do-rio-de-janeiro-de-2026-202602181721"
    },
    {
        id: "uniao-de-marica-serie-ouro",
        titulo: "União de Maricá é campeã da Série Ouro e sobe ao Grupo Especial",
        resumo: "Com o enredo “Berenguendéns e Balangandãs”, sobre a força das mulheres negras, a escola fez 269,4 pontos e desfila entre as grandes em 2027.",
        fonte: "Band",
        data: "2026-02-19",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://www.band.com.br/entretenimento/carnaval/noticias/uniao-de-marica-e-campea-da-serie-ouro-e-sobe-ao-grupo-especial-202602191826"
    },
    {
        id: "biblioteca-nacional-cronicas",
        titulo: "Prêmio Literário Biblioteca Nacional terá nova categoria dedicada às crônicas",
        resumo: "A partir de 2026, o prêmio passa a ter 13 categorias.",
        fonte: "Agência Gov",
        data: "2025-12",
        regiao: null,
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202512/premio-literario-biblioteca-nacional-tera-nova-categoria-dedicada-as-cronicas"
    },
    {
        id: "museu-do-pontal-2025",
        titulo: "Museu do Pontal traz exposições e celebra a ancestralidade negra no Rio",
        resumo: "Três exposições foram inauguradas nos dias 8 e 9 de novembro, durante um festival gratuito.",
        fonte: "Agência Brasil",
        data: "2025-11-01",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://agenciabrasil.ebc.com.br/cultura/noticia/2025-10/museu-do-pontal-traz-exposicoes-e-celebra-ancestralidade-negra"
    },
    {
        id: "maracatu-candidatura-2025",
        titulo: "Governo entrega à Unesco a candidatura do Maracatu Nação",
        resumo: "O dossiê foi oficializado em 2025, com expectativa de análise até o fim de 2026; o reconhecimento veio em dezembro.",
        fonte: "Agência Gov",
        data: "2025-04-01",
        regiao: "Nordeste",
        imagem: null,
        credito: null,
        url: "https://agenciagov.ebc.com.br/noticias/202504/maracatu-nacao-pode-se-tornar-patrimonio-cultural-da-humanidade"
    },
    {
        id: "queijo-minas-unesco",
        titulo: "Modo de fazer o Queijo Minas Artesanal é reconhecido pela Unesco",
        resumo: "O título de 2024 integra o ciclo de reconhecimentos internacionais da cultura brasileira, que seguiu com as candidaturas do Maracatu e do Forró.",
        fonte: "Movimento Econômico (Agência Gov)",
        data: "2024",
        regiao: "Sudeste",
        imagem: null,
        credito: null,
        url: "https://movimentoeconomico.com.br/?p=114628"
    },
    {
        id: "ceu-das-artes-pelotas",
        titulo: "MinC retoma o CEU das Artes Dunas, em Pelotas, com R$ 2,56 milhões",
        resumo: "O ministério também lançou novos CEUs das Artes em outras regiões do país, como em Campo Grande.",
        fonte: "Ministério da Cultura",
        data: null,
        regiao: "Sul",
        imagem: null,
        credito: null,
        url: "https://www.gov.br/cultura/pt-br/assuntos/noticias/em-pelotas-minc-retoma-ceu-das-artes-dunas-com-investimento-de-r-2-56-milhoes"
    }
];
