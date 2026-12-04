# CodePI Integrações

Site institucional para pequenas empresas de serviços, com foco inicial em buffets e negócios de eventos. Apresenta sites, cardápios digitais, sistemas e automações, com os projetos entregues Euler Passos Buffet e FestDrinks.

## Execução local

```sh
git clone https://github.com/Igorphellipe/codepintegracoes.git
cd codepintegracoes
python -m http.server 8000
```

Abra `http://localhost:8000/`. O CSS compilado é versionado. Se alterar as classes, rode:

```sh
npx --yes tailwindcss@3.4.17 -c tailwind.config.cjs -i css/tailwind.input.css -o css/tailwind.css --minify
```

O site não precisa de servidor Node, banco nem backend. O botão abre uma conversa no WhatsApp comercial **(61) 99441-3778**, sem enviar a mensagem sozinho. Não há formulário, armazenamento local de leads ou métricas de desempenho declaradas.

- Publicação: [checklist da Locaweb](docs/PUBLICACAO-LOCAWEB.md).
- Perfis de revisão e atualização: [catálogo dos agentes](.agents/README.md) e [AGENTS.md](AGENTS.md).
