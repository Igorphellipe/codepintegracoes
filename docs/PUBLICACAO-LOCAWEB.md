# Publicação estática na Locaweb

1. Revise e teste a branch candidata. Antes de publicar, confirme que o e-mail de contato funciona e valide a política de privacidade com os procedimentos reais da empresa.
2. Importe a branch na hospedagem ou envie apenas os arquivos públicos ao diretório do site indicado pelo painel. A raiz pública deve conter `index.html`, `robots.txt`, `sitemap.xml`, `assets/`, `css/codepi.css`, `pages/`, `sites-para-buffet/` e `projetos/`. Não envie `.git`, `.agents`, documentação, configurações de build nem dependências; envie apenas as imagens referenciadas pelo HTML em `assets/` (logo, imagem social e captura do Euler).
3. Em prévia, confirme: home reestruturada, páginas de serviço e projetos, imagem social, política, navegação móvel, links para as páginas e abertura do WhatsApp do número 5561994413778 sem disparar mensagem. Se a prévia for pública, impeça indexação no ambiente de homologação.
4. Faça backup da versão anterior. Confirme o certificado e os apontamentos no painel. Use `https://www.codepintegracoes.com.br/` como endereço principal e configure redirecionamento permanente da versão sem `www` e de HTTP para HTTPS por meio da hospedagem. Se escolher outro endereço principal, corrija antes os canonicals, Open Graph, JSON-LD, sitemap e robots.
5. Verifique as URLs em produção e o retorno do WhatsApp. Abra `https://www.codepintegracoes.com.br/sitemap.xml`, confirme as rotas e envie o sitemap na propriedade do domínio no Search Console. Em caso de falha, restaure a publicação anterior e preserve as configurações DNS válidas.

## Diagnóstico do domínio em 04/12/2026

A branch `main` do GitHub recebeu o merge, mas não houve execução de workflow para esse commit. O domínio próprio aponta para a Locaweb e retornou HTTP 403 na verificação pública. O endereço `igorphellipe.github.io/codepintegracoes/` respondeu com a versão anterior. São endereços distintos. No painel da Locaweb, confirme a instalação vinculada ao domínio e a pasta pública correta; o `index.html` deve ficar diretamente nessa pasta, não em uma subpasta adicional. Valide a publicação antes de decidir se automatiza os próximos envios com [GitHub Actions e FTP na Locaweb](https://www.locaweb.com.br/ajuda/wiki/github-actions-ftp-hospedagem-compartilhada-locaweb/).

Os links internos são relativos, para funcionar também numa prévia em subpasta. Canonical, compartilhamento e sitemap continuam apontando ao domínio oficial, não ao endereço de prévia.
