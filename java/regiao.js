// ============================================================
// regiao.js — cartão do estado (substitui a legenda do mapa)
// depende de: mapa.js, estados.js; escuta "recomendados:mudou" (detail.uf)
// ============================================================
(() => {
    const cartao = document.getElementById('cartao-estado');
    if (!cartao) return;

    const t = window.I18N.t;
    let ufAtual = null;       // estado mostrado agora (para refazer o cartão ao trocar o idioma)

    const vazio = () => {
        ufAtual = null;
        cartao.innerHTML = `<p class="cartao-vazio">${t('cartao.vazio')}</p>`;
    };

    function mostrar(uf) {
        ufAtual = uf;
        const e = estadosBrasil[uf];
        cartao.innerHTML = `
            <div class="cartao-foto"><span>${t('cartao.foto')}</span>
                <img src="assets/imgs/estados/${uf}.jpg" alt="${t('cartao.alt', { x: e.nome })}" loading="lazy" onerror="this.remove()"></div>
            <div class="cartao-corpo">
                <p class="cartao-regiao" style="--cor-real:${CORES_REGIAO[e.regiao]}"><i></i>${window.I18N.regiao(e.regiao)}</p>
                <h3>${e.nome}</h3>
                <p class="cartao-capital">${t('cartao.capital', { x: e.capital })}</p>
                <p>${INFO_ESTADOS[uf] || ''}</p>
            </div>`;
    }

    document.addEventListener('recomendados:mudou', (ev) => {
        if (ev.detail.origem !== 'mapa') return;
        if (ev.detail.uf) mostrar(ev.detail.uf); else vazio();
    });
    // trocou o idioma: refaz o cartão
    document.addEventListener('idioma:mudou', () => { if (ufAtual) mostrar(ufAtual); else vazio(); });
    vazio();
})();
