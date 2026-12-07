// ============================================================
// biblioteca.js — dados dos conteúdos (só dados, sem layout)
// ============================================================
// Cada conteúdo é um objeto:
//
// tipo        -> "foto" | "video" | "audio"
// regiao      -> "Norte" | "Nordeste" | "Centro-Oeste" | "Sudeste" | "Sul"
//                ou null para conteúdo do Brasil todo (aparece como "Brasil" e é achado
//                pela busca por "brasil" ou "nacional")
// estado      -> sigla do estado (AM, PE, RJ...), usada ao clicar no mapa; null se não for de um estado
// categorias  -> uma ou mais categorias, escritas como CAT.nome (veja a lista logo abaixo)
// midia.capa  -> imagem de prévia (sempre aparece no card). Se for null,
//                o card usa uma capa neutra provisória (COR_PROVISORIA, em mapa.js).
// midia.src   -> o conteúdo em si (arquivo ou link da foto/vídeo/áudio)
// midia.audio / midia.video -> faixas separadas, só se precisar
// proporcao   -> só vale enquanto não há capa real (dá altura variável no mosaico)
//
// As cores das regiões ficam em mapa.js (CORES_REGIAO), uma vez só para o site todo.

// Nomes das categorias: para renomear uma, troque só o texto aqui.
// A ordem daqui é a ordem do filtro da biblioteca.
const CAT = {
    indigenas: "Povos indígenas",
    afro: "Cultura afro-brasileira",
    musica: "Música",
    culinaria: "Culinária",
    tradicoes: "Tradições",
    artes: "Artes visuais",      // desenhos, HQs, literatura, arte de rua
    cinema: "Cinema",            // filmes, séries e animações
    moda: "Moda",
    natureza: "Fauna e flora",
    memes: "Memes",
    jogos: "Jogos",
    lingua: "Língua",
    pessoas: "Pessoas"
};

// A biblioteca começa VAZIA: os conteúdos virão da pesquisa da comunidade do projeto.
// Modelo de um item (copie, preencha e coloque dentro da lista, separando os itens por vírgula):
//
//     {
//         id: "carimbo-do-para",            // único, sem espaços (usado por salvos e listas)
//         titulo: "Carimbó",
//         tipo: "audio",                    // "foto" | "video" | "audio"
//         regiao: "Norte",                  // ou null para o Brasil todo
//         estado: "PA",                     // sigla; null se não for de um estado
//         categorias: [CAT.musica, CAT.tradicoes],
//         proporcao: "1/1",                 // só vale enquanto não há capa real
//         midia: { capa: "assets/imgs/biblioteca/carimbo.jpg", src: "assets/audio/carimbo.mp3", audio: null, video: null },
//         descricao: "Texto curto sobre o conteúdo, com crédito de quem produziu."
//     }
//
// Com a lista vazia o site continua funcionando: a biblioteca mostra um aviso, os recomendados
// não aparecem e o mapa abre só o cartão do estado.

