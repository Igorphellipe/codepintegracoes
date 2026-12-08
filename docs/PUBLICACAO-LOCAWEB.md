# Publicação estática na Locaweb

Produção planejada: https://www.codepintegracoes.com.br/. A CodePI é um site estático; não há build, backend nem banco para publicar.

## 1. Preparar a versão

- Na raiz do clone, confira `git status --short`, `git diff` e `git diff --check`. Inclua arquivos novos de demonstração e `js/proof-zoom.js`, além dos HTML, metadados e sitemap. Não inclua alterações não relacionadas.
- Confira o e-mail de contato e a política de privacidade com os procedimentos reais da empresa. Teste a home, a página para buffets, os cinco cases, as galerias ampliáveis e os links de WhatsApp sem enviar mensagens.
- Se quiser uma prévia pública antes da produção, siga o [guia do GitHub Pages](PUBLICACAO-GITHUB-PAGES.md). A prévia não substitui o domínio principal.

## 2. Publicar na Locaweb

- No painel, confirme o site ao qual `codepintegracoes.com.br` e `www` estão associados e identifique a pasta pública indicada para essa instalação. Faça backup da versão atual e teste no endereço alternativo da hospedagem, se disponível.
- Envie os arquivos necessários por [WebFTP no painel HTTPS](https://www.locaweb.com.br/ajuda/wiki/como-acessar-o-webftp-hospedagem-de-sites/) ou por transporte criptografado suportado pelo plano. Não use FTP simples.
- Na raiz pública devem ficar `index.html`, `robots.txt`, `sitemap.xml` e as pastas `assets/`, `css/`, `js/`, `pages/`, `sites-para-buffet/` e `projetos/`, preservando os caminhos. Inclua `css/codepi.css`, `js/scroll-reveal.js`, `js/proof-zoom.js`, as imagens referenciadas em `assets/portfolio-provas/`, o favicon e a imagem social. Não inclua `.git`, `.agents`, `docs`, credenciais, dependências nem arquivos de configuração de desenvolvimento.
- O `index.html` deve ficar diretamente na pasta pública, não dentro de outra pasta chamada `codepintegracoes`. Não troque DNS por tentativa: o domínio já apontava para a Locaweb na verificação de 08/12/2026.
- Confirme o certificado e que HTTP e a versão sem `www` redirecionam permanentemente para a URL HTTPS com `www`, preservando caminhos. Se houver regressão, restaure o backup ou reverta o commit da publicação; não faça reset forçado.

## 3. Validar o SEO em produção

- Antes do Search Console, confirme HTTP 200 na home, nas páginas dos cases, no CSS e JavaScript, em `/robots.txt` e em `/sitemap.xml`. Teste as duas galerias, o WhatsApp e as imagens sociais. O sitemap contém sete rotas indexáveis; a política permanece acessível no rodapé e tem `noindex, follow`.
- Na propriedade do domínio oficial, [envie o sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=pt-br) e use a [Inspeção de URL](https://support.google.com/webmasters/answer/9012289?hl=pt-br) para testar home e `/sites-para-buffet/`. Não envie o sitemap da prévia `github.io`.
- Depois da publicação, acompanhe indexação, impressões, cliques e consultas no Search Console, com foco em home e página para buffets. Compare desempenho móvel com PageSpeed Insights e conte pedidos de orçamento qualificados no seu atendimento. Clique no WhatsApp não comprova mensagem enviada. Sem analytics ou pixels novos nesta entrega.

Em 08/12/2026, o DNS já apontava para a Locaweb, mas o domínio oficial e a versão com `www` retornavam HTTP 403. A causa não foi confirmada. A prévia do GitHub Pages ainda exibia uma versão antiga. Nenhuma configuração foi alterada durante a validação.
