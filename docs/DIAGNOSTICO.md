# Diagnóstico do projeto CodePI

Data da análise: 26 de novembro de 2026.

## Estado atual

O repositório contém uma landing page estática: `index.html`, `css/style.css`,
`js/script.js` e imagens locais. Não há gerenciador de pacotes, build, testes,
CI/CD, backend ou configuração de hospedagem versionada.

### Pontos positivos

- Seções comerciais, serviços, benefícios, projetos e contato já estão montadas.
- Há preocupação com responsividade, navegação por teclado e atributos ARIA.
- O portfólio possui imagens de projetos reais e uma galeria funcional.
- O repositório já aponta para um remoto GitHub e usa a branch `main`.

### Riscos e lacunas prioritárias

1. O formulário informa sucesso após salvar o lead apenas em `localStorage`; isso
   não envia o contato para a empresa e armazena PII no navegador.
2. O link de política aponta para `pages/politica-privacidade.html`, arquivo que
   não existe. Termos e direitos LGPD também são placeholders.
3. Analytics usa `GA_TRACKING_ID`, um marcador fictício, dentro de script
   carregado sem uma estratégia de consentimento documentada.
4. Open Graph e um avatar dependem de imagens HTTP externas; isso gera conteúdo
   inseguro ou quebrado em HTTPS.
5. Não foi encontrada canonical, sitemap, robots.txt nem JSON-LD no arquivo
   analisado, apesar das afirmações do README.
6. Vários links de serviços e redes sociais usam `#` e não levam a destinos.
7. A página depende de Tailwind via CDN, GSAP, Lucide e fontes externas. Não há
   build fixado, SRI ou política de conteúdo.
8. O JavaScript e o CSS são monolíticos (aproximadamente 860 e 1.188 linhas), o
   que aumenta o custo de manutenção e regressão.
9. README contém dados desatualizados: estrutura/nome de clone incorretos,
   recursos não comprovados e alegações de performance sem relatório.
10. Não existem páginas indexáveis dedicadas a nichos, cases completos, FAQ ou
    conteúdo que responda às buscas comerciais pretendidas.

## Posicionamento recomendado

Evitar vender apenas “tecnologia de ponta”. Para o público-alvo, a proposta deve
ser concreta: receber mais pedidos, responder orçamentos mais rápido, organizar
agenda/clientes e reduzir tarefas manuais. A tecnologia aparece como meio, não
como promessa principal.

## Oportunidade

O projeto pode evoluir em três camadas independentes:

1. Aquisição: site rápido, páginas de serviço/nicho, cases e SEO local legítimo.
2. Conversão: formulário real, WhatsApp rastreável, CRM e automação de follow-up.
3. Produto: SaaS verticais validados com clientes, começando por um único fluxo
   de alto valor em vez de um ERP genérico.

