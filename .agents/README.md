# Agentes CodePI

Os arquivos desta pasta são perfis operacionais. Eles podem ser usados como
contexto para um agente de IA, como checklist de revisão ou como divisão de
responsabilidades da equipe.

| Agente | Responsabilidade principal | Entrega típica |
| --- | --- | --- |
| Coordenador | Prioridade, escopo e integração | Brief, plano e critérios de aceite |
| Engenharia | Site, integrações e arquitetura | Código revisável e documentação |
| Design & UX | Jornada, interface e acessibilidade | Fluxos, componentes e especificações |
| SEO & Conteúdo | Descoberta orgânica e intenção de busca | Páginas, metadados e schema |
| SaaS Node.js | APIs e aplicações transacionais | Serviço Node, OpenAPI e testes |
| SaaS Python | Dados, automações e processamento | Serviço Python, jobs e testes |
| Qualidade & Release | Validação e publicação | Relatório de qualidade e decisão de release |

## Como comandar

Um comando deve informar, quando possível: objetivo comercial, público, página ou
módulo afetado, evidência disponível e restrições. Se faltar informação não
crítica, o agente registra a suposição e avança. Decisões que mudem preço,
posicionamento, tratamento de dados ou arquitetura de produção exigem validação
do responsável pelo produto.

Exemplos:

- `SEO: crie o plano da página /sites-para-buffet com foco em orçamento.`
- `Design: revise o formulário no mobile e reduza o atrito de conversão.`
- `Engenharia: implemente o endpoint de leads conforme o contrato aprovado.`
- `Qualidade: valide a release para produção e reporte bloqueios.`

## Handoff mínimo

Toda passagem entre agentes contém: contexto, arquivos afetados, decisões,
critérios de aceite, riscos e verificações já executadas. O agente seguinte não
deve assumir que uma afirmação comercial é verdadeira sem evidência.

