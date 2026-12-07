// ============================================================
// sites.js — dados do carrossel de sites (só dados, sem layout)
// ============================================================
// nome      -> aparece embaixo da imagem
// url       -> endereço do site (abre em outra aba)
// descricao -> frase curta (aparece embaixo do nome)
// imagem    -> endereço da imagem do banner (ou null: usa a cor)
// cor       -> cor do banner enquanto não há imagem
//
// Confira os endereços antes de publicar: sites de governo mudam de lugar com frequência.

const SITES = [
    {
        nome: "Ministério da Cultura",
        url: "https://www.gov.br/cultura/pt-br",
        descricao: "Portal oficial do governo federal para a cultura",
        imagem: "https://www.gov.br/cultura/pt-br/assuntos/noticias/amazonas-em-rede-formacao-e-articulacao-territorial-fortalecem-politicas-culturais-na-amazonia/copy-of-copia-de-carrossel-1.png/@@images/df3063b0-be4b-4998-9dfa-21375b742c83.png",
        cor: "#84BA21"
    },
    {
        nome: "UNESCO",
        url: "https://www.unesco.org/pt",
        descricao: "Patrimônio Mundial e Imaterial da Humanidade",
        imagem: "https://cdn.plataformamedia.com/2026/07/unesco-by-afp.webp",
        cor: "#29A5E0"
    },
    {
        nome: "IPHAN",
        url: "https://www.gov.br/iphan/pt-br",
        descricao: "Instituto do Patrimônio Histórico e Artístico Nacional",
        imagem: "https://comunitas.org.br/wp-content/uploads/2025/07/image-11.jpeg",
        cor: "#EB7A0F"
    },
    {
        nome: "Funai",
        url: "https://www.gov.br/funai/pt-br",
        descricao: "Fundação Nacional dos Povos Indígenas",
        imagem: "https://apublica.org/wp-content/uploads/2022/06/predio-funai-brasilia-20151022-001-mario-vilela-funai-divulgacao.jpg",
        cor: "#E01B1E"
    },
    {
        nome: "Fundação Cultural Palmares",
        url: "https://www.gov.br/palmares/pt-br",
        descricao: "Cultura e história afro-brasileira",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsGOMayGzRbSGJM917VM23PbevpW-hmN0yQB6fvg7vdg&s=10",
        cor: "#F5C800"
    },
    {
        nome: "Ibram",
        url: "https://www.gov.br/museus/pt-br",
        descricao: "Instituto Brasileiro de Museus",
        imagem: "https://agenciainfra.com/blog/wp-content/uploads/2026/07/Painel-Foto-Divulgacao-Ibram-1024x576.jpg",
        cor: "#7c3aed"
    }
];
