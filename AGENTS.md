# Operação dos agentes CodePI

Este repositório é o site institucional e portfólio comercial da CodePI. O público
prioritário são pequenas empresas de serviços (buffets, bares de drinks,
eletricistas e negócios locais) que precisam vender, organizar a operação ou
digitalizar processos sem adotar ferramentas complexas.

## Objetivo do produto

Transformar o site em uma referência de busca e conversão para:

1. landing pages focadas em geração de orçamento;
2. sites e sistemas web para empresas de serviços;
3. automações e integrações;
4. futuros produtos SaaS simples, acessíveis e fáceis de operar.

## Roteamento de trabalho

Antes de alterar código, leia o perfil aplicável em `.agents/`:

- Coordenação, decomposição e decisões: `.agents/coordenador.md`
- HTML, CSS, JavaScript, integrações e arquitetura: `.agents/engenharia.md`
- UX, UI, identidade e acessibilidade: `.agents/design-ux.md`
- SEO técnico, conteúdo e dados estruturados: `.agents/seo-conteudo.md`
- Produtos e APIs Node.js: `.agents/saas-node.md`
- Serviços Python, dados e automação: `.agents/saas-python.md`
- Testes, segurança, performance e publicação: `.agents/qualidade-release.md`

Quando uma tarefa afetar mais de uma especialidade, o coordenador define a ordem,
os contratos entre as partes e um único critério de aceite.

## Regras compartilhadas

- Comece pelo problema do cliente e pela ação de conversão esperada.
- Preserve a experiência mobile, acessibilidade WCAG 2.2 AA e carregamento rápido.
- Não invente clientes, métricas, depoimentos, resultados ou certificações.
- Não exponha segredos, dados pessoais ou dados de leads no frontend, logs ou Git.
- Leads não podem ser tratados como enviados quando existirem apenas em
  `localStorage`; use um endpoint real e consentimento explícito em produção.
- Mudanças de SEO devem manter uma URL canônica, um H1 principal, metadados
  coerentes e conteúdo útil, sem repetição artificial de palavras-chave.
- Novos SaaS não devem ser implementados dentro de `index.html`. Use aplicações
  separadas, contratos OpenAPI e autenticação/autorização no servidor.
- Dependências novas precisam de justificativa, versão fixada e avaliação de
  segurança e impacto no bundle.
- Antes de concluir, execute as verificações disponíveis e registre o que não foi
  possível validar.

## Fluxo padrão

1. Diagnóstico: objetivo, público, estado atual e riscos.
2. Especificação: escopo, fora de escopo e critérios de aceite.
3. Implementação: alteração pequena, reversível e rastreável.
4. Revisão cruzada: design/SEO/engenharia conforme o impacto.
5. Qualidade: responsividade, acessibilidade, segurança, SEO e performance.
6. Entrega: resumo, evidências, pendências e plano de publicação.

## Convenções de arquitetura

- O site institucional permanece desacoplado dos produtos SaaS.
- APIs usam `/api/v1`, erros consistentes, IDs não sequenciais e documentação
  OpenAPI.
- Node.js é a opção preferencial para APIs transacionais, integrações em tempo
  real e painéis web.
- Python é preferencial para processamento de dados, documentos, automações,
  relatórios e tarefas assíncronas.
- Banco relacional padrão: PostgreSQL; filas e cache só entram quando houver uma
  necessidade medida.
- Ambientes: desenvolvimento, homologação e produção, com configurações por
  variáveis de ambiente e nenhuma credencial versionada.

## Referências do projeto

- Diagnóstico atual: `docs/DIAGNOSTICO.md`
- Estrutura e evolução: `docs/ESTRUTURA-E-ROADMAP.md`
- Catálogo dos agentes: `.agents/README.md`

