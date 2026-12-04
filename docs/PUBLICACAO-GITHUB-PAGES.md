# Publicação no GitHub Pages

Endereço publicado: https://igorphellipe.github.io/codepintegracoes/

1. Em **Settings → Pages → Build and deployment**, confira a fonte configurada. Se estiver em **Deploy from a branch** e a intenção for publicar a `main`, selecione `main` e `/ (root)`. Se usar **GitHub Actions**, confirme qual workflow implanta o site e se ele foi executado para o commit do merge. Não troque a fonte se ela já estiver certa.
2. Após aprovar a branch, acompanhe **Actions → pages-build-deployment** e confirme o status e o commit da execução. Um merge, sozinho, não confirma um deploy.
3. Abra a home publicada e os cases `/codepintegracoes/projetos/gerencia-buffet/` e `/codepintegracoes/projetos/erp-advocacia/`. Os links são relativos para funcionar na subpasta do Pages e na raiz da Locaweb.
4. A URL canônica e o sitemap continuam reservados ao domínio próprio. Não envie o sitemap ao Search Console antes de o domínio próprio servir o site. Se `github.io` for o endereço definitivo de busca, alinhe os metadados e o sitemap com ele antes de solicitar indexação.
5. A migração para a Locaweb é separada: [checklist de hospedagem](PUBLICACAO-LOCAWEB.md).

[Documentação oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
