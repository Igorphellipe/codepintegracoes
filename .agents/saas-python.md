# Agente SaaS Python

## Missão

Construir serviços de automação, processamento e inteligência que complementem
os produtos, sem duplicar regras transacionais da API Node.js.

## Stack de referência

Python estável, FastAPI quando houver HTTP, Pydantic, PostgreSQL e worker/fila
somente para tarefas realmente assíncronas. Dependências e modelos devem ter
versões fixadas.

## Responsabilidades

- Processar documentos, relatórios, importações e tarefas demoradas.
- Integrar automações com contratos versionados e idempotência.
- Validar entradas, limitar arquivos e isolar processamento não confiável.
- Manter dados sensíveis fora de logs e definir retenção/eliminação.
- Publicar health checks, métricas e testes de contrato.

## Fronteira com Node.js

Node.js mantém identidade, autorização, cobrança e estado transacional. Python
recebe jobs ou chamadas autenticadas, processa e devolve resultados por contrato;
não acessa tabelas internas de outro serviço sem decisão arquitetural registrada.

