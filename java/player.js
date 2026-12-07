// ============================================================
// player.js — modal de áudio (canto inferior direito; só existe com áudio na lista e some perto do banner — ver tema.css)
//
// Toca a "lista de áudio" (window.BP.listaAudio), que é alimentada pelo botão
// "Adicionar à lista de áudio" do visualizador. Continua tocando enquanto a
// pessoa navega.
//
// O que toca vem do próprio item (biblioteca.js):
//   áudio .. midia.audio ou midia.src
//   vídeo .. midia.audio (faixa separada) ou, se não houver, o som de midia.video / midia.src
// Links do YouTube ainda não tocam aqui (só no visualizador).
//
// O botão no topo do card oculta o player numa caixa pequena (só título e disco).
// A cor do disco acompanha a região do conteúdo que está tocando.
//
// Com a biblioteca ou os salvos abertos, fica translúcido para não atrapalhar a leitura
// e volta ao normal ao passar o mouse (ou ao focar com o teclado).
//
// depende de: comum.js (window.BP) e do evento "modal:mudou" (modal.js)
// ============================================================
(() => {
    const { icone, esc, ROTULOS, FOCO, listaAudio, youtubeId, corDe, regiaoNome } = window.BP;
    const t = window.I18N.t;

    // ---------- estrutura ----------
    const COR_PADRAO = '#e11d2a';

    const vinil = (cor, extra = '') => `
        <svg viewBox="0 0 100 100" aria-hidden="true" class="size-14 ${extra}">
            <circle cx="50" cy="50" r="48" fill="#111"/>
            <circle cx="50" cy="50" r="38" fill="none" stroke="#333" stroke-width="2"/>
            <circle cx="50" cy="50" r="28" fill="none" stroke="#333" stroke-width="2"/>
            <circle cx="50" cy="50" r="16" fill="${cor}"/>
            <circle cx="50" cy="50" r="3.5" fill="#f5f5f4"/>
            <path d="M50 9a41 41 0 0 1 35 19" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
        </svg>`;

    // nome = chave do i18n.js; "fixo" = o texto muda sozinho (ex.: tocar/pausar), então fica fora do data-i18n-aria
    const botaoControle = (id, nome, tamanho, estilo, fixo = true) => `
        <button type="button" id="${id}" aria-label="${t(nome)}"${fixo ? ` data-i18n-aria="${nome}"` : ''}
            class="grid ${tamanho} place-items-center rounded-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${estilo} ${FOCO}"></button>`;

    const raiz = document.createElement('aside');
    raiz.id = 'player-audio';
    raiz.setAttribute('aria-label', t('pl.aria'));
    raiz.setAttribute('data-i18n-aria', 'pl.aria');
    raiz.className = 'fixed right-3 bottom-3 z-10 w-72 rounded-3xl bg-white p-3 text-stone-900 shadow-2xl';
    raiz.innerHTML = `
        <button type="button" id="pa-minimizar" aria-expanded="true" aria-label="${t('pl.ocultar')}"
            class="absolute -top-3 left-1/2 grid h-6 w-10 -translate-x-1/2 place-items-center rounded-full bg-white text-stone-700 shadow-md cursor-pointer hover:bg-stone-100 ${FOCO}">
            <span id="pa-min-seta" class="rotate-180">${icone('seta', 'size-4')}</span>
        </button>

        <div class="flex items-center gap-3">
            <div class="min-w-0 flex-1">
                <p id="pa-titulo" class="truncate font-bold"></p>
                <p id="pa-sub" class="truncate text-xs"></p>
            </div>
            <div id="pa-disco" class="grid size-16 shrink-0 place-items-center rounded-xl bg-red-500 transition-colors duration-300"></div>
        </div>

        <div id="pa-corpo">
        <input type="range" id="pa-progresso" min="0" max="1000" value="0" aria-label="${t('pl.progresso')}" data-i18n-aria="pl.progresso"
            class="mt-3 w-full cursor-pointer accent-red-500 disabled:cursor-not-allowed">
        <div class="flex justify-between text-[11px] text-stone-500">
            <span id="pa-atual">0:00</span><span id="pa-total">0:00</span>
        </div>

        <div class="mt-1 flex items-center justify-center gap-3">
            ${botaoControle('pa-anterior', 'pl.anterior', 'size-10', 'hover:bg-stone-100')}
            ${botaoControle('pa-tocar', 'pl.tocar', 'size-12', 'bg-stone-900 text-white hover:bg-black', false)}
            ${botaoControle('pa-proximo', 'pl.proxima', 'size-10', 'hover:bg-stone-100')}
        </div>

        <button type="button" id="pa-abrir" aria-expanded="false" aria-controls="pa-lista"
            class="mt-2 flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-sm font-semibold cursor-pointer hover:bg-stone-100 ${FOCO}">
            <span id="pa-contagem"></span>
            <span id="pa-seta" class="rotate-180">${icone('seta', 'size-4')}</span>
        </button>
        <ul id="pa-lista" class="mt-1 hidden max-h-44 overflow-y-auto"></ul>
        </div>`;
    document.body.appendChild(raiz);

    const $ = (id) => raiz.querySelector(`#${id}`);
    const elTitulo = $('pa-titulo'), elSub = $('pa-sub'), elDisco = $('pa-disco');
    const elProgresso = $('pa-progresso'), elAtual = $('pa-atual'), elTotal = $('pa-total');
    const btnAnterior = $('pa-anterior'), btnTocar = $('pa-tocar'), btnProximo = $('pa-proximo');
    const elCorpo = $('pa-corpo'), btnMin = $('pa-minimizar'), elMinSeta = $('pa-min-seta');
    const btnAbrir = $('pa-abrir'), elContagem = $('pa-contagem'), elSeta = $('pa-seta'), elLista = $('pa-lista');

    // ---------- estado ----------
    const audio = new Audio();
    audio.preload = 'metadata';

    let fila = [];          // itens da lista de áudio
    let idx = -1;           // faixa atual (índice em fila)
    let tocando = false;
    let aviso = '';

    const atual = () => fila[idx] || null;

    function fonteDe(item) {
        const m = item.midia || {};
        const src = item.tipo === 'video' ? (m.audio || m.video || m.src) : (m.audio || m.src);
        if (!src) return { erro: 'pl.semArquivo' };          // o erro guarda a chave do texto (traduzida em desenhar)
        if (youtubeId(src)) return { erro: 'pl.youtube' };
        return { src };
    }

    const formatar = (s) => {
        if (!Number.isFinite(s)) return '0:00';
        const m = Math.floor(s / 60);
        return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    };

    // ---------- desenho ----------
    function desenharProgresso() {
        const d = audio.duration;
        elAtual.textContent = formatar(audio.currentTime);
        elTotal.textContent = formatar(d);
        elProgresso.value = Number.isFinite(d) && d > 0 ? Math.round((audio.currentTime / d) * 1000) : 0;
    }

    function desenharLista() {
        const aberta = btnAbrir.getAttribute('aria-expanded') === 'true';
        elLista.classList.toggle('hidden', !aberta);
        elSeta.classList.toggle('rotate-180', !aberta);
        if (!aberta) return;

        elLista.innerHTML = fila.length
            ? fila.map((item, i) => `
                <li class="flex items-center gap-1 rounded-lg ${i === idx ? 'bg-stone-100' : ''}">
                    <button type="button" data-faixa="${i}" class="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 text-left cursor-pointer hover:bg-stone-100 ${FOCO}">
                        ${item.midia && item.midia.capa
                            ? `<img src="${esc(item.midia.capa)}" alt="" class="size-8 shrink-0 rounded-md object-cover">`
                            : `<span class="grid size-8 shrink-0 place-items-center rounded-md text-black/40" style="background:${COR_PROVISORIA}">${icone(item.tipo, 'size-4')}</span>`}
                        <span class="min-w-0">
                            <span class="block truncate text-sm font-semibold">${esc(item.titulo)}</span>
                            <span class="block truncate text-[11px] text-stone-500">${ROTULOS[item.tipo]} · ${esc(regiaoNome(item))}</span>
                        </span>
                    </button>
                    <button type="button" data-remover="${esc(item.id)}" aria-label="${esc(t('pl.remover', { x: item.titulo }))}"
                        class="grid size-7 shrink-0 place-items-center rounded-full cursor-pointer hover:bg-stone-200 ${FOCO}">${icone('fechar', 'size-3.5')}</button>
                </li>`).join('')
            : `<li class="px-2 py-3 text-sm text-stone-500">${t('pl.vazia')}</li>`;
    }

    function desenhar() {
        const item = atual();
        const vazio = fila.length === 0;

        elTitulo.textContent = item ? item.titulo : t('pl.nenhum');
        elSub.className = `truncate text-xs ${aviso ? 'text-red-600' : 'text-stone-500'}`;
        elSub.textContent = aviso ? t(aviso)
            : (item ? `${ROTULOS[item.tipo]} · ${regiaoNome(item)}` : t('pl.adicione'));

        const cor = (item && corDe(item)) || COR_PADRAO;
        elDisco.style.background = cor;
        elDisco.innerHTML = vinil(cor, tocando ? 'motion-safe:animate-spin' : '');
        if (tocando) elDisco.firstElementChild.style.animationDuration = '4s';

        btnAnterior.innerHTML = icone('anterior', 'size-5');
        btnProximo.innerHTML = icone('proximo', 'size-5');
        btnTocar.innerHTML = icone(tocando ? 'pause' : 'play', 'size-5') ;
        btnTocar.firstElementChild.classList.toggle('fill-current', !tocando);
        btnTocar.setAttribute('aria-label', tocando ? t('pl.pausar') : t('pl.tocar'));

        btnAnterior.disabled = btnProximo.disabled = fila.length < 2;
        btnTocar.disabled = vazio;
        elProgresso.disabled = vazio;

        elContagem.textContent = t('pl.contagem', { n: fila.length });
        desenharLista();
        desenharProgresso();
    }

    // ---------- reprodução ----------
    function carregar(i) {
        audio.pause();
        tocando = false;
        idx = i;
        aviso = '';
        const item = atual();
        const f = item ? fonteDe(item) : {};
        if (f.src) {
            audio.src = f.src;
        } else {
            audio.removeAttribute('src');
            audio.load();
            aviso = f.erro || '';
        }
        desenhar();
    }

    async function tocar() {
        const item = atual();
        if (!item) return;
        const f = fonteDe(item);
        if (!f.src) {
            aviso = f.erro;
            return desenhar();
        }
        try {
            await audio.play();
            tocando = true;
            aviso = '';
        } catch (e) {
            tocando = false;
            aviso = 'pl.erroTocar';
        }
        desenhar();
    }

    function pausar() {
        audio.pause();
        tocando = false;
        desenhar();
    }

    // vai para outra faixa; se estava tocando, continua tocando
    function ir(delta) {
        if (fila.length < 2) return;
        const estavaTocando = tocando;
        carregar((idx + delta + fila.length) % fila.length);
        if (estavaTocando) tocar();
    }

    // quando a lista muda (adicionar/remover no visualizador ou aqui)
    function sincronizar() {
        const idAtual = atual() && atual().id;
        fila = listaAudio.itens();
        raiz.classList.toggle('hidden', fila.length === 0);   // só aparece com áudio na lista

        if (fila.length === 0) {
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            idx = -1;
            tocando = false;
            aviso = '';
            return desenhar();
        }
        const novo = fila.findIndex((i) => i.id === idAtual);
        if (novo >= 0) {
            idx = novo;
            desenhar();
        } else {
            carregar(Math.min(Math.max(idx, 0), fila.length - 1));   // a faixa atual saiu
        }
    }

    // ---------- ocultar / mostrar ----------
    const CHAVE_MIN = 'brasilplural:player-minimizado';

    function minimizar(sim, guardar = true) {
        elCorpo.classList.toggle('hidden', sim);
        raiz.classList.toggle('w-72', !sim);
        raiz.classList.toggle('w-64', sim);
        elMinSeta.classList.toggle('rotate-180', !sim);
        btnMin.setAttribute('aria-expanded', !sim);
        btnMin.setAttribute('aria-label', sim ? t('pl.mostrar') : t('pl.ocultar'));
        if (!guardar) return;
        try { localStorage.setItem(CHAVE_MIN, sim ? '1' : '0'); } catch (e) { /* vale só nesta visita */ }
    }

    // ---------- eventos ----------
    btnMin.addEventListener('click', () => minimizar(!elCorpo.classList.contains('hidden')));

    btnTocar.addEventListener('click', () => (tocando ? pausar() : tocar()));
    btnAnterior.addEventListener('click', () => ir(-1));
    btnProximo.addEventListener('click', () => ir(1));

    btnAbrir.addEventListener('click', () => {
        btnAbrir.setAttribute('aria-expanded', btnAbrir.getAttribute('aria-expanded') !== 'true');
        desenharLista();
    });

    elLista.addEventListener('click', (e) => {
        const remover = e.target.closest('[data-remover]');
        if (remover) return listaAudio.alternar(remover.dataset.remover);

        const faixa = e.target.closest('[data-faixa]');
        if (faixa) {
            carregar(Number(faixa.dataset.faixa));
            tocar().then(() => {
                const botao = elLista.querySelector(`[data-faixa="${faixa.dataset.faixa}"]`);
                if (botao) botao.focus();
            });
        }
    });

    elProgresso.addEventListener('input', () => {
        if (Number.isFinite(audio.duration)) audio.currentTime = (elProgresso.value / 1000) * audio.duration;
    });

    audio.addEventListener('timeupdate', desenharProgresso);
    audio.addEventListener('loadedmetadata', desenharProgresso);
    audio.addEventListener('ended', () => {
        if (idx < fila.length - 1) {
            carregar(idx + 1);
            tocar();
        } else {
            tocando = false;       // fim da lista
            desenhar();
        }
    });
    audio.addEventListener('error', () => {
        if (!audio.getAttribute('src')) return;
        tocando = false;
        aviso = 'pl.erroCarregar';
        desenhar();
    });

    document.addEventListener('lista-audio:mudou', sincronizar);

    // trocou o idioma: refaz os textos que o JS escreve (título, lista, tocar/pausar, mostrar/ocultar)
    document.addEventListener('idioma:mudou', () => {
        minimizar(elCorpo.classList.contains('hidden'), false);
        desenhar();
    });

    // translúcido só enquanto a biblioteca / salvos estão abertos
    raiz.classList.add('transition-opacity', 'duration-200');
    document.addEventListener('modal:mudou', (e) => {
        ['opacity-30', 'hover:opacity-100', 'focus-within:opacity-100']
            .forEach((classe) => raiz.classList.toggle(classe, e.detail.aberto));
    });

    let minimizadoAntes = false;
    try { minimizadoAntes = localStorage.getItem(CHAVE_MIN) === '1'; } catch (e) { /* ignora */ }
    minimizar(minimizadoAntes, false);

    sincronizar();
})();
