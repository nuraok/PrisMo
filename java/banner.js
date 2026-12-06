// ============================================================
// banner.js — tudo o que reage à rolagem
//   --q  (0 a 1)  quanto o banner já sumiu (texto e foto ficam transparentes; nada se mexe)
//   --p  (0 a 1)  header virando vidro — só começa depois que o banner sumiu por completo
//   --qp (0 a 1)  opacidade do player de áudio: o oposto do banner (some perto do topo)
//   --qt (0 a 1)  cor do texto do header (branco sobre a foto → cor do tema); vale 1 com a biblioteca aberta
//   <html data-banner="1"> ainda no banner (a busca do header fica escondida)
//   <html data-hero="1">   player escondido      <html data-trava="1"> rolagem da página travada
//   Também: clique no nome (logo) volta ao banner; seções entram com fade ao aparecer.
// depende de: modal.js (evento "modal:mudou"), tema.css (usa as variáveis acima)
// ============================================================
(() => {
    const raiz = document.documentElement;
    const hero = document.getElementById('inicio');
    const visualizador = document.getElementById('visualizador');
    const clamp = (n) => Math.min(1, Math.max(0, n));
    const visualizadorAberto = () => visualizador && !visualizador.classList.contains('hidden');
    let modalAberto = false, pendente = false;

    function atualizar() {
        pendente = false;
        const h = hero.offsetHeight || 1, y = window.scrollY;
        const q = clamp(y / (h * 0.5));
        const p = modalAberto ? 1 : clamp((y - h * 0.5) / (h * 0.2));   // com a biblioteca aberta o header já é vidro
        const qp = modalAberto ? 1 : q;                                  // ...e o player aparece
        raiz.style.setProperty('--q', q.toFixed(3));
        raiz.style.setProperty('--p', p.toFixed(3));
        raiz.style.setProperty('--qp', qp.toFixed(3));
        raiz.style.setProperty('--qt', qp.toFixed(3));                   // (mesma regra do player)
        raiz.dataset.banner = p < 0.35 ? '1' : '0';
        raiz.dataset.hero = qp < 0.2 ? '1' : '0';
        raiz.dataset.trava = modalAberto || visualizadorAberto() ? '1' : '0';
    }
    const agendar = () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } };

    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    document.addEventListener('modal:mudou', (e) => { modalAberto = e.detail.aberto; atualizar(); });
    if (visualizador) new MutationObserver(atualizar).observe(visualizador, { attributes: true, attributeFilter: ['class'] });

    // o banner é "sticky", então o link #inicio sozinho não rola: fecha o que estiver por cima e volta ao topo
    document.querySelector('.marca').addEventListener('click', (e) => {
        e.preventDefault();
        if (visualizadorAberto()) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        if (modalAberto) document.getElementById('modal-fechar').click();
        window.scrollTo({ top: 0 });
    });

    // seções entram com fade ao aparecer na tela (pula se a pessoa prefere menos movimento)
    const reduzido = raiz.dataset.movimento === 'reduzido' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduzido && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver((itens) => itens.forEach((i) => {
            if (i.isIntersecting) { i.target.classList.add('visivel'); obs.unobserve(i.target); }
        }), { threshold: 0.15 });
        ['#primeira-tela', '#noticias', '#sites'].forEach((s) => {
            const el = document.querySelector(s);
            if (el) { el.classList.add('revelar'); obs.observe(el); }
        });
    }

    atualizar();
})();