const conteudos = [
    // ---------- MÚSICA (123) ----------
    {
        id: "chico-buarque",
        titulo: "Chico Buarque",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "./assets/imgs/biblioteca/chico-buarque.jpg", src: null, audio: null, video: "https://www.youtube.com/watch?v=RzlniinsBeY&list=RDRzlniinsBeY&start_radio=1" },
        descricao: "Compositor, cantor e escritor carioca. De “Construção” a “Cálice”, as letras dele viraram retrato do Brasil."
    },
    {
        id: "sepultura",
        titulo: "Sepultura",
        tipo: "video",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/sepultura.jpg", src: null, audio: null, video: null },
        descricao: "Banda de heavy metal de Belo Horizonte, formada em 1984. Em “Roots” (1996) misturou o metal com percussão e cantos indígenas e levou o som brasileiro para o mundo."
    },
    {
        id: "engenheiros-do-hawaii",
        titulo: "Engenheiros do Hawaii",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/engenheiros-do-hawaii.jpg", src: null, audio: null, video: null },
        descricao: "Banda gaúcha liderada por Humberto Gessinger, trilha do rock brasileiro dos anos 80 e 90, de “Infinita Highway” a “Terra de Gigantes”."
    },
    {
        id: "legiao-urbana",
        titulo: "Legião Urbana",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/legiao-urbana.jpg", src: null, audio: null, video: null },
        descricao: "A banda de Renato Russo nasceu na Brasília do rock dos anos 80 e deixou hinos como “Tempo Perdido” e “Pais e Filhos”."
    },
    {
        id: "elba-ramalho",
        titulo: "Elba Ramalho",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/elba-ramalho.jpg", src: null, audio: null, video: null },
        descricao: "Paraibana de Conceição, levou o forró, o frevo e a música nordestina para os palcos do país inteiro."
    },
    {
        id: "ze-ramalho",
        titulo: "Zé Ramalho",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ze-ramalho.jpg", src: null, audio: null, video: null },
        descricao: "Compositor paraibano de letras místicas e viola elétrica, autor de “Chão de Giz” e “Admirável Gado Novo”."
    },
    {
        id: "chitaozinho-xororo",
        titulo: "Chitãozinho & Xororó",
        tipo: "audio",
        regiao: "Sul",
        estado: "PR",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/chitaozinho-xororo.jpg", src: null, audio: null, video: null },
        descricao: "Dupla paranaense que ajudou a levar o sertanejo das rádios do interior para os grandes estádios, a partir dos anos 70."
    },
    {
        id: "milionario-jose-rico",
        titulo: "Milionário & José Rico",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/milionario-jose-rico.jpg", src: null, audio: null, video: null },
        descricao: "Dupla clássica do sertanejo romântico, com sucessos como “Estrada da Vida”, tema do filme de mesmo nome."
    },
    {
        id: "maria-bethania",
        titulo: "Maria Bethânia",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/maria-bethania.jpg", src: null, audio: null, video: null },
        descricao: "Cantora de Santo Amaro da Purificação, irmã de Caetano Veloso, conhecida pela voz dramática e pelo repertório de poesia."
    },
    {
        id: "anavitoria",
        titulo: "Anavitória",
        tipo: "audio",
        regiao: "Norte",
        estado: "TO",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/anavitoria.jpg", src: null, audio: null, video: null },
        descricao: "Dupla de folk-pop de Tocantins, formada por Ana Caetano e Vitória Falcão e conhecida por “Trevo (Tu)”."
    },
    {
        id: "lenine",
        titulo: "Lenine",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/lenine.jpg", src: null, audio: null, video: null },
        descricao: "Pernambucano do Recife que mistura MPB, rock e ritmos nordestinos em músicas como “Paciência” e “Jack Soul Brasileiro”."
    },
    {
        id: "jao",
        titulo: "Jão",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/jao.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor paulista de pop com letras confessionais, um dos nomes da nova geração do pop brasileiro."
    },
    {
        id: "raul-seixas",
        titulo: "Raul Seixas",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/raul-seixas.jpg", src: null, audio: null, video: null },
        descricao: "O “Maluco Beleza” baiano que misturou rock e baião e cantou a liberdade em “Metamorfose Ambulante”."
    },
    {
        id: "skank",
        titulo: "Skank",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/skank.jpg", src: null, audio: null, video: null },
        descricao: "Banda mineira que juntou pop, reggae e rock em hits como “Garota Nacional” e “Detalhes”."
    },
    {
        id: "racionais-mc-s",
        titulo: "Racionais MC's",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/racionais-mc-s.jpg", src: null, audio: null, video: null },
        descricao: "Grupo paulistano de Mano Brown. “Sobrevivendo no Inferno” (1997) é um dos discos mais importantes do rap brasileiro."
    },
    {
        id: "emicida",
        titulo: "Emicida",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/emicida.jpg", src: null, audio: null, video: null },
        descricao: "Rapper paulistano que transformou o rap em conversa sobre ancestralidade e orgulho, com o disco “AmarElo” (2019)."
    },
    {
        id: "sabotage",
        titulo: "Sabotage",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/sabotage.jpg", src: null, audio: null, video: null },
        descricao: "Rapper do Canão, na zona sul de São Paulo, autor de “Rap é Compromisso” (2000), morto em 2003."
    },
    {
        id: "trilha-sonora-do-gueto",
        titulo: "Trilha Sonora do Gueto",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/trilha-sonora-do-gueto.jpg", src: null, audio: null, video: null },
        descricao: "Grupo de rap brasileiro que levou a vivência da periferia para as batidas e as rimas."
    },
    {
        id: "dexter",
        titulo: "Dexter",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/dexter.jpg", src: null, audio: null, video: null },
        descricao: "Rapper paulistano ligado ao 509-E, conhecido por relatar a vida na periferia e dentro da prisão."
    },
    {
        id: "bk",
        titulo: "BK'",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/bk.jpg", src: null, audio: null, video: null },
        descricao: "Rapper carioca, do “Castelos & Ruínas” (2016), de rimas pessoais e atenção ao cotidiano do Rio."
    },
    {
        id: "l7nnon",
        titulo: "L7NNON",
        tipo: "audio",
        regiao: "Sudeste",
        estado: null,
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/l7nnon.jpg", src: null, audio: null, video: null },
        descricao: "Rapper e produtor da cena do rap brasileiro atual, de letras diretas e batidas de trap."
    },
    {
        id: "mc-hariel",
        titulo: "MC Hariel",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/mc-hariel.jpg", src: null, audio: null, video: null },
        descricao: "Um dos principais nomes do funk paulista atual, de batidas melódicas e letras de superação."
    },
    {
        id: "marcelo-d2",
        titulo: "Marcelo D2",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/marcelo-d2.jpg", src: null, audio: null, video: null },
        descricao: "Ex-Planet Hemp, mistura samba e hip hop no carioca “Eu Tiro É Onda”."
    },
    {
        id: "criolo",
        titulo: "Criolo",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/criolo.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e rapper de São Paulo. “Nó na Orelha” (2011) juntou rap, samba, soul e MPB."
    },
    {
        id: "veigh",
        titulo: "Veigh",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/veigh.jpg", src: null, audio: null, video: null },
        descricao: "Rapper e cantor de trap melódico, uma das vozes mais ouvidas da nova geração do rap."
    },
    {
        id: "baco-exu-do-blues",
        titulo: "Baco Exu do Blues",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/baco-exu-do-blues.jpg", src: null, audio: null, video: null },
        descricao: "Rapper de Salvador que mistura rap, samba e blues no álbum “Esú” (2017), sobre fé e identidade."
    },
    {
        id: "titas",
        titulo: "Titãs",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/titas.jpg", src: null, audio: null, video: null },
        descricao: "Banda paulistana que virou símbolo do rock brasileiro dos anos 80, com “Cabeça Dinossauro” (1986)."
    },
    {
        id: "nando-reis",
        titulo: "Nando Reis",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/nando-reis.jpg", src: null, audio: null, video: null },
        descricao: "Ex-Titãs, é autor de “All Star” e “Relicário”, de letras diretas sobre amor e cotidiano."
    },
    {
        id: "marisa-monte",
        titulo: "Marisa Monte",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/marisa-monte.jpg", src: null, audio: null, video: null },
        descricao: "Cantora carioca de MPB, parceira de Arnaldo Antunes e Carlinhos Brown nos Tribalistas."
    },
    {
        id: "marina-sena",
        titulo: "Marina Sena",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/marina-sena.jpg", src: null, audio: null, video: null },
        descricao: "Cantora de Taiobeiras (MG), da nova MPB-pop, com “De Primeira” (2021)."
    },
    {
        id: "djonga",
        titulo: "Djonga",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/djonga.jpg", src: null, audio: null, video: null },
        descricao: "Rapper de Belo Horizonte, dos discos “Heresia” e “O Menino que Queria Ser Deus”, sobre raça e desigualdade."
    },
    {
        id: "fbc",
        titulo: "FBC",
        tipo: "audio",
        regiao: "Sudeste",
        estado: null,
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/fbc.jpg", src: null, audio: null, video: null },
        descricao: "Rapper brasileiro de letras rápidas e muita presença nos palcos do hip hop nacional."
    },
    {
        id: "ira",
        titulo: "Ira!",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ira.jpg", src: null, audio: null, video: null },
        descricao: "Banda paulistana do rock dos anos 80, de Nasi e Edgard Scandurra, de “Flores em Você”."
    },
    {
        id: "charlie-brown-jr",
        titulo: "Charlie Brown Jr.",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/charlie-brown-jr.jpg", src: null, audio: null, video: null },
        descricao: "Banda de Santos de Chorão, que misturou rock, skate e hip hop e cantou a vida na Baixada Santista."
    },
    {
        id: "rpm",
        titulo: "RPM",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/rpm.jpg", src: null, audio: null, video: null },
        descricao: "Banda de pop-rock paulistana dos anos 80, sucesso com o álbum ao vivo “Rádio Pirata ao Vivo” (1986)."
    },
    {
        id: "o-rappa",
        titulo: "O Rappa",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/o-rappa.jpg", src: null, audio: null, video: null },
        descricao: "Banda carioca que mistura reggae, rock e rap em letras sobre desigualdade, como em “Lado B Lado A” (1999)."
    },
    {
        id: "raimundos",
        titulo: "Raimundos",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/raimundos.jpg", src: null, audio: null, video: null },
        descricao: "Banda de Brasília que fez o “forró-core”: forró misturado com punk e hardcore."
    },
    {
        id: "mamonas-assassinas",
        titulo: "Mamonas Assassinas",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/mamonas-assassinas.jpg", src: null, audio: null, video: null },
        descricao: "Grupo de Guarulhos, famoso pelo humor nos clipes e nas músicas de 1995 e 1996, até o acidente aéreo que encerrou a trajetória da banda."
    },
    {
        id: "cpm-22",
        titulo: "CPM 22",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/cpm-22.jpg", src: null, audio: null, video: null },
        descricao: "Banda paulista de punk rock melódico dos anos 2000, de “Regina Let's Go”."
    },
    {
        id: "ney-matogrosso",
        titulo: "Ney Matogrosso",
        tipo: "video",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ney-matogrosso.jpg", src: null, audio: null, video: null },
        descricao: "Cantor nascido em Bela Vista (MS), de voz aguda e palco ousado desde os Secos & Molhados."
    },
    {
        id: "pitty",
        titulo: "Pitty",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/pitty.jpg", src: null, audio: null, video: null },
        descricao: "Roqueira baiana que apareceu com “Admirável Chip Novo” (2003)."
    },
    {
        id: "gilberto-gil",
        titulo: "Gilberto Gil",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/gilberto-gil.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor baiano, um dos nomes da Tropicália. Já foi também ministro da Cultura."
    },
    {
        id: "tribalistas",
        titulo: "Tribalistas",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/tribalistas.jpg", src: null, audio: null, video: null },
        descricao: "Trio de Marisa Monte, Arnaldo Antunes e Carlinhos Brown, com hits como “Já Sei Namorar” (2002)."
    },
    {
        id: "rubel",
        titulo: "Rubel",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/rubel.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor carioca de pop e MPB, conhecido pelo som delicado e experimental."
    },
    {
        id: "djavan",
        titulo: "Djavan",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/djavan.jpg", src: null, audio: null, video: null },
        descricao: "Alagoano de Maceió que combina MPB, jazz e ritmos brasileiros em “Flor de Lis” e “Oceano”."
    },
    {
        id: "cassia-eller",
        titulo: "Cássia Eller",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/cassia-eller.jpg", src: null, audio: null, video: null },
        descricao: "Cantora de rock com voz grave e presença intensa, um dos maiores nomes do rock brasileiro dos anos 90."
    },
    {
        id: "adriana-calcanhotto",
        titulo: "Adriana Calcanhotto",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/adriana-calcanhotto.jpg", src: null, audio: null, video: null },
        descricao: "Gaúcha de Porto Alegre, de letras elegantes e experimentais, autora de “Mentiras”."
    },
    {
        id: "tom-jobim",
        titulo: "Tom Jobim",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/tom-jobim.jpg", src: null, audio: null, video: null },
        descricao: "Maestro e compositor, um dos criadores da bossa nova, de “Garota de Ipanema”."
    },
    {
        id: "belchior",
        titulo: "Belchior",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/belchior.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor cearense de Sobral, autor de “Apenas um Rapaz Latino-Americano” e “Como Nossos Pais”."
    },
    {
        id: "tim-maia",
        titulo: "Tim Maia",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/tim-maia.jpg", src: null, audio: null, video: null },
        descricao: "O “síndico” do soul brasileiro, de voz marcante e hits como “Azul da Cor do Mar”."
    },
    {
        id: "tiao-carreiro",
        titulo: "Tião Carreiro",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/tiao-carreiro.jpg", src: null, audio: null, video: null },
        descricao: "Mestre da viola caipira, criador do “pagode caipira” e parceiro de Pardinho em “Pagode em Brasília”."
    },
    {
        id: "tonico-tinoco",
        titulo: "Tonico & Tinoco",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/tonico-tinoco.jpg", src: null, audio: null, video: null },
        descricao: "Uma das duplas caipiras mais importantes do país, de moda de viola desde os anos 40."
    },
    {
        id: "liu-leu",
        titulo: "Liu & Léu",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/liu-leu.jpg", src: null, audio: null, video: null },
        descricao: "Dupla sertaneja tradicional, de sucessos da música caipira e do sertanejo de raiz."
    },
    {
        id: "chrystian-ralf",
        titulo: "Chrystian & Ralf",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/chrystian-ralf.jpg", src: null, audio: null, video: null },
        descricao: "Dupla de sertanejo romântico muito ouvida nos anos 80 e 90."
    },
    {
        id: "martinho-da-vila",
        titulo: "Martinho da Vila",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/martinho-da-vila.jpg", src: null, audio: null, video: null },
        descricao: "Sambista de Vila Isabel, compositor de partido-alto e escritor."
    },
    {
        id: "zeca-pagodinho",
        titulo: "Zeca Pagodinho",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/zeca-pagodinho.jpg", src: null, audio: null, video: null },
        descricao: "Voz do samba de raiz carioca, de “Deixa a Vida Me Levar” e “Verdade”."
    },
    {
        id: "ferrugem",
        titulo: "Ferrugem",
        tipo: "audio",
        regiao: null,
        estado: null,
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ferrugem.jpg", src: null, audio: null, video: null },
        descricao: "Cantor de pagode romântico e um dos nomes do pagode atual."
    },
    {
        id: "raca-negra",
        titulo: "Raça Negra",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/raca-negra.jpg", src: null, audio: null, video: null },
        descricao: "Grupo de pagode romântico de Luiz Carlos, de “Cheia de Manias” e “É Tarde Demais”."
    },
    {
        id: "exaltasamba",
        titulo: "Exaltasamba",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/exaltasamba.jpg", src: null, audio: null, video: null },
        descricao: "Grupo paulistano de pagode e samba romântico, forte nos anos 90."
    },
    {
        id: "diogo-nogueira",
        titulo: "Diogo Nogueira",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/diogo-nogueira.jpg", src: null, audio: null, video: null },
        descricao: "Sambista carioca, filho de João Nogueira, que mantém viva a tradição do samba."
    },
    {
        id: "belo",
        titulo: "Belo",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/belo.jpg", src: null, audio: null, video: null },
        descricao: "Cantor carioca que se tornou um dos maiores nomes do pagode nos anos 2000, ex-Soweto."
    },
    {
        id: "alexandre-pires",
        titulo: "Alexandre Pires",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/alexandre-pires.jpg", src: null, audio: null, video: null },
        descricao: "Cantor mineiro que passou do pagode ao pop latino."
    },
    {
        id: "capital-inicial",
        titulo: "Capital Inicial",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/capital-inicial.jpg", src: null, audio: null, video: null },
        descricao: "Banda de Brasília nascida com o rock dos anos 80, famosa por “Fátima” e “Primeiros Erros”."
    },
    {
        id: "sorriso-maroto",
        titulo: "Sorriso Maroto",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/sorriso-maroto.jpg", src: null, audio: null, video: null },
        descricao: "Grupo carioca de pagode romântico, ativo desde os anos 90."
    },
    {
        id: "mc-ig",
        titulo: "MC IG",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/mc-ig.jpg", src: null, audio: null, video: null },
        descricao: "Funkeiro carioca, um dos nomes mais ouvidos do funk de hoje."
    },
    {
        id: "mc-livinho",
        titulo: "MC Livinho",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/mc-livinho.jpg", src: null, audio: null, video: null },
        descricao: "Cantor de funk paulista, dos hits de pista nas plataformas de música."
    },
    {
        id: "claudinho-buchecha",
        titulo: "Claudinho & Buchecha",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/claudinho-buchecha.jpg", src: null, audio: null, video: null },
        descricao: "Dupla de funk melody carioca dos anos 90, de “Fico Assim sem Você”."
    },
    {
        id: "milton-nascimento",
        titulo: "Milton Nascimento",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/milton-nascimento.jpg", src: null, audio: null, video: null },
        descricao: "Voz mineira conhecida em todo o mundo, do “Clube da Esquina” e de “Travessia”."
    },
    {
        id: "lo-borges",
        titulo: "Lô Borges",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/lo-borges.jpg", src: null, audio: null, video: null },
        descricao: "Compositor mineiro do Clube da Esquina, de “Trem Azul” e “Para Lennon e McCartney”."
    },
    {
        id: "jorge-ben-jor",
        titulo: "Jorge Ben Jor",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/jorge-ben-jor.jpg", src: null, audio: null, video: null },
        descricao: "Mistura samba, funk, rock e soul em músicas como “Mas Que Nada” e “País Tropical”."
    },
    {
        id: "toquinho",
        titulo: "Toquinho",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/toquinho.jpg", src: null, audio: null, video: null },
        descricao: "Violonista e compositor paulista, parceiro de Vinicius de Moraes por mais de dez anos."
    },
    {
        id: "vinicius-de-moraes",
        titulo: "Vinícius de Moraes",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/vinicius-de-moraes.jpg", src: null, audio: null, video: null },
        descricao: "O “Poetinha”: poeta, diplomata e letrista da bossa nova, que escreveu “Garota de Ipanema” e “Chega de Saudade”."
    },
    {
        id: "luiz-gonzaga",
        titulo: "Luiz Gonzaga",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/luiz-gonzaga.jpg", src: null, audio: null, video: null },
        descricao: "O Rei do Baião, de Exu, no sertão pernambucano. De “Asa Branca” a “Baião”, levou a música nordestina ao país inteiro."
    },
    {
        id: "quinteto-violado",
        titulo: "Quinteto Violado",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/quinteto-violado.jpg", src: null, audio: null, video: null },
        descricao: "Grupo pernambucano que juntou instrumentos regionais e música erudita, com forte marca de pesquisa musical."
    },
    {
        id: "elis-regina",
        titulo: "Elis Regina",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/elis-regina.jpg", src: null, audio: null, video: null },
        descricao: "Considerada uma das maiores cantoras do Brasil, imortalizou “Como Nossos Pais”."
    },
    {
        id: "alcione",
        titulo: "Alcione",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/alcione.jpg", src: null, audio: null, video: null },
        descricao: "A “Marrom” é maranhense e cantora de samba, muito conhecida pela voz potente."
    },
    {
        id: "gonzaguinha",
        titulo: "Gonzaguinha",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/gonzaguinha.jpg", src: null, audio: null, video: null },
        descricao: "Filho de Luiz Gonzaga, autor de “O Que É, O Que É?” e “Sangrando”."
    },
    {
        id: "rita-lee",
        titulo: "Rita Lee",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/rita-lee.jpg", src: null, audio: null, video: null },
        descricao: "A Rainha do Rock brasileiro, ex-Mutantes, símbolo de irreverência."
    },
    {
        id: "gal-costa",
        titulo: "Gal Costa",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/gal-costa.jpg", src: null, audio: null, video: null },
        descricao: "Cantora baiana da Tropicália, voz inconfundível em “Baby” e “Meu Nome É Gal”."
    },
    {
        id: "os-paralamas-do-sucesso",
        titulo: "Os Paralamas do Sucesso",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/os-paralamas-do-sucesso.jpg", src: null, audio: null, video: null },
        descricao: "Trio carioca de rock, reggae e ska, famoso por “Alagados” e “Meu Erro”."
    },
    {
        id: "dona-onete",
        titulo: "Dona Onete",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica, CAT.tradicoes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/dona-onete.jpg", src: null, audio: null, video: null },
        descricao: "Cantora paraense de Igarapé-Miri, ícone do carimbó chamegado, que só gravou o primeiro disco depois dos 70 anos."
    },
    {
        id: "pinduca",
        titulo: "Pinduca",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pinduca.jpg", src: null, audio: null, video: null },
        descricao: "Considerado o Rei do Carimbó, nascido no Pará, ajudou a popularizar o ritmo paraense a partir dos anos 70."
    },
    {
        id: "gaby-amarantos",
        titulo: "Gaby Amarantos",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/gaby-amarantos.jpg", src: null, audio: null, video: null },
        descricao: "A “Beyoncé do Pará” reinventou o tecnobrega paraense em um pop amazônico."
    },
    {
        id: "banda-calypso",
        titulo: "Banda Calypso",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/banda-calypso.jpg", src: null, audio: null, video: null },
        descricao: "Banda de Belém que levou o calypso e o tecnobrega para os maiores shows do país."
    },
    {
        id: "fafa-de-belem",
        titulo: "Fafá de Belém",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/fafa-de-belem.jpg", src: null, audio: null, video: null },
        descricao: "Cantora paraense de voz potente, ligada ao Círio de Nazaré e à história das Diretas Já."
    },
    {
        id: "mestre-vieira",
        titulo: "Mestre Vieira",
        tipo: "audio",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/mestre-vieira.jpg", src: null, audio: null, video: null },
        descricao: "Criador da guitarrada, estilo da guitarra amazônica de Cametá, no Pará, que mistura carimbó, lambada e cumbia."
    },
    {
        id: "zeca-baleiro",
        titulo: "Zeca Baleiro",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/zeca-baleiro.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor de São Luís que mistura MPB, rock, maracatu e bumba meu boi."
    },
    {
        id: "tribo-de-jah",
        titulo: "Tribo de Jah",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/tribo-de-jah.jpg", src: null, audio: null, video: null },
        descricao: "Banda maranhense de reggae, referência da cena de São Luís, a “Jamaica Brasileira”."
    },
    {
        id: "dominguinhos",
        titulo: "Dominguinhos",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/dominguinhos.jpg", src: null, audio: null, video: null },
        descricao: "Sanfoneiro pernambucano descoberto por Luiz Gonzaga e dono de uma obra que une forró, MPB e choro."
    },
    {
        id: "alceu-valenca",
        titulo: "Alceu Valença",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/alceu-valenca.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor pernambucano, do “Anunciação” e “La Belle de Jour”, que mistura frevo, maracatu e rock."
    },
    {
        id: "chico-science-nacao-zumbi",
        titulo: "Chico Science & Nação Zumbi",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.musica, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/chico-science-nacao-zumbi.jpg", src: null, audio: null, video: null },
        descricao: "Líder do manguebeat, Chico Science misturou maracatu, rock e hip hop em Recife nos anos 90."
    },
    {
        id: "jackson-do-pandeiro",
        titulo: "Jackson do Pandeiro",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/jackson-do-pandeiro.jpg", src: null, audio: null, video: null },
        descricao: "Paraibano de ritmo, o “Rei do Ritmo” misturou forró, coco e samba."
    },
    {
        id: "caetano-veloso",
        titulo: "Caetano Veloso",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/caetano-veloso.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor baiano, um dos fundadores da Tropicália, de “Alegria, Alegria” e “Sampa”."
    },
    {
        id: "ivete-sangalo",
        titulo: "Ivete Sangalo",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ivete-sangalo.jpg", src: null, audio: null, video: null },
        descricao: "Cantora baiana do axé, famosa pelos shows no carnaval de Salvador."
    },
    {
        id: "olodum",
        titulo: "Olodum",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/olodum.jpg", src: null, audio: null, video: null },
        descricao: "Bloco afro de Salvador, criador do samba-reggae e conhecido pelos tambores do Pelourinho."
    },
    {
        id: "ile-aiye",
        titulo: "Ilê Aiyê",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/ile-aiye.jpg", src: null, audio: null, video: null },
        descricao: "O bloco afro mais antigo do carnaval de Salvador, fundado em 1974 no bairro da Liberdade."
    },
    {
        id: "dorival-caymmi",
        titulo: "Dorival Caymmi",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/dorival-caymmi.jpg", src: null, audio: null, video: null },
        descricao: "Compositor baiano das canções do mar e da Bahia, de “O Que É Que a Baiana Tem?”."
    },
    {
        id: "fagner",
        titulo: "Fagner",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/fagner.jpg", src: null, audio: null, video: null },
        descricao: "Cantor cearense de Orós, do “Borbulhas de Amor” e parceiro de Belchior."
    },
    {
        id: "mastruz-com-leite",
        titulo: "Mastruz com Leite",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/mastruz-com-leite.jpg", src: null, audio: null, video: null },
        descricao: "Banda cearense que popularizou o forró eletrônico a partir dos anos 90."
    },
    {
        id: "wesley-safadao",
        titulo: "Wesley Safadão",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/wesley-safadao.jpg", src: null, audio: null, video: null },
        descricao: "Cantor cearense de forró e piseiro, um dos nomes mais ouvidos do Nordeste."
    },
    {
        id: "clara-nunes",
        titulo: "Clara Nunes",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/clara-nunes.jpg", src: null, audio: null, video: null },
        descricao: "Cantora mineira de Caetanópolis que assumiu o samba e as religiões de matriz africana."
    },
    {
        id: "cartola",
        titulo: "Cartola",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/cartola.jpg", src: null, audio: null, video: null },
        descricao: "Fundador da Estação Primeira de Mangueira, um dos maiores sambistas de todos os tempos."
    },
    {
        id: "paulinho-da-viola",
        titulo: "Paulinho da Viola",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/paulinho-da-viola.jpg", src: null, audio: null, video: null },
        descricao: "Sambista e portelense, autor de “Foi um Rio que Passou em Minha Vida”."
    },
    {
        id: "cazuza",
        titulo: "Cazuza",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/cazuza.jpg", src: null, audio: null, video: null },
        descricao: "Poeta do rock brasileiro, voz do Barão Vermelho e de uma carreira curta, mas muito influente."
    },
    {
        id: "lulu-santos",
        titulo: "Lulu Santos",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/lulu-santos.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e guitarrista do rock-pop dos anos 80, autor de “Como uma Onda”."
    },
    {
        id: "roberto-carlos",
        titulo: "Roberto Carlos",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "ES",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/roberto-carlos.jpg", src: null, audio: null, video: null },
        descricao: "O Rei, nascido em Cachoeiro de Itapemirim (ES), é um dos artistas mais populares da música romântica no Brasil."
    },
    {
        id: "adoniran-barbosa",
        titulo: "Adoniran Barbosa",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/adoniran-barbosa.jpg", src: null, audio: null, video: null },
        descricao: "Sambista paulistano que cantou a São Paulo dos imigrantes, de “Trem das Onze”."
    },
    {
        id: "os-mutantes",
        titulo: "Os Mutantes",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/os-mutantes.jpg", src: null, audio: null, video: null },
        descricao: "Banda paulistana da Tropicália, com Rita Lee e os irmãos Sérgio e Arnaldo Baptista."
    },
    {
        id: "pato-fu",
        titulo: "Pato Fu",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/pato-fu.jpg", src: null, audio: null, video: null },
        descricao: "Banda mineira de pop alternativo, conhecida por “Sobre o Tempo” e por discos de covers inventivos."
    },
    {
        id: "teixeirinha",
        titulo: "Teixeirinha",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/teixeirinha.jpg", src: null, audio: null, video: null },
        descricao: "O “Rei do Disco” gaúcho, cantor e compositor do folclore gaúcho que fez cinema."
    },
    {
        id: "nenhum-de-nos",
        titulo: "Nenhum de Nós",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/nenhum-de-nos.jpg", src: null, audio: null, video: null },
        descricao: "Banda gaúcha de Thedy Corrêa, do rock gaúcho dos anos 80, de “Camila, Camila”."
    },
    {
        id: "vitor-ramil",
        titulo: "Vitor Ramil",
        tipo: "audio",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/vitor-ramil.jpg", src: null, audio: null, video: null },
        descricao: "Cantor e compositor gaúcho de Pelotas, criador da “estética do frio”, que valoriza o sul do país."
    },
    {
        id: "almir-sater",
        titulo: "Almir Sater",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/almir-sater.jpg", src: null, audio: null, video: null },
        descricao: "Violeiro e cantor sul-mato-grossense, voz do Pantanal e da viola caipira."
    },
    {
        id: "marilia-mendonca",
        titulo: "Marília Mendonça",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/marilia-mendonca.jpg", src: null, audio: null, video: null },
        descricao: "A “Rainha da Sofrência”, de Cristianópolis (GO), reinventou o sertanejo com letras de mulheres."
    },
    {
        id: "leandro-leonardo",
        titulo: "Leandro & Leonardo",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/leandro-leonardo.jpg", src: null, audio: null, video: null },
        descricao: "Dupla goiana que fez sucesso nos anos 90 com o sertanejo romântico."
    },
    {
        id: "zeze-di-camargo-luciano",
        titulo: "Zezé Di Camargo & Luciano",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/zeze-di-camargo-luciano.jpg", src: null, audio: null, video: null },
        descricao: "Dupla de irmãos de Goiás, de “É o Amor”, um dos maiores sucessos do sertanejo."
    },
    {
        id: "vanessa-da-mata",
        titulo: "Vanessa da Mata",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/vanessa-da-mata.jpg", src: null, audio: null, video: null },
        descricao: "Cantora e compositora mato-grossense de Alto Garças, de “Ai, Ai, Ai” e “Boa Sorte”."
    },
    {
        id: "natiruts",
        titulo: "Natiruts",
        tipo: "audio",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/natiruts.jpg", src: null, audio: null, video: null },
        descricao: "Banda de reggae de Brasília, de “Quero Ser Feliz Também”."
    },
    {
        id: "inezita-barroso",
        titulo: "Inezita Barroso",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/inezita-barroso.jpg", src: null, audio: null, video: null },
        descricao: "Cantora e pesquisadora da música caipira, apresentou por décadas o “Viola, Minha Viola”."
    },
    {
        id: "joao-gilberto",
        titulo: "João Gilberto",
        tipo: "audio",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/joao-gilberto.jpg", src: null, audio: null, video: null },
        descricao: "Baiano de Juazeiro, o “pai da bossa nova”, mudou a batida do violão."
    },
    {
        id: "rincon-sapiencia",
        titulo: "Rincon Sapiência",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/rincon-sapiencia.jpg", src: null, audio: null, video: null },
        descricao: "Rapper paulistano que une rap, afrofuturismo e música eletrônica."
    },
    {
        id: "cidade-negra",
        titulo: "Cidade Negra",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/cidade-negra.jpg", src: null, audio: null, video: null },
        descricao: "Banda carioca de reggae que ganhou o Brasil nos anos 90, com Toni Garrido."
    },
    {
        id: "planet-hemp",
        titulo: "Planet Hemp",
        tipo: "audio",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/planet-hemp.jpg", src: null, audio: null, video: null },
        descricao: "Grupo carioca de hip hop e rock formado por Marcelo D2 e BNegão, conhecido pelo discurso político."
    },

    // ---------- CULINÁRIA (143) ----------
    {
        id: "tacaca",
        titulo: "Tacacá",
        tipo: "video",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.indigenas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/tacaca.jpg", src: null, audio: null, video: null },
        descricao: "Caldo quente de tucupi com goma de tapioca, jambu e camarão seco, servido em cuia nas ruas de Belém ao fim da tarde."
    },
    {
        id: "pato-no-tucupi",
        titulo: "Pato no tucupi",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.tradicoes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/pato-no-tucupi.jpg", src: null, audio: null, video: null },
        descricao: "Prato símbolo do Círio de Nazaré: pato cozido no tucupi (caldo amarelo da mandioca) com folhas de jambu, que dão a leve dormência na boca."
    },
    {
        id: "manicoba",
        titulo: "Maniçoba",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/manicoba.jpg", src: null, audio: null, video: null },
        descricao: "Chamada de “feijoada paraense”, é feita com a folha da mandioca (maniva) moída e cozida por mais de sete dias, com carnes de porco e defumados."
    },
    {
        id: "acai-com-peixe-e-farinha",
        titulo: "Açaí com peixe e farinha",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/acai-com-peixe-e-farinha.jpg", src: null, audio: null, video: null },
        descricao: "No Pará, o açaí grosso é comido salgado, com peixe frito e farinha de mandioca, bem diferente da versão doce que o resto do país conhece."
    },
    {
        id: "tucupi",
        titulo: "Tucupi",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/tucupi.jpg", src: null, audio: null, video: null },
        descricao: "Caldo amarelo extraído da mandioca-brava e fervido para eliminar o veneno natural, base do pato no tucupi e do tacacá."
    },
    {
        id: "jambu",
        titulo: "Jambu",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.natureza, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/jambu.jpg", src: null, audio: null, video: null },
        descricao: "Erva amazônica que faz a língua formigar e dormir um pouco, usada no tacacá, no pato no tucupi e até em cachaças e sorvetes."
    },
    {
        id: "cupuacu",
        titulo: "Cupuaçu",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/cupuacu.jpg", src: null, audio: null, video: null },
        descricao: "Fruta amazônica de cheiro marcante, usada em sucos, doces, sorvetes, bombons e no cupulate, o “chocolate” de cupuaçu."
    },
    {
        id: "castanha-do-brasil",
        titulo: "Castanha-do-brasil",
        tipo: "foto",
        regiao: "Norte",
        estado: "AC",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/castanha-do-brasil.jpg", src: null, audio: null, video: null },
        descricao: "Semente da castanheira, que cresce na Amazônia e é coletada por comunidades extrativistas no Acre, Pará e Amapá."
    },
    {
        id: "pirarucu-de-casaca",
        titulo: "Pirarucu de casaca",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pirarucu-de-casaca.jpg", src: null, audio: null, video: null },
        descricao: "Pirarucu desfiado com banana-da-terra, ovos, farofa e batata, prato típico de Manaus muito comum nos dias de festa."
    },
    {
        id: "tambaqui-na-brasa",
        titulo: "Tambaqui na brasa",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/tambaqui-na-brasa.jpg", src: null, audio: null, video: null },
        descricao: "Costela do peixe amazônico grelhada na brasa, uma das iguarias mais famosas das feiras e restaurantes de Manaus e Porto Velho."
    },
    {
        id: "x-caboquinho",
        titulo: "X-caboquinho",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/x-caboquinho.jpg", src: null, audio: null, video: null },
        descricao: "Sanduíche de Manaus com pão francês, tucumã, queijo coalho e banana frita, símbolo da culinária popular amazonense."
    },
    {
        id: "jaraqui-frito",
        titulo: "Jaraqui frito",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/jaraqui-frito.jpg", src: null, audio: null, video: null },
        descricao: "Peixe típico do rio Negro e do Amazonas, comum no almoço amazonense, frito inteiro e acompanhado de farinha."
    },
    {
        id: "caldo-de-piranha",
        titulo: "Caldo de piranha",
        tipo: "foto",
        regiao: "Norte",
        estado: "RO",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/caldo-de-piranha.jpg", src: null, audio: null, video: null },
        descricao: "Caldo energético de peixe amazônico, comum em Rondônia e em outros estados da Amazônia, conhecido pela fama de “afrodisíaco”."
    },
    {
        id: "damorida",
        titulo: "Damorida",
        tipo: "foto",
        regiao: "Norte",
        estado: "RR",
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/damorida.jpg", src: null, audio: null, video: null },
        descricao: "Ensopado de peixe ou carne com bastante pimenta, tradição dos povos indígenas de Roraima, servido com beiju."
    },
    {
        id: "caxiri",
        titulo: "Caxiri",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria, CAT.indigenas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/caxiri.jpg", src: null, audio: null, video: null },
        descricao: "Bebida fermentada à base de mandioca ou milho feita por muitos povos indígenas da Amazônia em festas e rituais."
    },
    {
        id: "beiju",
        titulo: "Beiju",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/beiju.jpg", src: null, audio: null, video: null },
        descricao: "Panqueca de massa de mandioca, feita pelos povos indígenas desde antes da chegada dos portugueses e comida em todo o Brasil."
    },
    {
        id: "chambari",
        titulo: "Chambari",
        tipo: "foto",
        regiao: "Norte",
        estado: "TO",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/chambari.jpg", src: null, audio: null, video: null },
        descricao: "Ensopado de pé ou músculo de boi, de origem do Tocantins, cozido por horas com legumes e muito alho."
    },
    {
        id: "peixe-assado-na-folha-de-bananeira",
        titulo: "Peixe assado na folha de bananeira",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/peixe-assado-na-folha-de-bananeira.jpg", src: null, audio: null, video: null },
        descricao: "Forma amazônica de assar peixe embrulhado em folha, que mantém a carne úmida e perfumada, comum às margens do Amazonas."
    },
    {
        id: "doce-de-buriti",
        titulo: "Doce de buriti",
        tipo: "foto",
        regiao: "Norte",
        estado: "TO",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/doce-de-buriti.jpg", src: null, audio: null, video: null },
        descricao: "Doce feito da polpa do buriti, palmeira dos buritizais, muito comum no Tocantins, Maranhão e Centro-Oeste."
    },
    {
        id: "guarana-de-maues",
        titulo: "Guaraná de Maués",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria, CAT.indigenas, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/guarana-de-maues.jpg", src: null, audio: null, video: null },
        descricao: "Fruto amazônico cultivado pelo povo Sateré-Mawé, de Maués, que o usa há séculos antes de virar refrigerante."
    },
    {
        id: "acaraje",
        titulo: "Acarajé",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/acaraje.jpg", src: null, audio: null, video: null },
        descricao: "Bolinho de feijão-fradinho frito no azeite de dendê, recheado com vatapá, caruru e camarão, vendido pelas baianas de acarajé, Patrimônio Imaterial do Brasil."
    },
    {
        id: "vatapa",
        titulo: "Vatapá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/vatapa.jpg", src: null, audio: null, video: null },
        descricao: "Creme de pão, leite de coco, amendoim, castanha, dendê e camarão, que acompanha acarajé e prato do candomblé."
    },
    {
        id: "caruru",
        titulo: "Caruru",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/caruru.jpg", src: null, audio: null, video: null },
        descricao: "Quiabo cozido com camarão seco, castanha e dendê. Servido em festas de Cosme e Damião, quando se oferece às crianças."
    },
    {
        id: "abara",
        titulo: "Abará",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/abara.jpg", src: null, audio: null, video: null },
        descricao: "Massa de feijão-fradinho temperada e cozida embrulhada em folha de bananeira, parente do acarajé."
    },
    {
        id: "moqueca-baiana",
        titulo: "Moqueca baiana",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/moqueca-baiana.jpg", src: null, audio: null, video: null },
        descricao: "Peixe ou frutos do mar cozidos no leite de coco e no azeite de dendê, em panela de barro."
    },
    {
        id: "bobo-de-camarao",
        titulo: "Bobó de camarão",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.culinaria, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/bobo-de-camarao.jpg", src: null, audio: null, video: null },
        descricao: "Creme de aipim com camarão, leite de coco e dendê, de herança africana, servido com arroz branco."
    },
    {
        id: "baiao-de-dois",
        titulo: "Baião de dois",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/baiao-de-dois.jpg", src: null, audio: null, video: null },
        descricao: "Arroz com feijão-de-corda cozidos juntos, com queijo coalho e carne seca, prato do dia a dia do sertão."
    },
    {
        id: "carne-de-sol-com-macaxeira",
        titulo: "Carne de sol com macaxeira",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/carne-de-sol-com-macaxeira.jpg", src: null, audio: null, video: null },
        descricao: "Carne salgada e seca ao sol, acompanhada de macaxeira, manteiga de garrafa e farofa, base da comida nordestina."
    },
    {
        id: "buchada-de-bode",
        titulo: "Buchada de bode",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/buchada-de-bode.jpg", src: null, audio: null, video: null },
        descricao: "Prato de sertão feito com as vísceras do bode, temperadas e cozidas dentro do próprio estômago do animal."
    },
    {
        id: "sarapatel",
        titulo: "Sarapatel",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sarapatel.jpg", src: null, audio: null, video: null },
        descricao: "Ensopado de miúdos de porco e sangue, cozido com bastante tempero e servido com farinha."
    },
    {
        id: "cuscuz-nordestino",
        titulo: "Cuscuz nordestino",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/cuscuz-nordestino.jpg", src: null, audio: null, video: null },
        descricao: "Massa de milho em flocos cozida no vapor, comida no café da manhã nordestino com manteiga, ovo, carne de sol ou leite de coco."
    },
    {
        id: "tapioca",
        titulo: "Tapioca",
        tipo: "video",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/tapioca.jpg", src: null, audio: null, video: null },
        descricao: "Massa de goma de mandioca hidratada e feita na chapa, que vira panqueca. Recheia-se com queijo coalho, coco ou carne de sol."
    },
    {
        id: "queijo-coalho-na-brasa",
        titulo: "Queijo coalho na brasa",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/queijo-coalho-na-brasa.jpg", src: null, audio: null, video: null },
        descricao: "Queijo coalho assado no espeto e vendido nas praias do Nordeste, com orégano ou melaço de cana."
    },
    {
        id: "galinha-de-cabidela",
        titulo: "Galinha de cabidela",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/galinha-de-cabidela.jpg", src: null, audio: null, video: null },
        descricao: "Frango cozido com o próprio sangue temperado com vinagre, servido com arroz."
    },
    {
        id: "bolo-de-rolo",
        titulo: "Bolo de rolo",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/bolo-de-rolo.jpg", src: null, audio: null, video: null },
        descricao: "Bolo enrolado em camadas finas de massa e goiabada, tradicional de Pernambuco."
    },
    {
        id: "cartola-sobremesa",
        titulo: "Cartola (sobremesa)",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/cartola-sobremesa.jpg", src: null, audio: null, video: null },
        descricao: "Sobremesa pernambucana de banana frita com queijo coalho, canela e açúcar."
    },
    {
        id: "bolo-souza-leao",
        titulo: "Bolo Souza Leão",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bolo-souza-leao.jpg", src: null, audio: null, video: null },
        descricao: "Doce pernambucano de massa de mandioca, leite de coco e castanha, de origem em engenhos de açúcar."
    },
    {
        id: "mungunza",
        titulo: "Mungunzá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/mungunza.jpg", src: null, audio: null, video: null },
        descricao: "Doce de milho branco cozido no leite de coco, com canela, comum nas festas juninas."
    },
    {
        id: "pamonha",
        titulo: "Pamonha",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/pamonha.jpg", src: null, audio: null, video: null },
        descricao: "Massa de milho verde cozida na própria palha, doce ou salgada, tradicional nas festas juninas."
    },
    {
        id: "rapadura",
        titulo: "Rapadura",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/rapadura.jpg", src: null, audio: null, video: null },
        descricao: "Açúcar de cana, sem refinar, em tijolos duros. Muito comum no sertão, é lanche e doce acompanhando queijo ou farinha."
    },
    {
        id: "caranguejo-uca",
        titulo: "Caranguejo-uçá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "SE",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/caranguejo-uca.jpg", src: null, audio: null, video: null },
        descricao: "Caranguejo catado nos manguezais e cozido com temperos, estrela dos bares de beira de rio no Nordeste."
    },
    {
        id: "sururu-de-capote",
        titulo: "Sururu de capote",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sururu-de-capote.jpg", src: null, audio: null, video: null },
        descricao: "Ensopado de sururu, molusco da lagoa Mundaú, com leite de coco, tipo de Maceió."
    },
    {
        id: "peixada-cearense",
        titulo: "Peixada cearense",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/peixada-cearense.jpg", src: null, audio: null, video: null },
        descricao: "Cozido de peixe com legumes e pirão, de bares de praia de Fortaleza."
    },
    {
        id: "cajuina",
        titulo: "Cajuína",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PI",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cajuina.jpg", src: null, audio: null, video: null },
        descricao: "Bebida doce e dourada feita do suco clarificado do caju, típica do Piauí e do Nordeste."
    },
    {
        id: "arroz-de-cuxa",
        titulo: "Arroz de cuxá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.culinaria, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/arroz-de-cuxa.jpg", src: null, audio: null, video: null },
        descricao: "Arroz com cuxá, molho de vinagreira (azeda), gergelim, camarão seco e farinha, prato típico do Maranhão."
    },
    {
        id: "torta-de-camarao",
        titulo: "Torta de camarão",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/torta-de-camarao.jpg", src: null, audio: null, video: null },
        descricao: "Torta salgada de camarão, tradicional da culinária de São Luís."
    },
    {
        id: "maria-isabel",
        titulo: "Maria Isabel",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PI",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/maria-isabel.jpg", src: null, audio: null, video: null },
        descricao: "Arroz cozido com carne de sol ou charque, prato do dia a dia do sertão do Piauí."
    },
    {
        id: "queijo-de-manteiga",
        titulo: "Queijo de manteiga",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "RN",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/queijo-de-manteiga.jpg", src: null, audio: null, video: null },
        descricao: "Queijo de textura cremosa e sabor suave, tradicional do Rio Grande do Norte, comido assado ou com café."
    },
    {
        id: "pe-de-moleque",
        titulo: "Pé de moleque",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pe-de-moleque.jpg", src: null, audio: null, video: null },
        descricao: "Doce de amendoim com rapadura ou açúcar mascavo, tradicional de festa junina."
    },
    {
        id: "canjica",
        titulo: "Canjica",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/canjica.jpg", src: null, audio: null, video: null },
        descricao: "Doce de milho-branco com leite de coco e leite, tradicional das festas de São João."
    },
    {
        id: "pirao-de-peixe",
        titulo: "Pirão de peixe",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "SE",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pirao-de-peixe.jpg", src: null, audio: null, video: null },
        descricao: "Papa grossa de farinha de mandioca com caldo de peixe, que acompanha moqueca e peixadas."
    },
    {
        id: "feira-de-caruaru",
        titulo: "Feira de Caruaru",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/feira-de-caruaru.jpg", src: null, audio: null, video: null },
        descricao: "Uma das maiores feiras livres do Nordeste, em Caruaru: comida, cordel, artesanato em barro e o forró correndo solto."
    },
    {
        id: "pequi",
        titulo: "Pequi",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/pequi.jpg", src: null, audio: null, video: null },
        descricao: "Fruta do cerrado de cheiro forte, usada em arroz, frango e licor em Goiás, Minas e Tocantins."
    },
    {
        id: "arroz-com-pequi",
        titulo: "Arroz com pequi",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/arroz-com-pequi.jpg", src: null, audio: null, video: null },
        descricao: "Prato tradicional de Goiás e do cerrado: arroz cozido com o pequi, que dá aroma e sabor fortes."
    },
    {
        id: "galinhada",
        titulo: "Galinhada",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/galinhada.jpg", src: null, audio: null, video: null },
        descricao: "Frango cozido com arroz amarelado pelo açafrão, prato clássico da cozinha goiana."
    },
    {
        id: "empadao-goiano",
        titulo: "Empadão goiano",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/empadao-goiano.jpg", src: null, audio: null, video: null },
        descricao: "Torta de massa podre com recheio de frango, linguiça, queijo e guariroba, típica de Goiás."
    },
    {
        id: "guariroba",
        titulo: "Guariroba",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/guariroba.jpg", src: null, audio: null, video: null },
        descricao: "Palmito amargo do cerrado, muito usado em Goiás e Mato Grosso do Sul para recheios e refogados."
    },
    {
        id: "mojica-de-pintado",
        titulo: "Mojica de pintado",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/mojica-de-pintado.jpg", src: null, audio: null, video: null },
        descricao: "Pedaços de pintado, peixe do Pantanal, cozidos com mandioca e temperos."
    },
    {
        id: "furrundu",
        titulo: "Furrundu",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/furrundu.jpg", src: null, audio: null, video: null },
        descricao: "Doce de mamão verde ralado, com rapadura e especiarias, tradicional de Cuiabá e da Baixada Cuiabana."
    },
    {
        id: "bolo-de-arroz",
        titulo: "Bolo de arroz",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bolo-de-arroz.jpg", src: null, audio: null, video: null },
        descricao: "Bolo de arroz cuiabano, tradicional do café da tarde mato-grossense."
    },
    {
        id: "pacu-assado",
        titulo: "Pacu assado",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pacu-assado.jpg", src: null, audio: null, video: null },
        descricao: "Peixe do Pantanal, grelhado inteiro ou em ventrecha, uma das comidas mais típicas do Mato Grosso do Sul."
    },
    {
        id: "soba",
        titulo: "Sobá",
        tipo: "video",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/soba.jpg", src: null, audio: null, video: null },
        descricao: "Macarrão em caldo, com fatias de porco, omelete e cebolinha, herança dos imigrantes de Okinawa, símbolo de Campo Grande."
    },
    {
        id: "chipa",
        titulo: "Chipa",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/chipa.jpg", src: null, audio: null, video: null },
        descricao: "Pãozinho de queijo e polvilho, de origem paraguaia, comum nas barraquinhas do Mato Grosso do Sul."
    },
    {
        id: "sopa-paraguaia",
        titulo: "Sopa paraguaia",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sopa-paraguaia.jpg", src: null, audio: null, video: null },
        descricao: "Prato de fubá, ovos, cebola e queijo que é, na verdade, um bolo salgado de herança paraguaia."
    },
    {
        id: "terere",
        titulo: "Tereré",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.culinaria, CAT.tradicoes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/terere.jpg", src: null, audio: null, video: null },
        descricao: "Infusão fria de erva-mate com água gelada, bebida em roda no Mato Grosso do Sul e Paraguai."
    },
    {
        id: "pao-de-queijo",
        titulo: "Pão de queijo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pao-de-queijo.jpg", src: null, audio: null, video: null },
        descricao: "Bolinho de polvilho e queijo minas, símbolo mineiro que virou café da manhã de todo o Brasil."
    },
    {
        id: "tutu-de-feijao",
        titulo: "Tutu de feijão",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/tutu-de-feijao.jpg", src: null, audio: null, video: null },
        descricao: "Feijão amassado e engrossado com farinha de mandioca, servido com lombo, couve e arroz."
    },
    {
        id: "feijao-tropeiro",
        titulo: "Feijão tropeiro",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/feijao-tropeiro.jpg", src: null, audio: null, video: null },
        descricao: "Prato dos tropeiros: feijão, farinha, bacon, ovos e couve, que atravessa estradas e fogões do Sudeste."
    },
    {
        id: "frango-com-quiabo",
        titulo: "Frango com quiabo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/frango-com-quiabo.jpg", src: null, audio: null, video: null },
        descricao: "Prato típico de Minas, bem comum nos almoços de domingo e nos restaurantes de beira de estrada."
    },
    {
        id: "queijo-do-serro",
        titulo: "Queijo do Serro",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/queijo-do-serro.jpg", src: null, audio: null, video: null },
        descricao: "Queijo minas artesanal de leite cru, de maturação lenta, Patrimônio Imaterial pelo IPHAN."
    },
    {
        id: "doce-de-leite",
        titulo: "Doce de leite",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/doce-de-leite.jpg", src: null, audio: null, video: null },
        descricao: "Doce cremoso de leite e açúcar, tradicional das fazendas mineiras, vendido em potes e barras."
    },
    {
        id: "goiabada-cascao",
        titulo: "Goiabada cascão",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/goiabada-cascao.jpg", src: null, audio: null, video: null },
        descricao: "Doce de goiaba com pedaços da fruta, comido com queijo minas fresco no “Romeu e Julieta”."
    },
    {
        id: "broa-de-milho",
        titulo: "Broa de milho",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/broa-de-milho.jpg", src: null, audio: null, video: null },
        descricao: "Pão de fubá, doce e denso, feita de fubá e açúcar, parceira do café coado mineiro."
    },
    {
        id: "cachaca-artesanal",
        titulo: "Cachaça artesanal",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cachaca-artesanal.jpg", src: null, audio: null, video: null },
        descricao: "Destilado de cana, produzido em alambiques de Minas Gerais, como na região de Salinas."
    },
    {
        id: "feijoada",
        titulo: "Feijoada",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/feijoada.jpg", src: null, audio: null, video: null },
        descricao: "Feijão preto cozido com carnes de porco, servido com arroz, couve, farofa e laranja, prato de sábado em todo o Brasil."
    },
    {
        id: "bolinho-de-bacalhau",
        titulo: "Bolinho de bacalhau",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bolinho-de-bacalhau.jpg", src: null, audio: null, video: null },
        descricao: "Petisco dos botequins cariocas, de herança portuguesa, de bacalhau desfiado com batata."
    },
    {
        id: "biscoito-globo",
        titulo: "Biscoito Globo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/biscoito-globo.jpg", src: null, audio: null, video: null },
        descricao: "Biscoito de polvilho vendido pelos ambulantes nas praias do Rio de Janeiro, em sua versão doce ou salgada."
    },
    {
        id: "moqueca-capixaba",
        titulo: "Moqueca capixaba",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "ES",
        categorias: [CAT.culinaria, CAT.indigenas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/moqueca-capixaba.jpg", src: null, audio: null, video: null },
        descricao: "Peixe cozido em panela de barro com urucum, tomate, cebola e coentro, sem leite de coco nem dendê."
    },
    {
        id: "torta-capixaba",
        titulo: "Torta capixaba",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "ES",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/torta-capixaba.jpg", src: null, audio: null, video: null },
        descricao: "Prato de Semana Santa do Espírito Santo, de frutos do mar, palmito e ovos, assada em panela de barro."
    },
    {
        id: "casquinha-de-siri",
        titulo: "Casquinha de siri",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "ES",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/casquinha-de-siri.jpg", src: null, audio: null, video: null },
        descricao: "Siri catado temperado e servido na própria casca, clássico dos bares do litoral capixaba e do Brasil."
    },
    {
        id: "pastel-de-feira",
        titulo: "Pastel de feira",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pastel-de-feira.jpg", src: null, audio: null, video: null },
        descricao: "Frito na hora, de massa fina e recheios variados, o pastel é um clássico das feiras livres de São Paulo."
    },
    {
        id: "sanduiche-de-mortadela",
        titulo: "Sanduíche de mortadela",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sanduiche-de-mortadela.jpg", src: null, audio: null, video: null },
        descricao: "Lanche do Mercadão Municipal de São Paulo, com pão francês recheado de mortadela em fatias grossas."
    },
    {
        id: "virado-a-paulista",
        titulo: "Virado à paulista",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/virado-a-paulista.jpg", src: null, audio: null, video: null },
        descricao: "Prato tradicional de São Paulo, com feijão virado, bisteca, couve, linguiça, ovo e banana frita."
    },
    {
        id: "cuscuz-paulista",
        titulo: "Cuscuz paulista",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/cuscuz-paulista.jpg", src: null, audio: null, video: null },
        descricao: "Cuscuz de farinha de milho com legumes, ovo e sardinha, cozido no vapor e moldado em forma."
    },
    {
        id: "pizza-paulistana",
        titulo: "Pizza paulistana",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pizza-paulistana.jpg", src: null, audio: null, video: null },
        descricao: "São Paulo é uma das cidades com maior número de pizzarias do mundo, resultado da imigração italiana."
    },
    {
        id: "bauru",
        titulo: "Bauru",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bauru.jpg", src: null, audio: null, video: null },
        descricao: "Sanduíche de rosbife, queijo derretido, tomate e pepino, criado na cidade de Bauru."
    },
    {
        id: "yakisoba-brasileiro",
        titulo: "Yakisoba brasileiro",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/yakisoba-brasileiro.jpg", src: null, audio: null, video: null },
        descricao: "Macarrão frito com legumes e carne, adaptado pelos imigrantes japoneses e tradição nas feiras paulistanas."
    },
    {
        id: "esfiha",
        titulo: "Esfiha",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/esfiha.jpg", src: null, audio: null, video: null },
        descricao: "Massa assada recheada, de origem árabe, popular nas padarias e lanchonetes de São Paulo."
    },
    {
        id: "coxinha",
        titulo: "Coxinha",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/coxinha.jpg", src: null, audio: null, video: null },
        descricao: "Salgado de massa de trigo e frango desfiado, em formato de gota, frito, o petisco mais pedido nas festas e padarias do país."
    },
    {
        id: "brigadeiro",
        titulo: "Brigadeiro",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/brigadeiro.jpg", src: null, audio: null, video: null },
        descricao: "Docinho de leite condensado, chocolate e granulado, imprescindível em festas de aniversário."
    },
    {
        id: "churrasco-gaucho",
        titulo: "Churrasco gaúcho",
        tipo: "video",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/churrasco-gaucho.jpg", src: null, audio: null, video: null },
        descricao: "Carne assada em espetos longos ao calor da brasa, com sal grosso, tradição do Rio Grande do Sul e dos peões."
    },
    {
        id: "chimarrao",
        titulo: "Chimarrão",
        tipo: "video",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/chimarrao.jpg", src: null, audio: null, video: null },
        descricao: "Infusão quente de erva-mate em cuia, bebida passando a roda de mão em mão pelos gaúchos."
    },
    {
        id: "arroz-carreteiro",
        titulo: "Arroz carreteiro",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/arroz-carreteiro.jpg", src: null, audio: null, video: null },
        descricao: "Arroz cozido com charque ou carne seca, prato dos carreteiros que atravessavam o Sul."
    },
    {
        id: "galeto-al-primo-canto",
        titulo: "Galeto al primo canto",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/galeto-al-primo-canto.jpg", src: null, audio: null, video: null },
        descricao: "Galeto assado servido com polenta, massa e salada, no estilo dos restaurantes da serra gaúcha, de origem italiana."
    },
    {
        id: "polenta-frita",
        titulo: "Polenta frita",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/polenta-frita.jpg", src: null, audio: null, video: null },
        descricao: "Fatias de farinha de milho cozida e depois fritas, herança dos imigrantes italianos da Serra Gaúcha."
    },
    {
        id: "sagu-com-creme",
        titulo: "Sagu com creme",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sagu-com-creme.jpg", src: null, audio: null, video: null },
        descricao: "Sobremesa gaúcha de pérolas de sagu cozidas no vinho tinto, servida com creme de baunilha."
    },
    {
        id: "doces-de-pelotas",
        titulo: "Doces de Pelotas",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/doces-de-pelotas.jpg", src: null, audio: null, video: null },
        descricao: "Doces de ovos de tradição portuguesa, de Pelotas, considerados Patrimônio Imaterial do Brasil."
    },
    {
        id: "cuca",
        titulo: "Cuca",
        tipo: "foto",
        regiao: "Sul",
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cuca.jpg", src: null, audio: null, video: null },
        descricao: "Bolo de massa com farofa doce por cima e frutas, de origem alemã, muito comum no Sul."
    },
    {
        id: "cafe-colonial",
        titulo: "Café colonial",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cafe-colonial.jpg", src: null, audio: null, video: null },
        descricao: "Mesa farta de pães, bolos, geleias e frios, tradição dos descendentes de alemães e italianos no Sul."
    },
    {
        id: "barreado",
        titulo: "Barreado",
        tipo: "foto",
        regiao: "Sul",
        estado: "PR",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/barreado.jpg", src: null, audio: null, video: null },
        descricao: "Carne cozida por horas em panela de barro selada com massa, prato típico do litoral do Paraná."
    },
    {
        id: "pinhao",
        titulo: "Pinhão",
        tipo: "foto",
        regiao: "Sul",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/pinhao.jpg", src: null, audio: null, video: null },
        descricao: "Semente da araucária, cozida na chapa ou na água, e ligada ao inverno e às festas da Serra do Sul."
    },
    {
        id: "tainha-na-brasa",
        titulo: "Tainha na brasa",
        tipo: "foto",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/tainha-na-brasa.jpg", src: null, audio: null, video: null },
        descricao: "Peixe assado em brasa, atração da pesca da tainha no litoral de Santa Catarina."
    },
    {
        id: "ostras-de-florianopolis",
        titulo: "Ostras de Florianópolis",
        tipo: "foto",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/ostras-de-florianopolis.jpg", src: null, audio: null, video: null },
        descricao: "A cidade é o maior produtor de ostras do Brasil, cultivadas na baía sul da ilha de Santa Catarina."
    },
    {
        id: "camarao-na-moranga",
        titulo: "Camarão na moranga",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/camarao-na-moranga.jpg", src: null, audio: null, video: null },
        descricao: "Camarão com creme e catupiry servido dentro de uma abóbora moranga assada."
    },
    {
        id: "marreco-recheado",
        titulo: "Marreco recheado",
        tipo: "foto",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/marreco-recheado.jpg", src: null, audio: null, video: null },
        descricao: "Prato típico de Blumenau, de origem alemã, de marreco assado com maçã e repolho roxo."
    },
    {
        id: "vale-dos-vinhedos",
        titulo: "Vinho dos Vales da Serra Gaúcha",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/vale-dos-vinhedos.jpg", src: null, audio: null, video: null },
        descricao: "O Vale dos Vinhedos, na Serra Gaúcha, é uma das principais regiões vinícolas do Brasil, de origem italiana."
    },
    {
        id: "arroz-com-feijao",
        titulo: "Arroz com feijão",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/arroz-com-feijao.jpg", src: null, audio: null, video: null },
        descricao: "A dupla do dia a dia brasileiro, presente em quase todas as mesas do país."
    },
    {
        id: "farofa",
        titulo: "Farofa",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/farofa.jpg", src: null, audio: null, video: null },
        descricao: "Farinha de mandioca ou milho torrada na manteiga, com bacon, ovos ou linguiça, acompanha churrasco e feijoada."
    },
    {
        id: "pao-frances",
        titulo: "Pão francês",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pao-frances.jpg", src: null, audio: null, video: null },
        descricao: "Pãozinho de casca crocante e miolo macio, que não é francês: é o pão do café da manhã brasileiro."
    },
    {
        id: "churrasco-de-fim-de-semana",
        titulo: "Churrasco de fim de semana",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/churrasco-de-fim-de-semana.jpg", src: null, audio: null, video: null },
        descricao: "Reunião de família ou amigos ao redor da churrasqueira, com carne, linguiça, pão de alho e vinagrete."
    },
    {
        id: "caipirinha",
        titulo: "Caipirinha",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/caipirinha.jpg", src: null, audio: null, video: null },
        descricao: "Coquetel de cachaça, limão, açúcar e gelo, a bebida mais conhecida do Brasil."
    },
    {
        id: "quindim",
        titulo: "Quindim",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/quindim.jpg", src: null, audio: null, video: null },
        descricao: "Doce amarelo brilhante de gemas, açúcar e coco, de herança portuguesa."
    },
    {
        id: "pudim-de-leite",
        titulo: "Pudim de leite",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/pudim-de-leite.jpg", src: null, audio: null, video: null },
        descricao: "Sobremesa de leite condensado, leite e ovos com calda de caramelo."
    },
    {
        id: "beijinho",
        titulo: "Beijinho",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/beijinho.jpg", src: null, audio: null, video: null },
        descricao: "Docinho de festa feito de coco e leite condensado, enrolado em açúcar cristal."
    },
    {
        id: "pacoca",
        titulo: "Paçoca",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pacoca.jpg", src: null, audio: null, video: null },
        descricao: "Doce de amendoim moído com açúcar, vendido em tabletes e comum nas festas juninas."
    },
    {
        id: "bolo-de-fuba",
        titulo: "Bolo de fubá",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bolo-de-fuba.jpg", src: null, audio: null, video: null },
        descricao: "Bolo simples e fofo de fubá, que leva leite e erva-doce, muito comum nas casas do interior."
    },
    {
        id: "bolo-de-cenoura-com-chocolate",
        titulo: "Bolo de cenoura com chocolate",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/bolo-de-cenoura-com-chocolate.jpg", src: null, audio: null, video: null },
        descricao: "Bolo de cenoura batido no liquidificador com calda de chocolate, favorito dos aniversários brasileiros."
    },
    {
        id: "acai-na-tigela",
        titulo: "Açaí na tigela",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/acai-na-tigela.jpg", src: null, audio: null, video: null },
        descricao: "Polpa de açaí congelada, batida e servida com granola, banana e mel, versão popularizada nas praias do Sudeste."
    },
    {
        id: "cafe-coado",
        titulo: "Café coado",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cafe-coado.jpg", src: null, audio: null, video: null },
        descricao: "Café passado em coador de pano ou papel, o café da manhã e da tarde na maioria das casas do Brasil."
    },
    {
        id: "mandioca-frita",
        titulo: "Mandioca frita",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/mandioca-frita.jpg", src: null, audio: null, video: null },
        descricao: "Mandioca cozida e frita em palitos, aperitivo comum em bares de todo o Brasil."
    },
    {
        id: "kibe",
        titulo: "Kibe",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/kibe.jpg", src: null, audio: null, video: null },
        descricao: "Bolinho de carne com trigo, de origem árabe, que virou salgado brasileiro, nas padarias e festas."
    },
    {
        id: "romeu-e-julieta",
        titulo: "Romeu e Julieta",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/romeu-e-julieta.jpg", src: null, audio: null, video: null },
        descricao: "Sobremesa que une queijo fresco e goiabada, combinação clássica de Minas e do Nordeste."
    },
    {
        id: "cocada",
        titulo: "Cocada",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/cocada.jpg", src: null, audio: null, video: null },
        descricao: "Doce de coco ralado com açúcar, vendido em tabuleiros de baianas e em feiras do litoral nordestino."
    },
    {
        id: "bolo-de-macaxeira",
        titulo: "Bolo de macaxeira",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.culinaria, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/bolo-de-macaxeira.jpg", src: null, audio: null, video: null },
        descricao: "Bolo úmido feito com mandioca ralada, coco e leite, comum no café da manhã do Norte e do Nordeste."
    },
    {
        id: "doce-de-caju",
        titulo: "Doce de caju",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/doce-de-caju.jpg", src: null, audio: null, video: null },
        descricao: "Doce em calda feito com o caju inteiro, típico do Nordeste, onde a fruta é muito abundante."
    },
    {
        id: "mocoto",
        titulo: "Mocotó",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/mocoto.jpg", src: null, audio: null, video: null },
        descricao: "Caldo grosso feito com o pé do boi, feijão e temperos, muito popular no Nordeste e em Minas."
    },
    {
        id: "escondidinho",
        titulo: "Escondidinho",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/escondidinho.jpg", src: null, audio: null, video: null },
        descricao: "Purê de macaxeira ou batata que “esconde” carne de sol desfiada, coberto de queijo e gratinado."
    },
    {
        id: "caldo-de-cana",
        titulo: "Caldo de cana",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/caldo-de-cana.jpg", src: null, audio: null, video: null },
        descricao: "Garapa gelada, de cana moída na hora, vendida nas feiras e em barracas de rua, com limão ou abacaxi."
    },
    {
        id: "torresmo",
        titulo: "Torresmo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/torresmo.jpg", src: null, audio: null, video: null },
        descricao: "Pele de porco frita até ficar crocante, petisco dos botecos e acompanhante do feijão tropeiro."
    },
    {
        id: "picanha",
        titulo: "Picanha",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/picanha.jpg", src: null, audio: null, video: null },
        descricao: "Corte bovino de capa de gordura, o preferido dos churrascos brasileiros, assado em espeto ou grelha."
    },
    {
        id: "rabada",
        titulo: "Rabada",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/rabada.jpg", src: null, audio: null, video: null },
        descricao: "Cozido de rabo de boi, lento, com tomate e agrião, muito tradicional nos botecos do Rio e em São Paulo."
    },
    {
        id: "bacuri",
        titulo: "Bacuri",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/bacuri.jpg", src: null, audio: null, video: null },
        descricao: "Fruta amazônica de casca grossa e polpa branca perfumada, usada em doces, sorvetes e sucos no Pará e no Maranhão."
    },
    {
        id: "pupunha",
        titulo: "Pupunha",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria, CAT.natureza, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/pupunha.jpg", src: null, audio: null, video: null },
        descricao: "Fruto da palmeira pupunheira, cozido em água e sal, muito comum no café da manhã da Amazônia."
    },
    {
        id: "tucuma",
        titulo: "Tucumã",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.culinaria, CAT.natureza, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/tucuma.jpg", src: null, audio: null, video: null },
        descricao: "Fruto de palmeira amazônica, comido cru ou em sanduíches, como o X-caboquinho."
    },
    {
        id: "umbu",
        titulo: "Umbu",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/umbu.jpg", src: null, audio: null, video: null },
        descricao: "Fruta da caatinga, azedinha, que vira doce, suco e a umbuzada, uma mistura de umbu com leite e açúcar."
    },
    {
        id: "jabuticaba",
        titulo: "Jabuticaba",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/jabuticaba.jpg", src: null, audio: null, video: null },
        descricao: "Fruta de casca roxa, que nasce direto no tronco da jabuticabeira e é típica de pomares do Sudeste."
    },
    {
        id: "mangaba",
        titulo: "Mangaba",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/mangaba.jpg", src: null, audio: null, video: null },
        descricao: "Fruta do Nordeste e dos tabuleiros costeiros, de polvilho rosado, doce e levemente ácida."
    },
    {
        id: "cagaita",
        titulo: "Cagaita",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/cagaita.jpg", src: null, audio: null, video: null },
        descricao: "Fruta amarela do Cerrado, de sabor azedinho, comida in natura, em sucos e sorvetes em Goiás e no Mato Grosso."
    },
    {
        id: "caja",
        titulo: "Cajá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/caja.jpg", src: null, audio: null, video: null },
        descricao: "Fruto de aroma marcante, azedinho, que vira suco, polpa e sorvete no Nordeste."
    },
    {
        id: "pitanga",
        titulo: "Pitanga",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/pitanga.jpg", src: null, audio: null, video: null },
        descricao: "Fruta vermelha de cheiro doce e azedinho, comum em quintais de todo o Brasil."
    },
    {
        id: "cambuci",
        titulo: "Cambuci",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.culinaria, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/cambuci.jpg", src: null, audio: null, video: null },
        descricao: "Fruta verde de formato de prato, da Mata Atlântica paulista, que virou nome de um bairro de São Paulo."
    },
    {
        id: "quibebe",
        titulo: "Quibebe",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/quibebe.jpg", src: null, audio: null, video: null },
        descricao: "Purê de abóbora refogado, feito em vários cantos do Brasil, comido com carne seca ou arroz."
    },
    {
        id: "rabanada",
        titulo: "Rabanada",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.culinaria, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/rabanada.jpg", src: null, audio: null, video: null },
        descricao: "Fatias de pão molhadas em leite, passadas no ovo, fritas e cobertas de açúcar com canela, típicas do Natal."
    },

    // ---------- TRADIÇÕES (32) ----------
    {
        id: "cirio-de-nazare",
        titulo: "Círio de Nazaré",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cirio-de-nazare.jpg", src: null, audio: null, video: null },
        descricao: "Procissão católica que reúne mais de um milhão de pessoas em Belém, todo mês de outubro, e é Patrimônio Imaterial do Brasil."
    },
    {
        id: "festival-de-parintins",
        titulo: "Festival de Parintins",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.tradicoes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/festival-de-parintins.jpg", src: null, audio: null, video: null },
        descricao: "Disputa de duas agremiações de boi-bumbá, Garantido (vermelho) e Caprichoso (azul), na ilha de Tupinambarana, no fim de junho."
    },
    {
        id: "carimbo",
        titulo: "Carimbó",
        tipo: "video",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.tradicoes, CAT.musica, CAT.afro, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/carimbo.jpg", src: null, audio: null, video: null },
        descricao: "Dança e música paraense de tambores, com raízes indígenas e africanas, que já foi reconhecida como Patrimônio Imaterial."
    },
    {
        id: "marabaixo",
        titulo: "Marabaixo",
        tipo: "video",
        regiao: "Norte",
        estado: "AP",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/marabaixo.jpg", src: null, audio: null, video: null },
        descricao: "Dança e música dos descendentes de africanos no Amapá, com tambores e ladainhas que acompanham as festas do Divino."
    },
    {
        id: "bumba-meu-boi",
        titulo: "Bumba meu boi",
        tipo: "video",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.tradicoes, CAT.musica, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/bumba-meu-boi.jpg", src: null, audio: null, video: null },
        descricao: "Folguedo em que um boi morre e ressuscita, com tambores, matracas e músicas de sotaque. É Patrimônio Imaterial do Brasil."
    },
    {
        id: "tambor-de-crioula",
        titulo: "Tambor de crioula",
        tipo: "video",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/tambor-de-crioula.jpg", src: null, audio: null, video: null },
        descricao: "Dança e batuque de mulheres e homens negros do Maranhão, em festas de São Benedito."
    },
    {
        id: "frevo",
        titulo: "Frevo",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/frevo.jpg", src: null, audio: null, video: null },
        descricao: "Dança e ritmo de Recife e Olinda, com sombrinhas coloridas e passos acrobáticos, Patrimônio da Humanidade."
    },
    {
        id: "maracatu-nacao",
        titulo: "Maracatu Nação",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/maracatu-nacao.jpg", src: null, audio: null, video: null },
        descricao: "Cortejo de reis, rainhas e batuqueiros de Pernambuco, de origem africana e ligado às festas de Nossa Senhora do Rosário."
    },
    {
        id: "galo-da-madrugada",
        titulo: "Galo da Madrugada",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/galo-da-madrugada.jpg", src: null, audio: null, video: null },
        descricao: "Bloco de carnaval do Recife que atrai milhões de foliões no sábado de carnaval."
    },
    {
        id: "ciranda",
        titulo: "Ciranda",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/ciranda.jpg", src: null, audio: null, video: null },
        descricao: "Dança de roda de Pernambuco, com músicas em coro tocada ao som de um ganzá, geralmente feita na beira da praia."
    },
    {
        id: "sao-joao-de-campina-grande",
        titulo: "São João de Campina Grande",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/sao-joao-de-campina-grande.jpg", src: null, audio: null, video: null },
        descricao: "Festa junina chamada de “O Maior São João do Mundo”, com forró, quadrilhas e muitos dias de festa."
    },
    {
        id: "sao-joao-de-caruaru",
        titulo: "São João de Caruaru",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.tradicoes, CAT.musica, CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/sao-joao-de-caruaru.jpg", src: null, audio: null, video: null },
        descricao: "Uma das maiores festas juninas do Brasil, com forró, quadrilha e a famosa canjica."
    },
    {
        id: "quadrilha-junina",
        titulo: "Quadrilha junina",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/quadrilha-junina.jpg", src: null, audio: null, video: null },
        descricao: "Dança de pares das festas de São João, com casamento caipira, marcador e trajes de chita."
    },
    {
        id: "festa-de-iemanja",
        titulo: "Festa de Iemanjá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.tradicoes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/festa-de-iemanja.jpg", src: null, audio: null, video: null },
        descricao: "Todo 2 de fevereiro, milhares de pessoas levam flores e presentes à Rainha do Mar na praia do Rio Vermelho, em Salvador."
    },
    {
        id: "lavagem-do-bonfim",
        titulo: "Lavagem do Bonfim",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.tradicoes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/lavagem-do-bonfim.jpg", src: null, audio: null, video: null },
        descricao: "Cortejo de baianas que lavam a escadaria da igreja do Senhor do Bonfim, em Salvador, em janeiro."
    },
    {
        id: "capoeira",
        titulo: "Capoeira",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/capoeira.jpg", src: null, audio: null, video: null },
        descricao: "Luta, dança e jogo de origem afro-brasileira, com berimbau, pandeiro e roda. Patrimônio Imaterial da Humanidade."
    },
    {
        id: "samba-de-roda-do-reconcavo",
        titulo: "Samba de roda do Recôncavo",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/samba-de-roda-do-reconcavo.jpg", src: null, audio: null, video: null },
        descricao: "Samba de roda com viola, pandeiro e palmas, nascido no Recôncavo Baiano, Patrimônio da Humanidade."
    },
    {
        id: "reisado",
        titulo: "Reisado",
        tipo: "video",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/reisado.jpg", src: null, audio: null, video: null },
        descricao: "Folguedo natalino com cantos, danças e personagens que visitam casas no Nordeste, até o Dia de Reis."
    },
    {
        id: "cavalhadas-de-pirenopolis",
        titulo: "Cavalhadas de Pirenópolis",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/cavalhadas-de-pirenopolis.jpg", src: null, audio: null, video: null },
        descricao: "Encenação de lutas entre mouros e cristãos, em cavalos, na Festa do Divino Espírito Santo, em Pirenópolis."
    },
    {
        id: "siriri",
        titulo: "Siriri",
        tipo: "video",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/siriri.jpg", src: null, audio: null, video: null },
        descricao: "Dança de roda do Mato Grosso, com viola de cocho, ganzá e coreografias de saias coloridas."
    },
    {
        id: "cururu",
        titulo: "Cururu",
        tipo: "video",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/cururu.jpg", src: null, audio: null, video: null },
        descricao: "Canto e dança tradicional do Pantanal, com cantores que improvisam, ligados à devoção a santos."
    },
    {
        id: "carnaval-do-rio-de-janeiro",
        titulo: "Carnaval do Rio de Janeiro",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/carnaval-do-rio-de-janeiro.jpg", src: null, audio: null, video: null },
        descricao: "Desfiles das escolas de samba no Sambódromo, com carros alegóricos, fantasias e bateria."
    },
    {
        id: "jongo",
        titulo: "Jongo",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/jongo.jpg", src: null, audio: null, video: null },
        descricao: "Dança de roda dos descendentes de africanos escravizados no Sudeste, com tambores, e Patrimônio Imaterial do Brasil."
    },
    {
        id: "congado",
        titulo: "Congado",
        tipo: "video",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.tradicoes, CAT.afro, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/congado.jpg", src: null, audio: null, video: null },
        descricao: "Festa de devoção a Nossa Senhora do Rosário e a São Benedito, com cortejo, cantos e dança de reis e rainhas."
    },
    {
        id: "folia-de-reis",
        titulo: "Folia de Reis",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/folia-de-reis.jpg", src: null, audio: null, video: null },
        descricao: "Grupos de foliões que cantam de casa em casa entre o Natal e o Dia de Reis, em várias regiões do Brasil."
    },
    {
        id: "festa-do-divino",
        titulo: "Festa do Divino",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/festa-do-divino.jpg", src: null, audio: null, video: null },
        descricao: "Festa católica de devoção ao Espírito Santo, trazida pelos portugueses, com bandeiras, coroas e imperadores, em diferentes regiões."
    },
    {
        id: "fandango-caicara",
        titulo: "Fandango caiçara",
        tipo: "video",
        regiao: "Sul",
        estado: "PR",
        categorias: [CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/fandango-caicara.jpg", src: null, audio: null, video: null },
        descricao: "Dança e música de moradores do litoral do Paraná e de São Paulo, com viola e rabeca, em festas e mutirões."
    },
    {
        id: "boi-de-mamao",
        titulo: "Boi de mamão",
        tipo: "video",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/boi-de-mamao.jpg", src: null, audio: null, video: null },
        descricao: "Folguedo catarinense com boi de armação e personagens como o doutor e a bernunça."
    },
    {
        id: "semana-farroupilha",
        titulo: "Semana Farroupilha",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/semana-farroupilha.jpg", src: null, audio: null, video: null },
        descricao: "Em setembro, gaúchos celebram a Revolução Farroupilha com desfiles, cavalgadas, chimarrão e música regional."
    },
    {
        id: "oktoberfest-de-blumenau",
        titulo: "Oktoberfest de Blumenau",
        tipo: "foto",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.tradicoes, CAT.culinaria],
        midia: { capa: "assets/imgs/biblioteca/oktoberfest-de-blumenau.jpg", src: null, audio: null, video: null },
        descricao: "Festa inspirada na alemã, em Blumenau, com chope, trajes típicos e desfiles, uma das maiores do mundo."
    },
    {
        id: "flip-paraty",
        titulo: "Flip – Festa Literária de Paraty",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.tradicoes, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/flip-paraty.jpg", src: null, audio: null, video: null },
        descricao: "Festa literária que reúne escritores do mundo todo na cidade histórica de Paraty, no litoral fluminense."
    },
    {
        id: "festa-junina",
        titulo: "Festa Junina",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.tradicoes, CAT.culinaria, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/festa-junina.jpg", src: null, audio: null, video: null },
        descricao: "Festas de junho de Santo Antônio, São João e São Pedro, com fogueira, quadrilha, milho, quentão e bandeirinhas."
    },

    // ---------- POVOS INDÍGENAS (17) ----------
    {
        id: "yanomami",
        titulo: "Yanomami",
        tipo: "foto",
        regiao: "Norte",
        estado: "RR",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/yanomami.jpg", src: null, audio: null, video: null },
        descricao: "Um dos maiores povos indígenas do Brasil, entre Roraima e o Amazonas, de forte xamanismo e casas coletivas (xabonos)."
    },
    {
        id: "kayapo",
        titulo: "Kayapó",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/kayapo.jpg", src: null, audio: null, video: null },
        descricao: "Povo do Brasil Central, conhecido por pinturas corporais e pelos cocares dos caciques, ligado à defesa da floresta."
    },
    {
        id: "xavante",
        titulo: "Xavante",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/xavante.jpg", src: null, audio: null, video: null },
        descricao: "Povo do cerrado do Mato Grosso, de corridas de tora e rituais."
    },
    {
        id: "guarani",
        titulo: "Guarani",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/guarani.jpg", src: null, audio: null, video: null },
        descricao: "Um dos povos indígenas mais numerosos do Brasil, com aldeias do Sul ao Sudeste e uma língua falada por milhões na América do Sul."
    },
    {
        id: "tikuna",
        titulo: "Tikuna",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/tikuna.jpg", src: null, audio: null, video: null },
        descricao: "Povo mais numeroso do Amazonas, na região do Alto Solimões, com festa da Moça Nova."
    },
    {
        id: "pataxo",
        titulo: "Pataxó",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/pataxo.jpg", src: null, audio: null, video: null },
        descricao: "Povo do sul da Bahia, que vive na região onde os portugueses chegaram em 1500, com artesanato e ligação com o mar."
    },
    {
        id: "terena",
        titulo: "Terena",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MS",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/terena.jpg", src: null, audio: null, video: null },
        descricao: "Povo indígena de Mato Grosso do Sul, conhecido pela dança do Bate-Pau e pela cerâmica."
    },
    {
        id: "kaingang",
        titulo: "Kaingang",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/kaingang.jpg", src: null, audio: null, video: null },
        descricao: "Povo do Sul do Brasil, que vive em áreas de mata e campos do planalto, com cestaria e tradição de pinhão."
    },
    {
        id: "wajapi",
        titulo: "Wajãpi",
        tipo: "foto",
        regiao: "Norte",
        estado: "AP",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/wajapi.jpg", src: null, audio: null, video: null },
        descricao: "Povo do Amapá, cuja arte gráfica Kusiwa (pintura corporal) é Patrimônio Imaterial da Humanidade e do Brasil."
    },
    {
        id: "karaja",
        titulo: "Karajá",
        tipo: "foto",
        regiao: "Norte",
        estado: "TO",
        categorias: [CAT.indigenas, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/karaja.jpg", src: null, audio: null, video: null },
        descricao: "Povo do Rio Araguaia, famoso pelas bonecas de cerâmica (Ritxòkò), Patrimônio Imaterial do Brasil."
    },
    {
        id: "parque-indigena-do-xingu",
        titulo: "Parque Indígena do Xingu",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.indigenas, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/parque-indigena-do-xingu.jpg", src: null, audio: null, video: null },
        descricao: "Território no norte do Mato Grosso que abriga mais de 16 povos, criado em 1961."
    },
    {
        id: "kuarup",
        titulo: "Kuarup",
        tipo: "video",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/kuarup.jpg", src: null, audio: null, video: null },
        descricao: "Ritual funerário dos povos do Alto Xingu, em que troncos de madeira representam os mortos."
    },
    {
        id: "cocar",
        titulo: "Cocar",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.indigenas, CAT.moda],
        midia: { capa: "assets/imgs/biblioteca/cocar.jpg", src: null, audio: null, video: null },
        descricao: "Adorno de penas usado por diversos povos indígenas, cada um com formas, cores e significados próprios."
    },
    {
        id: "acampamento-terra-livre",
        titulo: "Acampamento Terra Livre",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/acampamento-terra-livre.jpg", src: null, audio: null, video: null },
        descricao: "Maior encontro de povos indígenas do Brasil, realizado todos os anos em Brasília, com debates, cantos e manifestações."
    },
    {
        id: "sonia-guajajara",
        titulo: "Sônia Guajajara",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.indigenas, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/sonia-guajajara.jpg", src: null, audio: null, video: null },
        descricao: "Liderança indígena do povo Guajajara, do Maranhão, e primeira ministra dos Povos Indígenas do Brasil."
    },
    {
        id: "tupinamba",
        titulo: "Tupinambá",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/tupinamba.jpg", src: null, audio: null, video: null },
        descricao: "Povo indígena que vivia no litoral na chegada dos portugueses e é conhecido hoje pelos mantos de penas."
    },
    {
        id: "terra-indigena-raposa-serra-do-sol",
        titulo: "Terra Indígena Raposa Serra do Sol",
        tipo: "foto",
        regiao: "Norte",
        estado: "RR",
        categorias: [CAT.indigenas, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/terra-indigena-raposa-serra-do-sol.jpg", src: null, audio: null, video: null },
        descricao: "Território no norte de Roraima de povos Macuxi, Wapixana, Ingarikó, Taurepang e Patamona."
    },

    // ---------- CULTURA AFRO-BRASILEIRA (12) ----------
    {
        id: "candomble",
        titulo: "Candomblé",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/candomble.jpg", src: null, audio: null, video: null },
        descricao: "Religião de matriz africana nascida na Bahia, cultua orixás com música, dança e comida, em terreiros."
    },
    {
        id: "umbanda",
        titulo: "Umbanda",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/umbanda.jpg", src: null, audio: null, video: null },
        descricao: "Religião brasileira que mistura tradições africanas, indígenas e cristãs, com caboclos e pretos-velhos."
    },
    {
        id: "terreiro-da-casa-branca",
        titulo: "Terreiro da Casa Branca",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/terreiro-da-casa-branca.jpg", src: null, audio: null, video: null },
        descricao: "O primeiro terreiro de candomblé tombado pelo IPHAN, em Salvador, em 1984."
    },
    {
        id: "quilombo-dos-palmares",
        titulo: "Quilombo dos Palmares",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/quilombo-dos-palmares.jpg", src: null, audio: null, video: null },
        descricao: "Maior comunidade de pessoas negras que fugiram da escravidão, na Serra da Barriga, em Alagoas, liderada por Zumbi."
    },
    {
        id: "quilombo-kalunga",
        titulo: "Quilombo Kalunga",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/quilombo-kalunga.jpg", src: null, audio: null, video: null },
        descricao: "Maior território quilombola do país, na Chapada dos Veadeiros, em Goiás, que preserva festas, comida e saberes."
    },
    {
        id: "cais-do-valongo",
        titulo: "Cais do Valongo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/cais-do-valongo.jpg", src: null, audio: null, video: null },
        descricao: "Porto onde desembarcaram milhares de africanos no Rio de Janeiro, Patrimônio da Humanidade desde 2017."
    },
    {
        id: "pelourinho",
        titulo: "Pelourinho",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pelourinho.jpg", src: null, audio: null, video: null },
        descricao: "Centro histórico de Salvador, com casarões coloridos, igrejas e rodas de capoeira, Patrimônio da Humanidade."
    },
    {
        id: "filhos-de-gandhy",
        titulo: "Filhos de Gandhy",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.afro, CAT.tradicoes, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/filhos-de-gandhy.jpg", src: null, audio: null, video: null },
        descricao: "Afoxé de Salvador que sai no carnaval com roupas brancas e azuis, em cortejo pelo Pelourinho."
    },
    {
        id: "museu-afro-brasil",
        titulo: "Museu Afro Brasil",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.afro, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/museu-afro-brasil.jpg", src: null, audio: null, video: null },
        descricao: "Museu em São Paulo, no Parque Ibirapuera, com cerca de 8 mil obras sobre a história e a arte afro-brasileira."
    },
    {
        id: "tia-ciata",
        titulo: "Tia Ciata",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.afro, CAT.pessoas, CAT.musica],
        midia: { capa: "assets/imgs/biblioteca/tia-ciata.jpg", src: null, audio: null, video: null },
        descricao: "Hilária Batista de Almeida, de Salvador, abriu a casa para os sambistas da Praça Onze, no Rio, e teve papel na origem do samba."
    },
    {
        id: "serra-da-barriga",
        titulo: "Serra da Barriga",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.afro, CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/serra-da-barriga.jpg", src: null, audio: null, video: null },
        descricao: "Serra de Alagoas onde ficava o Quilombo dos Palmares, reconhecido como Patrimônio Cultural do Mercosul."
    },
    {
        id: "escolas-de-samba",
        titulo: "Escolas de samba",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.afro, CAT.musica, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/escolas-de-samba.jpg", src: null, audio: null, video: null },
        descricao: "Agremiações que desfilam no carnaval com enredos, samba-enredo e baterias, nascidas nos morros e bairros negros do Rio."
    },

    // ---------- ARTES VISUAIS E LITERATURA (47) ----------
    {
        id: "capitaes-da-areia",
        titulo: "Capitães da Areia",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.artes, CAT.afro, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/capitaes-da-areia.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Jorge Amado (1937) sobre meninos de rua em Salvador, que vivem em um trapiche abandonado e cuidam uns dos outros."
    },
    {
        id: "grande-sertao-veredas",
        titulo: "Grande Sertão: Veredas",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.lingua],
        midia: { capa: "assets/imgs/biblioteca/grande-sertao-veredas.jpg", src: null, audio: null, video: null },
        descricao: "Único romance de Guimarães Rosa (1956): o jagunço Riobaldo conta a vida pelo sertão de Minas, em uma linguagem inventada."
    },
    {
        id: "memorias-postumas-de-bras-cubas",
        titulo: "Memórias Póstumas de Brás Cubas",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/memorias-postumas-de-bras-cubas.jpg", src: null, audio: null, video: null },
        descricao: "Machado de Assis (1881) abre um romance com o defunto Brás Cubas narrando a própria vida com ironia."
    },
    {
        id: "dom-casmurro",
        titulo: "Dom Casmurro",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/dom-casmurro.jpg", src: null, audio: null, video: null },
        descricao: "O clássico de Machado de Assis (1899) em que Bentinho conta a vida e duvida da fidelidade de Capitu, uma dúvida que ainda divide leitores."
    },
    {
        id: "a-paixao-segundo-g-h",
        titulo: "A Paixão Segundo G.H.",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/a-paixao-segundo-g-h.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Clarice Lispector (1964) em que uma mulher, ao esmagar uma barata em seu apartamento, confronta a própria existência."
    },
    {
        id: "a-hora-da-estrela",
        titulo: "A Hora da Estrela",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/a-hora-da-estrela.jpg", src: null, audio: null, video: null },
        descricao: "Último livro publicado por Clarice Lispector em vida (1977), sobre Macabéa, uma nordestina que vive no Rio de Janeiro."
    },
    {
        id: "vidas-secas",
        titulo: "Vidas Secas",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/vidas-secas.jpg", src: null, audio: null, video: null },
        descricao: "Graciliano Ramos (1938) acompanha uma família de retirantes no sertão, com a cachorra Baleia como uma das personagens mais lembradas."
    },
    {
        id: "os-sertoes",
        titulo: "Os Sertões",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/os-sertoes.jpg", src: null, audio: null, video: null },
        descricao: "Euclides da Cunha (1902) conta a Guerra de Canudos, no sertão baiano, e mistura jornalismo, ciência e literatura."
    },
    {
        id: "ideias-para-adiar-o-fim-do-mundo",
        titulo: "Ideias para Adiar o Fim do Mundo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.indigenas, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/ideias-para-adiar-o-fim-do-mundo.jpg", src: null, audio: null, video: null },
        descricao: "Livro de Ailton Krenak (2019) que reúne palestras sobre o modo de vida moderno e propõe uma relação diferente com a Terra."
    },
    {
        id: "olhai-os-lirios-do-campo",
        titulo: "Olhai os Lírios do Campo",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/olhai-os-lirios-do-campo.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Erico Verissimo (1938) sobre um médico que precisa escolher entre dinheiro e amor."
    },
    {
        id: "o-tempo-e-o-vento",
        titulo: "O Tempo e o Vento",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/o-tempo-e-o-vento.jpg", src: null, audio: null, video: null },
        descricao: "Saga de Erico Verissimo sobre duas famílias gaúchas ao longo de dois séculos, na formação do Rio Grande do Sul."
    },
    {
        id: "o-cortico",
        titulo: "O Cortiço",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/o-cortico.jpg", src: null, audio: null, video: null },
        descricao: "Aluísio Azevedo (1890) retrata a vida em um cortiço no Rio de Janeiro e as desigualdades da cidade do século XIX."
    },
    {
        id: "olhos-d-agua",
        titulo: "Olhos d'Água",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.afro, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/olhos-d-agua.jpg", src: null, audio: null, video: null },
        descricao: "Livro de contos de Conceição Evaristo (2014) sobre a vida de mulheres negras e da população das periferias."
    },
    {
        id: "poncia-vicencio",
        titulo: "Ponciá Vicêncio",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/poncia-vicencio.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Conceição Evaristo (2003) que acompanha a memória de uma mulher negra entre o campo e a cidade."
    },
    {
        id: "quarto-de-despejo",
        titulo: "Quarto de Despejo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.afro, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/quarto-de-despejo.jpg", src: null, audio: null, video: null },
        descricao: "Diário de Carolina Maria de Jesus (1960), escrito na favela do Canindé, em São Paulo, e traduzido em dezenas de idiomas."
    },
    {
        id: "ursula",
        titulo: "Úrsula",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "MA",
        categorias: [CAT.artes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/ursula.jpg", src: null, audio: null, video: null },
        descricao: "Primeiro romance abolicionista escrito por uma mulher negra no Brasil, de Maria Firmina dos Reis (1859)."
    },
    {
        id: "iracema",
        titulo: "Iracema",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.artes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/iracema.jpg", src: null, audio: null, video: null },
        descricao: "José de Alencar (1865) conta a história de Iracema, indígena tabajara, e do português Martim, uma lenda sobre a origem do Ceará."
    },
    {
        id: "triste-fim-de-policarpo-quaresma",
        titulo: "Triste Fim de Policarpo Quaresma",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/triste-fim-de-policarpo-quaresma.jpg", src: null, audio: null, video: null },
        descricao: "Lima Barreto (1915) cria um funcionário patriota que tenta consertar o país e esbarra em seus limites."
    },
    {
        id: "meu-pe-de-laranja-lima",
        titulo: "Meu Pé de Laranja Lima",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/meu-pe-de-laranja-lima.jpg", src: null, audio: null, video: null },
        descricao: "José Mauro de Vasconcelos (1968) conta a infância de Zezé e a amizade com uma árvore, o Minguinho."
    },
    {
        id: "macunaima",
        titulo: "Macunaíma",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/macunaima.jpg", src: null, audio: null, video: null },
        descricao: "Mário de Andrade (1928) criou um herói “sem nenhum caráter” que reúne lendas indígenas, africanas e europeias."
    },
    {
        id: "o-quinze",
        titulo: "O Quinze",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/o-quinze.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Rachel de Queiroz (1930) sobre a seca de 1915 no Ceará e as vidas dos que sofrem com ela."
    },
    {
        id: "morte-e-vida-severina",
        titulo: "Morte e Vida Severina",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/morte-e-vida-severina.jpg", src: null, audio: null, video: null },
        descricao: "Poema dramático de João Cabral de Melo Neto (1955) que segue um retirante do sertão até Recife."
    },
    {
        id: "torto-arado",
        titulo: "Torto Arado",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.artes, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/torto-arado.jpg", src: null, audio: null, video: null },
        descricao: "Romance de Itamar Vieira Junior (2019) sobre duas irmãs numa fazenda da Chapada Diamantina, tema da terra e da herança africana."
    },
    {
        id: "drummond",
        titulo: "Antologia poética de Drummond",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/drummond.jpg", src: null, audio: null, video: null },
        descricao: "Carlos Drummond de Andrade, de Itabira (MG), é um dos grandes poetas do país, de “No Meio do Caminho” a “A Rosa do Povo”."
    },
    {
        id: "cora-coralina",
        titulo: "Cora Coralina",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "GO",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/cora-coralina.jpg", src: null, audio: null, video: null },
        descricao: "Poeta de Goiás, ligada à cidade de Goiás Velho, publicou seu primeiro livro já idosa e escreveu sobre o cotidiano e as mulheres."
    },
    {
        id: "literatura-de-cordel",
        titulo: "Literatura de cordel",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.artes, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/literatura-de-cordel.jpg", src: null, audio: null, video: null },
        descricao: "Poesia popular em versos rimados, vendida em folhetos pendurados em barbantes, com capas de xilogravura. Ao lado do repente, é uma das formas de contar histórias no Nordeste."
    },
    {
        id: "patativa-do-assare",
        titulo: "Patativa do Assaré",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.artes, CAT.pessoas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/patativa-do-assare.jpg", src: null, audio: null, video: null },
        descricao: "Poeta popular cearense, de Assaré, que escreveu sobre o sertão, a seca e a injustiça social sem ter ido à escola."
    },
    {
        id: "tarsila-do-amaral",
        titulo: "Tarsila do Amaral",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/tarsila-do-amaral.jpg", src: null, audio: null, video: null },
        descricao: "Pintora modernista, autora de “Abaporu” e “A Negra”, que misturou as cores do Brasil com o cubismo."
    },
    {
        id: "candido-portinari",
        titulo: "Candido Portinari",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/candido-portinari.jpg", src: null, audio: null, video: null },
        descricao: "Pintor de Brodowski (SP), conhecido pelos painéis “Guerra e Paz” (ONU), e pelos retratos de trabalhadores do campo."
    },
    {
        id: "di-cavalcanti",
        titulo: "Di Cavalcanti",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes, CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/di-cavalcanti.jpg", src: null, audio: null, video: null },
        descricao: "Pintor modernista que retratou o samba, as mulatas e a vida carioca nos anos 20 e 30."
    },
    {
        id: "aleijadinho",
        titulo: "Aleijadinho",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/aleijadinho.jpg", src: null, audio: null, video: null },
        descricao: "Escultor e arquiteto do barroco mineiro, autor dos Profetas de Congonhas, no santuário do Bom Jesus de Matosinhos."
    },
    {
        id: "mestre-vitalino",
        titulo: "Mestre Vitalino",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.artes, CAT.tradicoes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/mestre-vitalino.jpg", src: null, audio: null, video: null },
        descricao: "Artesão de Caruaru que fez bonecos de barro de cenas do sertão e deu origem à tradição do barro pernambucano."
    },
    {
        id: "j-borges",
        titulo: "J. Borges",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.artes, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/j-borges.jpg", src: null, audio: null, video: null },
        descricao: "Poeta e xilogravurista de Bezerros (PE), um dos grandes nomes da gravura popular nordestina."
    },
    {
        id: "athos-bulcao",
        titulo: "Athos Bulcão",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/athos-bulcao.jpg", src: null, audio: null, video: null },
        descricao: "Artista dos azulejos de Brasília, que enfeitou prédios de Oscar Niemeyer com painéis geométricos."
    },
    {
        id: "oscar-niemeyer",
        titulo: "Oscar Niemeyer",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/oscar-niemeyer.jpg", src: null, audio: null, video: null },
        descricao: "Arquiteto das curvas de concreto, projetou a Catedral de Brasília, o Congresso Nacional e o MAC de Niterói."
    },
    {
        id: "catedral-de-brasilia",
        titulo: "Catedral de Brasília",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "DF",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/catedral-de-brasilia.jpg", src: null, audio: null, video: null },
        descricao: "Projeto de Oscar Niemeyer, inaugurada em 1970, tem 16 colunas que se abrem para o céu e vitrais coloridos."
    },
    {
        id: "escadaria-selaron",
        titulo: "Escadaria Selarón",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/escadaria-selaron.jpg", src: null, audio: null, video: null },
        descricao: "Escadaria da Lapa, no Rio, coberta de azulejos do mundo inteiro pelo artista chileno Jorge Selarón."
    },
    {
        id: "beco-do-batman",
        titulo: "Beco do Batman",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/beco-do-batman.jpg", src: null, audio: null, video: null },
        descricao: "Rua de Vila Madalena, em São Paulo, onde grafites e murais cobrem os muros e viram ponto turístico."
    },
    {
        id: "os-gemeos",
        titulo: "Os Gêmeos",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/os-gemeos.jpg", src: null, audio: null, video: null },
        descricao: "Dupla de irmãos grafiteiros de São Paulo, de personagens de pele amarela e murais pelo mundo todo."
    },
    {
        id: "eduardo-kobra",
        titulo: "Eduardo Kobra",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/eduardo-kobra.jpg", src: null, audio: null, video: null },
        descricao: "Muralista paulistano de murais coloridos em estilo caleidoscópio, espalhados pelo mundo."
    },
    {
        id: "vik-muniz",
        titulo: "Vik Muniz",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/vik-muniz.jpg", src: null, audio: null, video: null },
        descricao: "Artista paulistano que cria imagens com materiais inusitados, como chocolate, lixo e açúcar."
    },
    {
        id: "mauricio-de-sousa",
        titulo: "Mauricio de Sousa",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/mauricio-de-sousa.jpg", src: null, audio: null, video: null },
        descricao: "Criador da Turma da Mônica, desenhista de quadrinhos e dono de um dos maiores universos de personagens do Brasil."
    },
    {
        id: "ziraldo",
        titulo: "Ziraldo",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/ziraldo.jpg", src: null, audio: null, video: null },
        descricao: "Cartunista de Caratinga (MG), criador do Menino Maluquinho e de livros infantis."
    },
    {
        id: "instituto-inhotim",
        titulo: "Instituto Inhotim",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/instituto-inhotim.jpg", src: null, audio: null, video: null },
        descricao: "Museu de arte contemporânea a céu aberto, em Brumadinho (MG), com jardins botânicos e obras de artistas do mundo todo."
    },
    {
        id: "ceramica-marajoara",
        titulo: "Cerâmica marajoara",
        tipo: "foto",
        regiao: "Norte",
        estado: "PA",
        categorias: [CAT.artes, CAT.indigenas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/ceramica-marajoara.jpg", src: null, audio: null, video: null },
        descricao: "Cerâmica pintada e esculpida por povos da ilha de Marajó, no Pará, com desenhos geométricos feitos há mais de mil anos."
    },
    {
        id: "jaider-esbell",
        titulo: "Jaider Esbell",
        tipo: "foto",
        regiao: "Norte",
        estado: "RR",
        categorias: [CAT.artes, CAT.indigenas, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/jaider-esbell.jpg", src: null, audio: null, video: null },
        descricao: "Artista e escritor macuxi de Roraima, que levou a arte indígena contemporânea para bienais e museus."
    },
    {
        id: "xilogravura-nordestina",
        titulo: "Xilogravura nordestina",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.artes, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/xilogravura-nordestina.jpg", src: null, audio: null, video: null },
        descricao: "Técnica de gravar a madeira e imprimir, usada nas capas de folhetos de cordel e na arte popular do Nordeste."
    },

    // ---------- CINEMA, SÉRIES E TV (30) ----------
    {
        id: "deus-e-o-diabo-na-terra-do-sol",
        titulo: "Deus e o Diabo na Terra do Sol",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.cinema, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/deus-e-o-diabo-na-terra-do-sol.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Glauber Rocha (1964), clássico do Cinema Novo, que acompanha um vaqueiro entre o fanatismo religioso e o cangaço no sertão da Bahia."
    },
    {
        id: "dragao-da-maldade",
        titulo: "O Dragão da Maldade contra o Santo Guerreiro",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/dragao-da-maldade.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Glauber Rocha (1969) que mistura cangaço, política e misticismo, premiado em Cannes pela direção."
    },
    {
        id: "cidade-de-deus",
        titulo: "Cidade de Deus",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/cidade-de-deus.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Fernando Meirelles (2002) sobre a infância e a violência na favela carioca, a partir do livro de Paulo Lins."
    },
    {
        id: "o-auto-da-compadecida",
        titulo: "O Auto da Compadecida",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.cinema, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/o-auto-da-compadecida.jpg", src: null, audio: null, video: null },
        descricao: "Comédia baseada na peça de Ariano Suassuna, cheia de humor do sertão e das aventuras de João Grilo e Chicó."
    },
    {
        id: "tropa-de-elite",
        titulo: "Tropa de Elite",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/tropa-de-elite.jpg", src: null, audio: null, video: null },
        descricao: "Filme de José Padilha (2007) sobre o BOPE no Rio de Janeiro, com o capitão Nascimento, que virou assunto nacional."
    },
    {
        id: "ainda-estou-aqui",
        titulo: "Ainda Estou Aqui",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/ainda-estou-aqui.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Walter Salles (2024) baseado no livro de Marcelo Rubens Paiva, com Fernanda Torres como Eunice Paiva, mulher de um deputado desaparecido na ditadura. Ganhou o Oscar de melhor filme internacional."
    },
    {
        id: "central-do-brasil",
        titulo: "Central do Brasil",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/central-do-brasil.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Walter Salles (1998) sobre uma ex-professora e um menino que cruzam o país em busca do pai dele."
    },
    {
        id: "o-pagador-de-promessas",
        titulo: "O Pagador de Promessas",
        tipo: "video",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/o-pagador-de-promessas.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Anselmo Duarte (1962) sobre um homem que carrega uma cruz até a igreja de Santa Bárbara, em Salvador. É o único filme brasileiro que ganhou a Palma de Ouro, em Cannes."
    },
    {
        id: "bacurau",
        titulo: "Bacurau",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/bacurau.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Kleber Mendonça Filho e Juliano Dornelles (2019), um faroeste do sertão sobre uma comunidade que resiste a ameaças externas."
    },
    {
        id: "que-horas-ela-volta",
        titulo: "Que Horas Ela Volta?",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/que-horas-ela-volta.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Anna Muylaert (2015) sobre uma empregada doméstica e a chegada da filha que ela deixou no Nordeste."
    },
    {
        id: "o-som-ao-redor",
        titulo: "O Som ao Redor",
        tipo: "video",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/o-som-ao-redor.jpg", src: null, audio: null, video: null },
        descricao: "Filme de Kleber Mendonça Filho (2012), que acompanha um quarteirão no Recife e as marcas da classe média e do medo."
    },
    {
        id: "vidas-secas-filme",
        titulo: "Vidas Secas (filme)",
        tipo: "video",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/vidas-secas-filme.jpg", src: null, audio: null, video: null },
        descricao: "Adaptação de Nelson Pereira dos Santos (1963) do livro de Graciliano Ramos, clássico do Cinema Novo."
    },
    {
        id: "saneamento-basico-o-filme",
        titulo: "Saneamento Básico, o Filme",
        tipo: "video",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/saneamento-basico-o-filme.jpg", src: null, audio: null, video: null },
        descricao: "Comédia de Jorge Furtado (2007) sobre uma comunidade da serra gaúcha que decide fazer um filme para conseguir verba para o saneamento."
    },
    {
        id: "minha-mae-e-uma-peca",
        titulo: "Minha Mãe É uma Peça",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/minha-mae-e-uma-peca.jpg", src: null, audio: null, video: null },
        descricao: "Comédia de 2013 com Paulo Gustavo como Dona Hermínia, que virou uma das maiores bilheterias do cinema nacional."
    },
    {
        id: "macunaima-filme",
        titulo: "Macunaíma (filme)",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/macunaima-filme.jpg", src: null, audio: null, video: null },
        descricao: "Adaptação de Joaquim Pedro de Andrade (1969) da obra de Mário de Andrade, um clássico do Cinema Novo."
    },
    {
        id: "grande-otelo",
        titulo: "Grande Otelo",
        tipo: "video",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.cinema, CAT.afro, CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/grande-otelo.jpg", src: null, audio: null, video: null },
        descricao: "Ator e cantor de Uberlândia (MG) que atuou em dezenas de filmes, dos tempos da chanchada ao Cinema Novo."
    },
    {
        id: "a-grande-familia",
        titulo: "A Grande Família",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/a-grande-familia.jpg", src: null, audio: null, video: null },
        descricao: "Série de humor da TV Globo sobre uma família de classe média no subúrbio carioca, exibida em duas fases (1972–75 e 2001–14)."
    },
    {
        id: "avenida-brasil",
        titulo: "Avenida Brasil",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/avenida-brasil.jpg", src: null, audio: null, video: null },
        descricao: "Novela de João Emanuel Carneiro (2012), sobre vingança, o Rio de Janeiro dos subúrbios e o bairro fictício Divino, e um dos maiores sucessos da TV recente."
    },
    {
        id: "o-clone",
        titulo: "O Clone",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/o-clone.jpg", src: null, audio: null, video: null },
        descricao: "Novela de Glória Perez (2001) que contou uma história entre o Brasil e o Marrocos e discutiu clonagem humana e cultura islâmica."
    },
    {
        id: "rock-santeiro",
        titulo: "Rock Santeiro",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/rock-santeiro.jpg", src: null, audio: null, video: null },
        descricao: "Novela de Mário Prata (1985) que passou do humor às lendas populares em uma cidade fictícia do interior."
    },
    {
        id: "senhora-do-destino",
        titulo: "Senhora do Destino",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/senhora-do-destino.jpg", src: null, audio: null, video: null },
        descricao: "Novela de Aguinaldo Silva (2004) sobre a trajetória de uma mulher nordestina que se muda para o Rio de Janeiro. Ficou famosa pelas vilãs, inclusive pela Nazaré."
    },
    {
        id: "mulheres-de-areia",
        titulo: "Mulheres de Areia",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/mulheres-de-areia.jpg", src: null, audio: null, video: null },
        descricao: "Novela de Ivani Ribeiro (1993) em que Glória Pires interpretou duas gêmeas, uma boa e uma má."
    },
    {
        id: "a-viagem",
        titulo: "A Viagem",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/a-viagem.jpg", src: null, audio: null, video: null },
        descricao: "Novela de temática espírita da TV Globo exibida em 1994, com muitas cenas sobre vida após a morte."
    },
    {
        id: "bebe-a-bordo",
        titulo: "Bebê a Bordo",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/bebe-a-bordo.jpg", src: null, audio: null, video: null },
        descricao: "Novela de Carlos Lombardi exibida pela TV Globo em 1988, comédia da época."
    },
    {
        id: "malhacao",
        titulo: "Malhação",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/malhacao.jpg", src: null, audio: null, video: null },
        descricao: "Novela jovem da TV Globo, exibida de 1995 a 2020, que acompanhou diferentes gerações de adolescentes."
    },
    {
        id: "tapas-e-beijos",
        titulo: "Tapas e Beijos",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/tapas-e-beijos.jpg", src: null, audio: null, video: null },
        descricao: "Série de humor da TV Globo (2011–2015) com Fernanda Torres e Andréa Beltrão como duas amigas e ex-casadas."
    },
    {
        id: "sitio-do-picapau-amarelo",
        titulo: "Sítio do Picapau Amarelo",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/sitio-do-picapau-amarelo.jpg", src: null, audio: null, video: null },
        descricao: "Série baseada nos livros de Monteiro Lobato, com Emília, Narizinho, Pedrinho e Dona Benta, exibida pela TV Globo em duas fases."
    },
    {
        id: "garota-do-momento",
        titulo: "Garota do Momento",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/garota-do-momento.jpg", src: null, audio: null, video: null },
        descricao: "Novela da TV Globo exibida em 2002."
    },
    {
        id: "castelo-ra-tim-bum",
        titulo: "Castelo Rá-Tim-Bum",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.cinema],
        midia: { capa: "assets/imgs/biblioteca/castelo-ra-tim-bum.jpg", src: null, audio: null, video: null },
        descricao: "Programa infantil da TV Cultura (1994) com o jovem aprendiz Nino e o Dr. Victor, feito para ensinar brincando."
    },
    {
        id: "silvio-santos",
        titulo: "Silvio Santos",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.cinema, CAT.pessoas, CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/silvio-santos.jpg", src: null, audio: null, video: null },
        descricao: "Apresentador e empresário que fez gerações aprenderem um bordão: “Quem quer dinheiro?”. Dono do SBT, morreu em 2024."
    },

    // ---------- MODA (12) ----------
    {
        id: "renda-renascenca",
        titulo: "Renda renascença",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PB",
        categorias: [CAT.moda, CAT.tradicoes, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/renda-renascenca.jpg", src: null, audio: null, video: null },
        descricao: "Renda de agulha de linha, feita pelas rendeiras do Cariri paraibano, que sustenta muitas famílias da região."
    },
    {
        id: "renda-de-bilro",
        titulo: "Renda de bilro",
        tipo: "foto",
        regiao: "Sul",
        estado: "SC",
        categorias: [CAT.moda, CAT.tradicoes, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/renda-de-bilro.jpg", src: null, audio: null, video: null },
        descricao: "Renda feita com almofada, bilros e alfinetes, trazida pelos açorianos para Florianópolis e comum no Nordeste."
    },
    {
        id: "renda-irlandesa-de-divina-pastora",
        titulo: "Renda irlandesa de Divina Pastora",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "SE",
        categorias: [CAT.moda, CAT.tradicoes, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/renda-irlandesa-de-divina-pastora.jpg", src: null, audio: null, video: null },
        descricao: "Renda de agulha de Divina Pastora, em Sergipe, onde várias famílias fazem peças delicadas de toalhas a blusas."
    },
    {
        id: "chita",
        titulo: "Chita",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.moda, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/chita.jpg", src: null, audio: null, video: null },
        descricao: "Tecido de algodão estampado com flores grandes, popular nas festas juninas e hoje presente em passarelas e na decoração."
    },
    {
        id: "traje-de-baiana",
        titulo: "Traje de baiana",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.moda, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/traje-de-baiana.jpg", src: null, audio: null, video: null },
        descricao: "Roupa branca de saia rodada, bata de renda e turbante, símbolo da Bahia e das baianas do acarajé."
    },
    {
        id: "capim-dourado",
        titulo: "Capim dourado",
        tipo: "foto",
        regiao: "Norte",
        estado: "TO",
        categorias: [CAT.moda, CAT.artes, CAT.afro],
        midia: { capa: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAq8s_TKlm2R-9a0_BHuPUOhv_rb_1wUAu510Iuf5QzBk7dMBJ5PqxOiA&s=10", src: "https://s2-g1.glbimg.com/tlZ10SBpUzQIYfdEsOlAR92mc7Y=/0x0:1280x960/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2023/g/9/I6ccaoQrGMDxjlHoxxuQ/whatsapp-image-2023-09-18-at-17.18.01.jpeg", audio: null, video: null },
        descricao: "Artesanato de fios do capim dourado do Jalapão (TO), costurado em bolsas, pulseiras e brincos pela comunidade quilombola de Mumbuca."
    },
    {
        id: "roupa-de-vaqueiro",
        titulo: "Roupa de vaqueiro",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.moda, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/roupa-de-vaqueiro.jpg", src: null, audio: null, video: null },
        descricao: "Conjunto de couro dos vaqueiros do sertão, com gibão, perneiras e chapéu, para proteger do mato da caatinga."
    },
    {
        id: "bombacha-gaucha",
        titulo: "Bombacha gaúcha",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.moda, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/bombacha-gaucha.jpg", src: null, audio: null, video: null },
        descricao: "Calça larga e abotoada nos tornozelos, usada pelos gaúchos, parte do traje típico do Rio Grande do Sul."
    },
    {
        id: "havaianas",
        titulo: "Havaianas",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.moda],
        midia: { capa: "assets/imgs/biblioteca/havaianas.jpg", src: null, audio: null, video: null },
        descricao: "Sandália de borracha criada em 1962, inspirada no zori japonês, que virou símbolo do verão brasileiro."
    },
    {
        id: "camisa-da-selecao-brasileira",
        titulo: "Camisa da Seleção Brasileira",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.moda],
        midia: { capa: "assets/imgs/biblioteca/camisa-da-selecao-brasileira.jpg", src: null, audio: null, video: null },
        descricao: "Camisa amarela com detalhes verdes da seleção, que substituiu a branca depois da Copa de 1950."
    },
    {
        id: "biquini",
        titulo: "Biquíni",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.moda],
        midia: { capa: "assets/imgs/biblioteca/biquini.jpg", src: null, audio: null, video: null },
        descricao: "Peça de dois pedaços que se popularizou nas praias do Rio de Janeiro e virou um dos símbolos do verão brasileiro."
    },
    {
        id: "pano-da-costa",
        titulo: "Pano da costa",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.moda, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/pano-da-costa.jpg", src: null, audio: null, video: null },
        descricao: "Tecido africano usado sobre o ombro ou na cabeça pelas mulheres do candomblé e das baianas."
    },

    // ---------- FAUNA E FLORA (27) ----------
    {
        id: "mico-leao-dourado",
        titulo: "Mico-leão-dourado",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/mico-leao-dourado.jpg", src: null, audio: null, video: null },
        descricao: "Pequeno primata alaranjado da Mata Atlântica fluminense, que quase foi extinto e voltou a crescer com programas de conservação."
    },
    {
        id: "arara-azul-de-lear",
        titulo: "Arara-azul-de-lear",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/arara-azul-de-lear.jpg", src: null, audio: null, video: null },
        descricao: "Ave azul-cobalto da Caatinga baiana, que se alimenta dos frutos do licuri e já esteve entre as mais ameaçadas do mundo."
    },
    {
        id: "onca-pintada",
        titulo: "Onça-pintada",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/onca-pintada.jpg", src: null, audio: null, video: null },
        descricao: "Maior felino das Américas, vive do Pantanal à Amazônia e tem uma das mordidas mais fortes entre os felinos."
    },
    {
        id: "lobo-guara",
        titulo: "Lobo-guará",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/lobo-guara.jpg", src: null, audio: null, video: null },
        descricao: "Maior canídeo da América do Sul, de pernas longas e pelagem avermelhada, símbolo do Cerrado e estampado nas notas de 200 reais."
    },
    {
        id: "boto-cor-de-rosa",
        titulo: "Boto-cor-de-rosa",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.natureza, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/boto-cor-de-rosa.jpg", src: null, audio: null, video: null },
        descricao: "Golfinho de rio da Amazônia, cercado de lendas, como a do boto que vira homem nas festas juninas."
    },
    {
        id: "ariranha",
        titulo: "Ariranha",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/ariranha.jpg", src: null, audio: null, video: null },
        descricao: "A “lontra gigante” do Pantanal e da Amazônia, que vive em grupos familiares e pesca em rios limpos."
    },
    {
        id: "coruja-buraqueira",
        titulo: "Coruja-buraqueira",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/coruja-buraqueira.jpg", src: null, audio: null, video: null },
        descricao: "Coruja que vive em buracos no chão, comum em campos e em gramados de cidades do Brasil."
    },
    {
        id: "jiboia",
        titulo: "Jiboia",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/jiboia.jpg", src: null, audio: null, video: null },
        descricao: "Cobra constritora, sem veneno, comum em vários ambientes e importante no controle de roedores."
    },
    {
        id: "tamandua-bandeira",
        titulo: "Tamanduá-bandeira",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/tamandua-bandeira.jpg", src: null, audio: null, video: null },
        descricao: "Mamífero de focinho longo e cauda peluda, que come milhares de formigas e cupins por dia."
    },
    {
        id: "tucano-toco",
        titulo: "Tucano-toco",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/tucano-toco.jpg", src: null, audio: null, video: null },
        descricao: "Ave de bico enorme e laranja, a maior espécie de tucano, do cerrado e do Pantanal."
    },
    {
        id: "arara-azul",
        titulo: "Arara-azul",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/arara-azul.jpg", src: null, audio: null, video: null },
        descricao: "A maior arara do mundo em comprimento, de plumagem azul-cobalto, símbolo do Pantanal."
    },
    {
        id: "capivara",
        titulo: "Capivara",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/capivara.jpg", src: null, audio: null, video: null },
        descricao: "O maior roedor do mundo, que vive em grupos perto da água e aparece de parques urbanos a rios do Pantanal."
    },
    {
        id: "preguica",
        titulo: "Preguiça",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/preguica.jpg", src: null, audio: null, video: null },
        descricao: "Mamífero lento, de pelos com algas, que passa a vida nas árvores das matas brasileiras."
    },
    {
        id: "tatu-bola",
        titulo: "Tatu-bola",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/tatu-bola.jpg", src: null, audio: null, video: null },
        descricao: "Tatu da Caatinga e do Cerrado que se enrola como uma bola para se defender e inspirou o mascote da Copa de 2014."
    },
    {
        id: "peixe-boi-da-amazonia",
        titulo: "Peixe-boi-da-amazônia",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/peixe-boi-da-amazonia.jpg", src: null, audio: null, video: null },
        descricao: "Mamífero aquático de rios amazônicos, herbívoro e muito tímido, ameaçado pela caça no passado."
    },
    {
        id: "pirarucu",
        titulo: "Pirarucu",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.natureza, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/pirarucu.jpg", src: null, audio: null, video: null },
        descricao: "Um dos maiores peixes de água doce do mundo, da Amazônia, pode ter mais de dois metros e é pescado em manejos de comunidades."
    },
    {
        id: "jacare-do-pantanal",
        titulo: "Jacaré-do-pantanal",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/jacare-do-pantanal.jpg", src: null, audio: null, video: null },
        descricao: "Réptil do Pantanal, muito abundante, que domina rios, lagoas e áreas alagadas da região."
    },
    {
        id: "baleia-jubarte",
        titulo: "Baleia-jubarte",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/baleia-jubarte.jpg", src: null, audio: null, video: null },
        descricao: "Todo ano, as jubartes sobem da Antártida para o litoral da Bahia, onde nascem seus filhotes, em Abrolhos."
    },
    {
        id: "tartaruga-marinha",
        titulo: "Tartaruga-marinha",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/tartaruga-marinha.jpg", src: null, audio: null, video: null },
        descricao: "Cinco espécies de tartarugas marinhas desovam no Brasil, protegidas pelo Projeto Tamar, que nasceu na Praia do Forte (BA)."
    },
    {
        id: "sabia-laranjeira",
        titulo: "Sabiá-laranjeira",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/sabia-laranjeira.jpg", src: null, audio: null, video: null },
        descricao: "Ave-símbolo do Brasil, de canto melodioso, citada na “Canção do Exílio”, de Gonçalves Dias."
    },
    {
        id: "vitoria-regia",
        titulo: "Vitória-régia",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/vitoria-regia.jpg", src: null, audio: null, video: null },
        descricao: "Planta aquática gigante da Amazônia, de folhas redondas que aguentam peso e flores que mudam de cor."
    },
    {
        id: "ipe-amarelo",
        titulo: "Ipê-amarelo",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/ipe-amarelo.jpg", src: null, audio: null, video: null },
        descricao: "Árvore de flores amarelas, considerada a flor-símbolo do Brasil, que floresce no fim do inverno."
    },
    {
        id: "pau-brasil",
        titulo: "Pau-brasil",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/pau-brasil.jpg", src: null, audio: null, video: null },
        descricao: "Árvore da Mata Atlântica de madeira avermelhada que deu nome ao país e quase desapareceu por causa da exploração."
    },
    {
        id: "araucaria",
        titulo: "Araucária",
        tipo: "foto",
        regiao: "Sul",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/araucaria.jpg", src: null, audio: null, video: null },
        descricao: "Árvore de copa em forma de taça que produz o pinhão, a paisagem do planalto do Sul do país."
    },
    {
        id: "mandacaru",
        titulo: "Mandacaru",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/mandacaru.jpg", src: null, audio: null, video: null },
        descricao: "Cacto da Caatinga que floresce à noite e serve de alimento para o gado em tempos de seca."
    },
    {
        id: "buriti",
        titulo: "Buriti",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.natureza],
        midia: { capa: "assets/imgs/biblioteca/buriti.jpg", src: null, audio: null, video: null },
        descricao: "Palmeira que forma os buritizais perto de veredas do Cerrado e fornece frutos, fibras e abrigo para fauna."
    },
    {
        id: "seringueira",
        titulo: "Seringueira",
        tipo: "foto",
        regiao: "Norte",
        estado: "AC",
        categorias: [CAT.natureza, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/seringueira.jpg", src: null, audio: null, video: null },
        descricao: "Árvore da Amazônia da qual se extrai o látex e que sustentou o ciclo da borracha e a vida dos seringueiros do Acre."
    },

    // ---------- PESSOAS (23) ----------
    {
        id: "santos-dumont",
        titulo: "Santos Dumont",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/santos-dumont.jpg", src: null, audio: null, video: null },
        descricao: "Inventor mineiro, pioneiro da aviação, que voou com o 14-Bis em Paris, em 1906."
    },
    {
        id: "carlos-marighella",
        titulo: "Carlos Marighella",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/carlos-marighella.jpg", src: null, audio: null, video: null },
        descricao: "Político e escritor baiano, que atuou contra a ditadura militar e foi morto em 1969, em São Paulo."
    },
    {
        id: "leonel-brizola",
        titulo: "Leonel Brizola",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/leonel-brizola.jpg", src: null, audio: null, video: null },
        descricao: "Político gaúcho, governador do Rio Grande do Sul e do Rio de Janeiro, líder trabalhista e defensor do ensino em tempo integral."
    },
    {
        id: "luiz-carlos-prestes",
        titulo: "Luiz Carlos Prestes",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/luiz-carlos-prestes.jpg", src: null, audio: null, video: null },
        descricao: "Líder da Coluna Prestes e dirigente do Partido Comunista, figura marcante da política no século XX."
    },
    {
        id: "machado-de-assis",
        titulo: "Machado de Assis",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.pessoas, CAT.afro, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/machado-de-assis.jpg", src: null, audio: null, video: null },
        descricao: "Fundador da Academia Brasileira de Letras, escreveu romances, contos e poemas e é um dos maiores nomes da literatura em português."
    },
    {
        id: "carolina-maria-de-jesus",
        titulo: "Carolina Maria de Jesus",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.pessoas, CAT.afro, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/carolina-maria-de-jesus.jpg", src: null, audio: null, video: null },
        descricao: "Escritora de Sacramento (MG) que catava papel em São Paulo e virou autora com “Quarto de Despejo”."
    },
    {
        id: "zumbi-dos-palmares",
        titulo: "Zumbi dos Palmares",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/zumbi-dos-palmares.jpg", src: null, audio: null, video: null },
        descricao: "Líder do Quilombo dos Palmares, na Serra da Barriga (AL), símbolo da resistência negra à escravidão."
    },
    {
        id: "luiz-gama",
        titulo: "Luiz Gama",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/luiz-gama.jpg", src: null, audio: null, video: null },
        descricao: "Poeta e advogado nascido em Salvador, que defendeu a libertação de mais de 500 pessoas escravizadas na Justiça."
    },
    {
        id: "lelia-gonzalez",
        titulo: "Lélia Gonzalez",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/lelia-gonzalez.jpg", src: null, audio: null, video: null },
        descricao: "Filósofa, antropóloga e ativista do movimento negro e feminista, que criou o termo “amefricanidade”."
    },
    {
        id: "abdias-nascimento",
        titulo: "Abdias Nascimento",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/abdias-nascimento.jpg", src: null, audio: null, video: null },
        descricao: "Ator, poeta, artista e político, fundou o Teatro Experimental do Negro, em 1944."
    },
    {
        id: "marielle-franco",
        titulo: "Marielle Franco",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/marielle-franco.jpg", src: null, audio: null, video: null },
        descricao: "Vereadora do Rio de Janeiro, socióloga criada na favela da Maré, assassinada em 2018."
    },
    {
        id: "chico-mendes",
        titulo: "Chico Mendes",
        tipo: "foto",
        regiao: "Norte",
        estado: "AC",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/chico-mendes.jpg", src: null, audio: null, video: null },
        descricao: "Seringueiro e sindicalista do Acre, líder da defesa da floresta amazônica, assassinado em 1988."
    },
    {
        id: "raoni-metuktire",
        titulo: "Raoni Metuktire",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.pessoas, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/raoni-metuktire.jpg", src: null, audio: null, video: null },
        descricao: "Cacique do povo Kayapó, uma das vozes mais conhecidas na defesa dos povos indígenas e da floresta."
    },
    {
        id: "davi-kopenawa",
        titulo: "Davi Kopenawa",
        tipo: "foto",
        regiao: "Norte",
        estado: null,
        categorias: [CAT.pessoas, CAT.indigenas, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/davi-kopenawa.jpg", src: null, audio: null, video: null },
        descricao: "Xamã e porta-voz do povo Yanomami, autor de “A Queda do Céu”."
    },
    {
        id: "ailton-krenak",
        titulo: "Ailton Krenak",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.pessoas, CAT.indigenas, CAT.artes],
        midia: { capa: "assets/imgs/biblioteca/ailton-krenak.jpg", src: null, audio: null, video: null },
        descricao: "Líder indígena, filósofo e escritor, primeiro indígena a ocupar uma cadeira na Academia Brasileira de Letras."
    },
    {
        id: "marta",
        titulo: "Marta",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "AL",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/marta.jpg", src: null, audio: null, video: null },
        descricao: "Jogadora de futebol de Dois Riachos (AL), seis vezes eleita a melhor do mundo."
    },
    {
        id: "pele",
        titulo: "Pelé",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.pessoas, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/pele.jpg", src: null, audio: null, video: null },
        descricao: "Edson Arantes do Nascimento, nascido em Três Corações (MG), foi tricampeão mundial e mais conhecido como o Rei do Futebol."
    },
    {
        id: "candido-rondon",
        titulo: "Cândido Rondon",
        tipo: "foto",
        regiao: "Centro-Oeste",
        estado: "MT",
        categorias: [CAT.pessoas, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/candido-rondon.jpg", src: null, audio: null, video: null },
        descricao: "Marechal e sertanista, mapeou o interior do Brasil e criou o órgão de proteção aos povos indígenas."
    },
    {
        id: "lampiao",
        titulo: "Lampião",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "PE",
        categorias: [CAT.pessoas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/lampiao.jpg", src: null, audio: null, video: null },
        descricao: "Virgulino Ferreira da Silva, o Rei do Cangaço, que percorreu o sertão nordestino nos anos 1920 e 1930."
    },
    {
        id: "padre-cicero",
        titulo: "Padre Cícero",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "CE",
        categorias: [CAT.pessoas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/padre-cicero.jpg", src: null, audio: null, video: null },
        descricao: "Sacerdote de Juazeiro do Norte, venerado por milhões de romeiros do Nordeste."
    },
    {
        id: "mestre-bimba",
        titulo: "Mestre Bimba",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.pessoas, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/mestre-bimba.jpg", src: null, audio: null, video: null },
        descricao: "Manoel dos Reis Machado criou a Capoeira Regional e abriu a primeira academia da modalidade, em Salvador."
    },
    {
        id: "mestre-pastinha",
        titulo: "Mestre Pastinha",
        tipo: "foto",
        regiao: "Nordeste",
        estado: "BA",
        categorias: [CAT.pessoas, CAT.afro, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/mestre-pastinha.jpg", src: null, audio: null, video: null },
        descricao: "Vicente Ferreira Pastinha foi mestre da Capoeira Angola e fundou o Centro Esportivo de Capoeira Angola, em Salvador."
    },
    {
        id: "dom-pedro-ii",
        titulo: "Dom Pedro II",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/biblioteca/dom-pedro-ii.jpg", src: null, audio: null, video: null },
        descricao: "Segundo e último imperador do Brasil, reinou por 49 anos e foi grande incentivador das ciências e das artes."
    },

    // ---------- LÍNGUA (12) ----------
    {
        id: "nheengatu",
        titulo: "Nheengatu",
        tipo: "foto",
        regiao: "Norte",
        estado: "AM",
        categorias: [CAT.lingua, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/nheengatu.jpg", src: null, audio: null, video: null },
        descricao: "A “língua boa” é de origem tupi e é co-oficial em São Gabriel da Cachoeira, no Amazonas, junto de outras línguas indígenas."
    },
    {
        id: "libras",
        titulo: "Libras",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.lingua],
        midia: { capa: "assets/imgs/biblioteca/libras.jpg", src: null, audio: null, video: null },
        descricao: "Língua Brasileira de Sinais, reconhecida por lei em 2002 e usada por pessoas surdas em todo o país."
    },
    {
        id: "palavras-de-origem-tupi",
        titulo: "Palavras de origem tupi",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.lingua, CAT.indigenas],
        midia: { capa: "assets/imgs/biblioteca/palavras-de-origem-tupi.jpg", src: null, audio: null, video: null },
        descricao: "Abacaxi, jacaré, Ipanema, Tijuca, mandioca: centenas de palavras e nomes de lugares do português vêm do tupi."
    },
    {
        id: "palavras-de-origem-africana",
        titulo: "Palavras de origem africana",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.lingua, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/palavras-de-origem-africana.jpg", src: null, audio: null, video: null },
        descricao: "Samba, cafuné, moleque, bunda, quitanda, caçula e outras palavras brasileiras vêm de línguas bantas e iorubás."
    },
    {
        id: "pajuba",
        titulo: "Pajubá",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.lingua, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/pajuba.jpg", src: null, audio: null, video: null },
        descricao: "Vocabulário nascido nos terreiros e na comunidade LGBTQIA+, de palavras do iorubá, como “mona”, “aqué” e “neca”."
    },
    {
        id: "talian",
        titulo: "Talian",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.lingua, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/talian.jpg", src: null, audio: null, video: null },
        descricao: "Língua vêneta falada por descendentes de italianos, reconhecida como patrimônio imaterial do Brasil."
    },
    {
        id: "hunsruckisch",
        titulo: "Hunsrückisch",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.lingua, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/hunsruckisch.jpg", src: null, audio: null, video: null },
        descricao: "Variedade de alemão falada por descendentes de imigrantes, no Rio Grande do Sul e em Santa Catarina."
    },
    {
        id: "pomerano",
        titulo: "Pomerano",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "ES",
        categorias: [CAT.lingua, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pomerano.jpg", src: null, audio: null, video: null },
        descricao: "Língua de imigrantes pomeranos, ainda falada no interior do Espírito Santo e no Sul."
    },
    {
        id: "sotaque-nordestino",
        titulo: "Sotaque nordestino",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.lingua],
        midia: { capa: "assets/imgs/biblioteca/sotaque-nordestino.jpg", src: null, audio: null, video: null },
        descricao: "O jeito de falar do Nordeste tem vários “sotaques”, entre eles o cearense, o baiano e o pernambucano."
    },
    {
        id: "bah-e-tche-gauchos",
        titulo: "“Bah” e “tchê” gaúchos",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.lingua],
        midia: { capa: "assets/imgs/biblioteca/bah-e-tche-gauchos.jpg", src: null, audio: null, video: null },
        descricao: "Interjeições e jeitos gaúchos de falar, que entram em frases como “bah, tchê, que barbaridade”."
    },
    {
        id: "uai-mineiro",
        titulo: "“Uai” mineiro",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.lingua],
        midia: { capa: "assets/imgs/biblioteca/uai-mineiro.jpg", src: null, audio: null, video: null },
        descricao: "Interjeição que expressa surpresa ou dúvida, símbolo do jeito de falar mineiro."
    },
    {
        id: "oxente",
        titulo: "“Oxente” nordestino",
        tipo: "foto",
        regiao: "Nordeste",
        estado: null,
        categorias: [CAT.lingua, CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/oxente.jpg", src: null, audio: null, video: null },
        descricao: "Expressão de surpresa comum no Nordeste, encurtada de “ô, gente”, que vira meme em outras regiões."
    },

    // ---------- JOGOS (10) ----------
    {
        id: "fobia-st-dinfna-hotel",
        titulo: "Fobia – St. Dinfna Hotel",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos],
        midia: { capa: "assets/imgs/biblioteca/fobia-st-dinfna-hotel.jpg", src: null, audio: null, video: null },
        descricao: "Jogo brasileiro de terror e sobrevivência, lançado em 2022, ambientado em um hotel assombrado."
    },
    {
        id: "horizon-chase-turbo",
        titulo: "Horizon Chase Turbo",
        tipo: "foto",
        regiao: "Sul",
        estado: "RS",
        categorias: [CAT.jogos],
        midia: { capa: "assets/imgs/biblioteca/horizon-chase-turbo.jpg", src: null, audio: null, video: null },
        descricao: "Jogo de corrida brasileiro, do estúdio gaúcho Aquiris, que lembra os jogos dos anos 90."
    },
    {
        id: "dandara",
        titulo: "Dandara",
        tipo: "foto",
        regiao: "Sudeste",
        estado: "MG",
        categorias: [CAT.jogos, CAT.afro],
        midia: { capa: "assets/imgs/biblioteca/dandara.jpg", src: null, audio: null, video: null },
        descricao: "Jogo brasileiro de plataforma e exploração, inspirado na guerreira Dandara dos Palmares, do estúdio Long Hat House."
    },
    {
        id: "chroma-squad",
        titulo: "Chroma Squad",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos],
        midia: { capa: "assets/imgs/biblioteca/chroma-squad.jpg", src: null, audio: null, video: null },
        descricao: "Jogo de estratégia brasileiro em que você comanda uma equipe de heróis de seriado, do estúdio Behold Studios."
    },
    {
        id: "peteca",
        titulo: "Peteca",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.indigenas, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/peteca.jpg", src: null, audio: null, video: null },
        descricao: "Jogo de origem indígena, em que se rebate uma peteca de penas com a mão, hoje esporte organizado."
    },
    {
        id: "pipa",
        titulo: "Pipa",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/pipa.jpg", src: null, audio: null, video: null },
        descricao: "Papagaio ou pipa, brinquedo de papel e linha que enche o céu das cidades e das praias."
    },
    {
        id: "bolinha-de-gude",
        titulo: "Bolinha de gude",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/bolinha-de-gude.jpg", src: null, audio: null, video: null },
        descricao: "Brincadeira de rua com bolinhas de vidro, as bolinhas de gude, também chamadas de “bola de vidro” ou “burca”."
    },
    {
        id: "truco",
        titulo: "Truco",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/truco.jpg", src: null, audio: null, video: null },
        descricao: "Jogo de cartas de blefe, muito popular no Brasil, com gritos de “truco!” e baralho de 40 cartas."
    },
    {
        id: "amarelinha",
        titulo: "Amarelinha",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/amarelinha.jpg", src: null, audio: null, video: null },
        descricao: "Brincadeira de pular em quadrados riscados no chão, jogando uma pedrinha, a mais conhecida das brincadeiras de rua."
    },
    {
        id: "piao",
        titulo: "Pião",
        tipo: "foto",
        regiao: null,
        estado: null,
        categorias: [CAT.jogos, CAT.tradicoes],
        midia: { capa: "assets/imgs/biblioteca/piao.jpg", src: null, audio: null, video: null },
        descricao: "Brinquedo de madeira que gira com um cordão, comum nas brincadeiras de rua do país."
    },

    // ---------- MEMES (4) ----------
    {
        id: "cadeirada-do-datena",
        titulo: "Cadeirada do Datena",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/cadeirada-do-datena.jpg", src: null, audio: null, video: null },
        descricao: "Durante o debate da TV Cultura, em 2024, o candidato José Luiz Datena golpeou outro candidato com uma cadeira, e o episódio virou meme em poucas horas."
    },
    {
        id: "nazare-confusa",
        titulo: "Nazaré Confusa",
        tipo: "video",
        regiao: "Sudeste",
        estado: "RJ",
        categorias: [CAT.memes],
        midia: { capa: "https://s2-g1.glbimg.com/qB0vN4b2o54s31SSlbaBy6tOshY=/280x0:600x201/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2018/W/H/DhBMAwTmutuvPLaqdZJw/nazare.png", src: null, audio: null, video: "https://www.youtube.com/watch?v=X5Rqn8Js7Lc" },
        descricao: "Cena de Renata Sorrah como Nazaré, em Senhora do Destino, com fórmulas matemáticas flutuando na tela, usada para mostrar confusão."
    },
    {
        id: "errou-do-faustao",
        titulo: "“Errou!” do Faustão",
        tipo: "video",
        regiao: "Sudeste",
        estado: "SP",
        categorias: [CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/errou-do-faustao.jpg", src: null, audio: null, video: null },
        descricao: "O bordão do apresentador Fausto Silva, usado em programas de domingo na TV Globo, virou resposta pronta na internet."
    },
    {
        id: "cala-a-boca-galvao",
        titulo: "“Cala a boca, Galvão”",
        tipo: "video",
        regiao: null,
        estado: null,
        categorias: [CAT.memes],
        midia: { capa: "assets/imgs/biblioteca/cala-a-boca-galvao.jpg", src: null, audio: null, video: null },
        descricao: "Frase que viralizou na Copa do Mundo de 2010, quando internautas brincaram com a narração de Galvão Bueno."
    },
    {
    id: "guibra",
        titulo: "Guilherme Henrique Braga Carvalho",
        tipo: "foto",
        regiao: "sudeste",
        estado: "SP",
        categorias: [CAT.pessoas],
        midia: { capa: "assets/imgs/guibra.png", src: "assets/imgs/guibracont1.jpeg", audio: null, video: null },
        descricao: "Guilherme Henrique Braga Carvalho é um estudante e destaque olímpico da rede municipal de ensino de Caraguatatuba (SP), representando a EMEF Professora Maria Aparecida de Carvalho. Bicampeão nacional com Medalha de Ouro na OBMEP (2023 e 2025) e medalhista de Prata (2024), também integra o Programa de Iniciação Científica Jr. (PIC/CNPq).."
    }
];
