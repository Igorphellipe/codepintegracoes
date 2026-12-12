# Blog do CodePI

O blog é estático e usa a folha `css/codepi.css`. Não exige WordPress, banco de dados ou build. As páginas estão em `blog/`.

## Como escrever e adicionar um artigo

1. Copie a estrutura de um `blog/<slug>/index.html`. Use um slug minúsculo com hífens. Troque título, descrição, URL canônica, dados `BlogPosting` e breadcrumb. Só inclua data de publicação quando for a data real.
2. Use exemplos de projetos verificados. Identifique dados de demonstração como fictícios, credite o autor de uma fonte ou do projeto quando identificado e vincule a página original. Não publique dados de clientes, números de resultado ou depoimentos sem autorização e evidência.
3. Adicione o cartão ao `blog/index.html`, atualize a lista `blogPost` nos seus dados estruturados, inclua a nova URL no `sitemap.xml` e revise os links de leitura relacionada.
4. Abra uma prévia por HTTP e confira os links, a leitura em celular, o título, os textos alternativos e o CTA. O botão do WhatsApp não envia a mensagem sozinho.

## Publicar esta alteração na Locaweb

Após revisão e merge, faça backup dos arquivos atuais. Envie a pasta `blog/` e `css/codepi.css` primeiro. Depois envie `index.html` e `sitemap.xml` do mesmo commit para o `public_html` do CodePI. As imagens referenciadas nos artigos já fazem parte do portfólio. Preserve o `.htaccess` atual (redirecionamento HTTPS com www). Abra `/blog/`, os três artigos e o sitemap pelo domínio oficial para verificar a publicação.

O workflow SFTP em branch separada não está ativo. Antes de usá-lo para produção, inclua as páginas `blog/` na lista explícita de arquivos do pacote e repita a validação. O pacote de lançamento anterior não inclui o blog.
