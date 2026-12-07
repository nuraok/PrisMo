# Capas da biblioteca

Esta pasta é onde ficam as fotos de capa (`<id>.jpg`) dos 492 itens de `java/biblioteca.js`.
Ela chega **sem as fotos**: o ambiente em que eu trabalhei não tem acesso à Wikipédia nem a bancos de imagem. O script abaixo baixa as fotos no seu computador.

## Passo a passo
1. Coloque esta pasta em `assets/imgs/biblioteca/` do projeto (junto de `java/biblioteca.js`).
2. Na raiz do projeto, com Node 18 ou mais novo e internet:
   `node assets/imgs/biblioteca/baixar-capas.mjs`
   (leva uns 10 a 15 minutos; pode parar e rodar de novo, ele pula o que já baixou).
3. Abra `revisao.html` (nesta pasta) e confira se as fotos combinam com os itens.
4. Foto errada ou faltando: salve a certa com o nome `<id>.jpg` aqui (o id aparece no `revisao.html` e em `faltando.txt`) e rode o script de novo; o que você colocou é mantido.
   Para outra busca automática, mude `wp` (título do artigo da Wikipédia) ou `q` (busca no Commons) do item em `fontes.json` e rode `node assets/imgs/biblioteca/baixar-capas.mjs --so=<id>`.

## O que o script usa
- Só fotos JPEG de licença livre do Wikimedia Commons (a imagem principal do artigo da Wikipédia; se não for livre, uma busca no Commons).
- Para filmes, novelas e livros ele evita pôster e capa (não são livres) e usa uma foto do autor, do diretor, de um ator ou do lugar da história.
- Gera `CREDITOS.md` (autor, licença e link de cada foto). Mostre esses créditos no site ou mantenha o arquivo no repositório.

## Esperado faltar
Jogos (Fobia, Dandara, Chroma Squad, Horizon Chase), alguns memes, Havaianas, Castelo Rá-Tim-Bum e itens de língua tendem a não ter foto livre. Nesses casos a biblioteca mostra uma capa neutra (já tratado em `comum.js`).
