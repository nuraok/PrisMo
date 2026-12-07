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
];
