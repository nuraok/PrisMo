// ============================================================
// baixar-capas.mjs — baixa a foto de capa de cada item da biblioteca
// ============================================================
// Como usar (na raiz do projeto, precisa de Node 18+ e internet):
//     node assets/imgs/biblioteca/baixar-capas.mjs
//
// O que faz:
//   • lê java/biblioteca.js (ids e títulos) e fontes.json (o que procurar para cada id);
//   • procura a foto na Wikipédia (imagem principal do artigo) e, se não achar, no
//     Wikimedia Commons; só aceita fotos JPEG de licença livre;
//   • salva como assets/imgs/biblioteca/<id>.jpg (é o caminho que o biblioteca.js já usa);
//   • escreve CREDITOS.md (autor + licença de cada foto), faltando.txt e revisao.html
//     (uma página com todas as capas para você conferir se a foto combina).
//
// Pode rodar de novo à vontade: pula o que já foi baixado.
//   --refazer            baixa tudo de novo
//   --so=id1,id2         só esses ids (e baixa de novo)
//   --limite=20          só os 20 primeiros que faltam (bom para testar)
//
// Foto errada? Troque a sua mão: salve a foto certa como <id>.jpg nesta pasta
// e rode o script de novo (arquivos que você colocou são mantidos).
// Quer outra busca para um item? Edite "wp" (título do artigo da Wikipédia) ou "q"
// (busca no Commons) dele em fontes.json e rode com --so=<id>.
// ============================================================
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const UA = 'PrismoBiblioteca/1.0 (projeto de portfolio cultural; uso educacional) node-fetch';
const LARGURA = 960;
const PAUSA_MS = 250;
const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const PALAVRAS_VAZIAS = new Set(['de', 'da', 'do', 'dos', 'das', 'com', 'para', 'the', 'and', 'filme', 'musica']);
const TITULO_RUIM = /(logo|flag|bandeira|map[a ]|mapa|coat[ _]of|bras[aã]o|escudo|stamp|selo|poster|cartaz|capa[ _]|cover|diagrama|diagram|signature|assinatura)/i;

function limpaHtml(s = '') {
    return String(s).replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ').trim();
}

