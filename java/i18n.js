// ============================================================
// i18n.js — idiomas do site (Português do Brasil e English)
// carregar logo depois de configb.js (lê window.CONFIG)
//
// Como funciona:
//   • DIC guarda cada texto nos dois idiomas, por chave ("nav.mapa").
//   • No HTML (ou em qualquer template de JS), marque o elemento:
//        data-i18n="chave"        troca o texto
//        data-i18n-aria="chave"   troca o aria-label
//        data-i18n-ph="chave"     troca o placeholder
//        data-i18n-title="chave"  troca o title
//     Elementos criados depois também são traduzidos (MutationObserver).
//     Textos com variáveis: data-i18n-vars='{"n":3}'.
//   • No JS: I18N.t('chave', { n: 3 }) devolve o texto no idioma atual.
//   • I18N.regiao('Norte'), I18N.cat('Música') traduzem nomes que vêm dos dados
//     (os dados continuam em português; só a exibição muda).
//   • I18N.campo(item, 'descricao') usa item.descricao_en quando existir (inglês) e,
//     se não houver, o texto em português.
//   • Quando o idioma muda: atributo lang do <html> (configb.js), todos os data-i18n são
//     refeitos e o evento "idioma:mudou" avisa os scripts que desenham telas por conta própria.
// Para um novo idioma: acrescente-o em IDIOMAS (aqui) e em CAMPOS.idioma (configb.js)
// e copie as chaves de DIC['en'].
// ============================================================
(() => {
    const PADRAO = 'pt-BR';
    const IDIOMAS = ['pt-BR', 'en'];

    const DIC = {
        'pt-BR': {
            'doc.titulo': 'Prismo — PAB, Projeto Acervo Brasileiro',
            'nav.aria': 'Seções do portal',
            'nav.mapa': 'Mapa', 'nav.biblioteca': 'Biblioteca', 'nav.salvos': 'Salvos',
            'nav.noticias': 'Notícias', 'nav.sites': 'Sites',

            'hero.aria': 'Apresentação',
            'hero.sub': 'Projeto Acervo Brasileiro',
            'hero.frase': 'Explore, descubra e libere a criatividade',
            'mapa.titulo': 'Mapa',
            'rodape': 'Prismo — PAB, Projeto Acervo Brasileiro · versão beta.',

            'cartao.vazio': 'Escolha um estado no mapa para conhecer a região e ver os conteúdos dele.',
            'cartao.foto': 'foto em breve',
            'cartao.alt': 'Foto de {x}',
            'cartao.capital': 'Capital: {x}',

            'noticias.titulo': 'Notícias', 'noticias.mais': 'Ver mais notícias', 'noticias.ler': 'Ler a notícia',
            'sites.titulo': 'Sites', 'sites.aria': 'Sites recomendados',
            'sites.ant': 'Site anterior', 'sites.prox': 'Próximo site',
            'sites.ir': 'Ir para {x}', 'sites.abrir': 'Abrir {x}',

            'busca.ph': 'Buscar no portal',
            'busca.ph.salvos': 'Buscar nos salvos',
            'busca.ph.biblioteca': 'Buscar na biblioteca',
            'busca.aria': 'Buscar no portal por título, tipo, região ou categoria',
            'busca.sugestoes': 'Sugestões',
            'busca.resultados': 'Resultados',
            'busca.todosTipo': 'Todos: {tipo}',
            'busca.limpar': 'Limpar seleção',
            'busca.verBiblioteca': 'Ver toda a biblioteca',
            'busca.verTodos': 'Ver todos os {n} resultados',
            'busca.nada': 'Nada encontrado para “{q}”.',
            'rec.titulo': 'Recomendados',
            'rec.para': 'Recomendados para {estado}',
            'rec.vazio': 'Ainda não há conteúdo de {estado}. Mostrando {regiao} e outros destaques',

            'modal.fechar': 'Fechar',
            'filtro.tipo': 'Filtrar por tipo', 'filtro.cat': 'Filtrar por categoria',
            'filtro.tipos': 'Todos os tipos', 'filtro.cats': 'Todas as categorias',
            'salvar': 'Salvar', 'remSalvo': 'Remover dos salvos',
            'vazio.biblioteca': 'Nenhum conteúdo encontrado.',
            'vazio.salvosBusca': 'Nenhum item salvo combina com a busca.',
            'vazio.salvos': 'Você ainda não salvou nada. Abra a biblioteca e toque no marcador de um conteúdo para guardá-lo aqui.',

            'vis.anterior': 'Conteúdo anterior', 'vis.proximo': 'Próximo conteúdo',
            'vis.semFoto': 'Imagem ainda não adicionada.',
            'vis.semVideo': 'Vídeo ainda não adicionado.',
            'vis.semAudio': 'Áudio ainda não adicionado.',
            'vis.salvo': 'Salvo',
            'vis.addLista': 'Adicionar à lista de áudio', 'vis.remLista': 'Remover da lista de áudio',
            'vis.itens.um': '1 item na lista de áudio', 'vis.itens.n': '{n} itens na lista de áudio',

            'pl.aria': 'Lista de áudio',
            'pl.ocultar': 'Ocultar o player', 'pl.mostrar': 'Mostrar o player',
            'pl.progresso': 'Progresso da faixa',
            'pl.anterior': 'Faixa anterior', 'pl.proxima': 'Próxima faixa',
            'pl.tocar': 'Tocar', 'pl.pausar': 'Pausar',
            'pl.contagem': 'Lista de áudio ({n})',
            'pl.remover': 'Remover {x} da lista',
            'pl.vazia': 'A lista está vazia.',
            'pl.nenhum': 'Nenhum áudio na lista',
            'pl.adicione': 'Adicione vídeos e áudios pelo visualizador',
            'pl.semArquivo': 'Este conteúdo ainda não tem arquivo de áudio.',
            'pl.youtube': 'Links do YouTube só tocam no visualizador por enquanto.',
            'pl.erroTocar': 'Não foi possível tocar este arquivo.',
            'pl.erroCarregar': 'Não foi possível carregar este arquivo.',

            'cfg.aria': 'Configurações',
            'cfg.leng': 'Idioma', 'cfg.colormode': 'Tema', 'cfg.acess': 'Acessibilidade',
            'cfg.idioma': 'Idioma', 'cfg.tema': 'Tema', 'cfg.texto': 'Tamanho do texto',
            'cfg.contraste': 'Contraste', 'cfg.movimento': 'Animações',
            'cfg.tema.claro': 'Claro', 'cfg.tema.escuro': 'Escuro', 'cfg.tema.sistema': 'Do sistema',
            'cfg.texto.normal': 'Padrão', 'cfg.texto.grande': 'Grande', 'cfg.texto.maior': 'Muito grande',
            'cfg.contraste.normal': 'Padrão', 'cfg.contraste.alto': 'Alto contraste',
            'cfg.movimento.normal': 'Padrão', 'cfg.movimento.reduzido': 'Reduzidas',

            'tipo.foto': 'Foto', 'tipo.video': 'Vídeo', 'tipo.audio': 'Áudio',

            'regiao.Norte': 'Norte', 'regiao.Nordeste': 'Nordeste', 'regiao.Centro-Oeste': 'Centro-Oeste',
            'regiao.Sudeste': 'Sudeste', 'regiao.Sul': 'Sul', 'regiao.Brasil': 'Brasil'
        },

        'en': {
            'doc.titulo': 'Prismo — PAB, Brazilian Archive Project',
            'nav.aria': 'Portal sections',
            'nav.mapa': 'Map', 'nav.biblioteca': 'Library', 'nav.salvos': 'Saved',
            'nav.noticias': 'News', 'nav.sites': 'Sites',

            'hero.aria': 'Introduction',
            'hero.sub': 'Brazilian Archive Project',
            'hero.frase': 'Explore, discover and unleash creativity',
            'mapa.titulo': 'Map',
            'rodape': 'Prismo — PAB, Brazilian Archive Project · beta version.',

            'cartao.vazio': 'Pick a state on the map to learn about its region and see its content.',
            'cartao.foto': 'photo coming soon',
            'cartao.alt': 'Photo of {x}',
            'cartao.capital': 'Capital: {x}',

            'noticias.titulo': 'News', 'noticias.mais': 'Show more news', 'noticias.ler': 'Read the story',
            'sites.titulo': 'Sites', 'sites.aria': 'Recommended sites',
            'sites.ant': 'Previous site', 'sites.prox': 'Next site',
            'sites.ir': 'Go to {x}', 'sites.abrir': 'Open {x}',

            'busca.ph': 'Search the portal',
            'busca.ph.salvos': 'Search saved items',
            'busca.ph.biblioteca': 'Search the library',
            'busca.aria': 'Search the portal by title, type, region or category',
            'busca.sugestoes': 'Suggestions',
            'busca.resultados': 'Results',
            'busca.todosTipo': 'All: {tipo}',
            'busca.limpar': 'Clear selection',
            'busca.verBiblioteca': 'See the whole library',
            'busca.verTodos': 'See all {n} results',
            'busca.nada': 'Nothing found for “{q}”.',
            'rec.titulo': 'Recommended',
            'rec.para': 'Recommended for {estado}',
            'rec.vazio': 'There is no content from {estado} yet. Showing {regiao} and other highlights',

            'modal.fechar': 'Close',
            'filtro.tipo': 'Filter by type', 'filtro.cat': 'Filter by category',
            'filtro.tipos': 'All types', 'filtro.cats': 'All categories',
            'salvar': 'Save', 'remSalvo': 'Remove from saved',
            'vazio.biblioteca': 'No content found.',
            'vazio.salvosBusca': 'No saved item matches your search.',
            'vazio.salvos': 'You haven’t saved anything yet. Open the library and tap the bookmark on any item to keep it here.',

            'vis.anterior': 'Previous item', 'vis.proximo': 'Next item',
            'vis.semFoto': 'Image not added yet.',
            'vis.semVideo': 'Video not added yet.',
            'vis.semAudio': 'Audio not added yet.',
            'vis.salvo': 'Saved',
            'vis.addLista': 'Add to audio list', 'vis.remLista': 'Remove from audio list',
            'vis.itens.um': '1 item in the audio list', 'vis.itens.n': '{n} items in the audio list',

            'pl.aria': 'Audio list',
            'pl.ocultar': 'Hide the player', 'pl.mostrar': 'Show the player',
            'pl.progresso': 'Track progress',
            'pl.anterior': 'Previous track', 'pl.proxima': 'Next track',
            'pl.tocar': 'Play', 'pl.pausar': 'Pause',
            'pl.contagem': 'Audio list ({n})',
            'pl.remover': 'Remove {x} from the list',
            'pl.vazia': 'The list is empty.',
            'pl.nenhum': 'No audio in the list',
            'pl.adicione': 'Add videos and audio from the viewer',
            'pl.semArquivo': 'This item has no audio file yet.',
            'pl.youtube': 'YouTube links only play in the viewer for now.',
            'pl.erroTocar': 'This file could not be played.',
            'pl.erroCarregar': 'This file could not be loaded.',

            'cfg.aria': 'Settings',
            'cfg.leng': 'Language', 'cfg.colormode': 'Theme', 'cfg.acess': 'Accessibility',
            'cfg.idioma': 'Language', 'cfg.tema': 'Theme', 'cfg.texto': 'Text size',
            'cfg.contraste': 'Contrast', 'cfg.movimento': 'Animations',
            'cfg.tema.claro': 'Light', 'cfg.tema.escuro': 'Dark', 'cfg.tema.sistema': 'System',
            'cfg.texto.normal': 'Default', 'cfg.texto.grande': 'Large', 'cfg.texto.maior': 'Extra large',
            'cfg.contraste.normal': 'Default', 'cfg.contraste.alto': 'High contrast',
            'cfg.movimento.normal': 'Default', 'cfg.movimento.reduzido': 'Reduced',

            'tipo.foto': 'Photo', 'tipo.video': 'Video', 'tipo.audio': 'Audio',

            'regiao.Norte': 'North', 'regiao.Nordeste': 'Northeast', 'regiao.Centro-Oeste': 'Central-West',
            'regiao.Sudeste': 'Southeast', 'regiao.Sul': 'South', 'regiao.Brasil': 'Brazil',

            // nomes das categorias (a chave é o nome em português, como está em CAT, biblioteca.js)
            'cat.Povos indígenas': 'Indigenous peoples',
            'cat.Cultura afro-brasileira': 'Afro-Brazilian culture',
            'cat.Música': 'Music',
            'cat.Culinária': 'Cuisine',
            'cat.Tradições': 'Traditions',
            'cat.Artes visuais': 'Visual arts',
            'cat.Cinema': 'Cinema',
            'cat.Moda': 'Fashion',
            'cat.Fauna e flora': 'Wildlife and plants',
            'cat.Memes': 'Memes',
            'cat.Jogos': 'Games',
            'cat.Língua': 'Language',
            'cat.Pessoas': 'People'
        }
    };

    // ---------- idioma atual ----------
    const lerIdioma = () => {
        const v = window.CONFIG && window.CONFIG.obter().idioma;
        return IDIOMAS.includes(v) ? v : PADRAO;
    };
    let atual = lerIdioma();

    // {x} -> valor
    const preencher = (texto, vars) =>
        vars ? String(texto).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : String(texto);

    // chave -> texto no idioma atual (cai no português e, por fim, na própria chave)
    function t(chave, vars) {
        const d = DIC[atual] && DIC[atual][chave];
        const texto = d !== undefined ? d : (DIC[PADRAO][chave] !== undefined ? DIC[PADRAO][chave] : chave);
        return preencher(texto, vars);
    }

    // nome vindo dos dados (região, categoria): se não houver tradução, devolve o original
    const traduzir = (prefixo, nome) => {
        const d = DIC[atual] && DIC[atual][prefixo + nome];
        return d !== undefined ? d : nome;
    };

    // ---------- HTML marcado com data-i18n* ----------
    const ATRIBUTOS = [
        ['data-i18n', (el, txt) => { el.textContent = txt; }],
        ['data-i18n-aria', (el, txt) => el.setAttribute('aria-label', txt)],
        ['data-i18n-ph', (el, txt) => { el.placeholder = txt; }],
        ['data-i18n-title', (el, txt) => el.setAttribute('title', txt)]
    ];
    const SELETOR = ATRIBUTOS.map(([a]) => `[${a}]`).join(',');

    function vars(el) {
        try { return el.dataset.i18nVars ? JSON.parse(el.dataset.i18nVars) : undefined; } catch (e) { return undefined; }
    }

    function aplicarEm(el) {
        for (const [attr, fn] of ATRIBUTOS) {
            const chave = el.getAttribute(attr);
            if (chave) fn(el, t(chave, vars(el)));
        }
    }

    function aplicar(raiz = document) {
        if (raiz.nodeType === 1 && raiz.matches(SELETOR)) aplicarEm(raiz);
        raiz.querySelectorAll(SELETOR).forEach(aplicarEm);
        if (raiz === document) document.title = t('doc.titulo');
    }

    // o que for criado depois (modais, cartões, seções) também é traduzido
    new MutationObserver((registros) => {
        for (const r of registros) {
            r.addedNodes.forEach((n) => { if (n.nodeType === 1) aplicar(n); });
        }
    }).observe(document.documentElement, { childList: true, subtree: true });

    // ---------- mudança de idioma ----------
    function mudou() {
        const novo = lerIdioma();
        if (novo === atual) return;
        atual = novo;
        aplicar();
        document.dispatchEvent(new CustomEvent('idioma:mudou', { detail: { idioma: atual } }));
    }
    document.addEventListener('config:mudou', (e) => { if (e.detail.chave === 'idioma') mudou(); });

    window.I18N = {
        t,
        idioma: () => atual,
        // código para toLocaleDateString etc.
        local: () => (atual === 'en' ? 'en-US' : 'pt-BR'),
        regiao: (nome) => traduzir('regiao.', nome),
        cat: (nome) => traduzir('cat.', nome),
        // campo de um conteúdo no idioma atual: item.descricao_en, item.titulo_en... senão o original
        campo: (item, nome) => (atual !== PADRAO && item[`${nome}_${atual}`]) || item[nome],
        aplicar
    };

    aplicar();
})();