async function pega(url, tentativas = 4) {
    for (let t = 1; t <= tentativas; t++) {
        try {
            const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': '*/*' } });
            if (r.status === 429 || r.status >= 500) {
                const espera = (Number(r.headers.get('retry-after')) || 2 * t) * 1000;
                await dorme(espera);
                continue;
            }
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r;
        } catch (e) {
            if (t === tentativas) throw e;
            await dorme(1500 * t);
        }
    }
    throw new Error('sem resposta');
}

async function api(base, params) {
    const url = base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
    const r = await pega(url);
    await dorme(PAUSA_MS);
    return r.json();
}
const WIKI = 'https://pt.wikipedia.org/w/api.php';
const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const INFO = { prop: 'imageinfo', iiprop: 'url|mime|size|extmetadata', iiurlwidth: String(LARGURA) };

// transforma a página do Commons em um "candidato" ou null
function candidato(pg, exigeTokens) {
    const ii = pg && pg.imageinfo && pg.imageinfo[0];
    if (!ii || ii.mime !== 'image/jpeg') return null;
    if (ii.width < 700 || ii.height < 400) return null;
    const prop = ii.width / ii.height;
    if (prop < 0.4 || prop > 2.4) return null;
    const nome = String(pg.title || '').replace(/^(File|Ficheiro|Arquivo):/i, '');
    if (TITULO_RUIM.test(nome)) return null;
    const m = ii.extmetadata || {};
    const val = (k) => limpaHtml(m[k] && m[k].value);
    if (exigeTokens && exigeTokens.length) {
        const alvo = norm(`${nome} ${val('ImageDescription')} ${val('ObjectName')} ${val('Categories')}`);
        if (!exigeTokens.every((t) => alvo.includes(t))) return null;
    }
    return {
        arquivo: nome,
        url: ii.thumburl || ii.url,
        pagina: ii.descriptionurl,
        autor: val('Artist') || val('Credit') || 'autor não informado',
        licenca: val('LicenseShortName') || 'ver página',
    };
}

const tokens = (q) => norm(q).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((t) => t.length >= 3 && !PALAVRAS_VAZIAS.has(t));

async function viaArtigo(titulo, usados) {
    const j = await api(WIKI, { action: 'query', redirects: '1', prop: 'pageimages', piprop: 'name', titles: titulo });
    const nome = j.query && j.query.pages && j.query.pages[0] && j.query.pages[0].pageimage;
    if (!nome) return null;
    const c = await api(COMMONS, { action: 'query', titles: 'File:' + nome, ...INFO });
    const pg = c.query && c.query.pages && c.query.pages[0];
    if (!pg || pg.missing) return null;            // imagem que só existe na Wikipédia (não livre)
    const cand = candidato(pg, null);
    return cand && !usados.has(cand.arquivo) ? cand : null;
}

async function viaBusca(termo, usados) {
    const t = tokens(termo);
    const j = await api(COMMONS, {
        action: 'query', generator: 'search', gsrsearch: `${termo} filetype:bitmap`,
        gsrnamespace: '6', gsrlimit: '12', ...INFO,
    });
    const paginas = ((j.query && j.query.pages) || []).slice().sort((a, b) => (a.index || 0) - (b.index || 0));
    for (const pg of paginas) {
        const cand = candidato(pg, t);
        if (cand && !usados.has(cand.arquivo)) return cand;
    }
    return null;
}

async function baixa(url, destino) {
    const r = await pega(url);
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 5000 || buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('arquivo recebido não é um JPEG');
    await fs.writeFile(destino, buf);
    await dorme(PAUSA_MS);
}

async function lerJson(arq, padrao) {
    try { return JSON.parse(await fs.readFile(arq, 'utf8')); } catch { return padrao; }
}

export async function main(args = process.argv.slice(2), raizForcada = null) {
    const opc = Object.fromEntries(args.map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
    const AQUI = path.dirname(fileURLToPath(import.meta.url));
    const RAIZ = raizForcada || path.resolve(AQUI, '../../..');
    const PASTA = path.join(RAIZ, 'assets/imgs/biblioteca');

    // ids e títulos do biblioteca.js
    const src = await fs.readFile(path.join(RAIZ, 'java/biblioteca.js'), 'utf8');
    const { conteudos } = new vm.Script(src + '\n;({ conteudos })').runInNewContext({});
    const fontes = await lerJson(path.join(PASTA, 'fontes.json'), {});
    const creditos = await lerJson(path.join(PASTA, 'creditos.json'), {});
    const usados = new Set(Object.values(creditos).map((c) => c.arquivo));

    const soIds = opc.so ? String(opc.so).split(',') : null;
    const existe = async (id) => fs.access(path.join(PASTA, id + '.jpg')).then(() => true, () => false);

    let fila = [];
    for (const c of conteudos) {
        if (soIds && !soIds.includes(c.id)) continue;
        if (!soIds && !opc.refazer && await existe(c.id)) continue;
        fila.push(c);
    }
    if (opc.limite) fila = fila.slice(0, Number(opc.limite));
    console.log(`${fila.length} capas para baixar (${conteudos.length} itens na biblioteca).`);

    const faltando = [];
    let n = 0;
    for (const c of fila) {
        n++;
        const f = fontes[c.id] || {};
        let achou = null, via = '';
        try {
            if (f.arquivo) {
                const r = await api(COMMONS, { action: 'query', titles: 'File:' + f.arquivo, ...INFO });
                achou = candidato(r.query.pages[0], null); via = 'arquivo';
            }
            if (!achou) { achou = await viaArtigo(f.wp || c.titulo, usados); via = 'artigo'; }
            if (!achou) { achou = await viaBusca(f.q || f.wp || c.titulo, usados); via = 'busca'; }
            if (achou) {
                await baixa(achou.url, path.join(PASTA, c.id + '.jpg'));
                usados.add(achou.arquivo);
                creditos[c.id] = { titulo: c.titulo, via, ...achou };
                console.log(`[${n}/${fila.length}] ok     ${c.id}  (${via})`);
            } else {
                faltando.push(c);
                console.log(`[${n}/${fila.length}] FALTA  ${c.id}`);
            }
        } catch (e) {
            faltando.push(c);
            console.log(`[${n}/${fila.length}] ERRO   ${c.id}: ${e.message}`);
        }
        if (n % 20 === 0) await fs.writeFile(path.join(PASTA, 'creditos.json'), JSON.stringify(creditos, null, 1));
    }

    // ---- relatórios ----
    await fs.writeFile(path.join(PASTA, 'creditos.json'), JSON.stringify(creditos, null, 1));
    const comFoto = [];
    for (const c of conteudos) if (await existe(c.id)) comFoto.push(c);
    const semFoto = conteudos.filter((c) => !comFoto.includes(c));

    const md = ['# Créditos das fotos da biblioteca', '',
        'Fotos do Wikimedia Commons, cada uma com a sua licença (CC, domínio público etc.). ' +
        'Mantenha o crédito ao usar. Arquivos sem linha aqui foram colocados à mão.', ''];
    for (const c of comFoto) {
        const k = creditos[c.id];
        if (!k) { md.push(`- **${c.titulo}** (\`${c.id}.jpg\`): foto colocada manualmente`); continue; }
        md.push(`- **${c.titulo}** (\`${c.id}.jpg\`): ${k.autor}, ${k.licenca}. [Página da foto](${k.pagina})`);
    }
    await fs.writeFile(path.join(PASTA, 'CREDITOS.md'), md.join('\n') + '\n');

    await fs.writeFile(path.join(PASTA, 'faltando.txt'),
        semFoto.map((c) => `${c.id}\t${c.titulo}`).join('\n') + (semFoto.length ? '\n' : ''));

    const esc = (s) => String(s).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
    const cards = comFoto.map((c) => {
        const k = creditos[c.id];
        return `<figure><img src="${esc(c.id)}.jpg" loading="lazy" alt=""><figcaption><b>${esc(c.titulo)}</b><br><small>${esc(c.id)}${k ? ' · ' + esc(k.via) : ' · manual'}</small></figcaption></figure>`;
    }).join('\n');
    await fs.writeFile(path.join(PASTA, 'revisao.html'),
        `<!doctype html><meta charset="utf-8"><title>Revisão das capas</title>
<style>body{font:14px system-ui;margin:16px;background:#f4f4f4}h1{font-size:18px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
figure{margin:0;background:#fff;border-radius:8px;overflow:hidden}img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
figcaption{padding:6px 8px}</style>
<h1>Revisão das capas: ${comFoto.length} com foto, ${semFoto.length} faltando</h1>
<p>Se alguma foto não combina com o item, salve a certa como <code>&lt;id&gt;.jpg</code> nesta pasta (o id está embaixo do título).</p>
<div class="g">${cards}</div>`);

    console.log(`\nPronto: ${comFoto.length} com foto, ${semFoto.length} sem. Veja revisao.html, CREDITOS.md e faltando.txt.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
    main().catch((e) => { console.error(e); process.exit(1); });
}
