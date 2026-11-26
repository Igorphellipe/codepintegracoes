# Estrutura proposta e roadmap

## Arquitetura alvo

```text
codepi/
├── apps/
│   ├── site/                 # institucional, páginas de nicho e cases
│   ├── painel/               # frontend autenticado do SaaS
│   └── api/                  # API transacional Node.js/TypeScript
├── services/
│   └── automations/          # jobs e processamento Python
├── packages/
│   ├── ui/                   # componentes e tokens compartilhados
│   ├── contracts/            # OpenAPI/schemas/eventos
│   └── config/               # lint e configurações comuns
├── docs/
│   ├── adr/                  # decisões arquiteturais
│   └── runbooks/             # deploy, incidentes e rollback
└── .github/workflows/        # qualidade, preview e deploy
```

Essa é uma arquitetura alvo, não uma migração imediata. O site pode continuar
estático enquanto conteúdo e conversão são validados. O monorepo só deve ser
adotado quando o primeiro produto SaaS tiver escopo aprovado.

## Como os agentes trabalham

```text
Comando do responsável
        ↓
Coordenador — brief, prioridade e aceite
        ↓
Design/SEO — jornada, conteúdo e descoberta
        ↓
Engenharia ou SaaS — implementação e contratos
        ↓
Qualidade — evidências, segurança e performance
        ↓
Responsável — aprovação e publicação
```

O agente de Node.js é dono do estado transacional, autenticação e APIs. O agente
Python processa tarefas especializadas por contratos versionados. Design e SEO
entram antes do código em novas páginas e revisam o resultado antes da release.

## Roadmap recomendado

### Fase 0 — Base confiável

- Corrigir formulário, privacidade, links quebrados e conteúdo desatualizado.
- Definir hospedagem, domínio canônico, analytics e consentimento.
- Criar verificações automáticas de HTML, links, acessibilidade e segurança.
- Estabelecer métricas reais de conversão e performance.

Critério de saída: todo lead chega a um destino controlado, políticas existem,
não há placeholder público e a publicação é reproduzível.

### Fase 1 — Portfólio e busca

- Criar páginas de serviços e cases com URLs próprias.
- Publicar conteúdo inicial para buffet, drinks e eletricistas, sem páginas
  duplicadas ou conteúdo genérico.
- Adicionar sitemap, robots, canonical, Open Graph local e schema elegível.
- Conectar Search Console e medir consultas, leads e conversão por página.

Critério de saída: páginas indexáveis, conteúdo comprovável, links internos e
eventos de conversão validados.

### Fase 2 — Conversão e operação comercial

- Integrar leads a CRM ou backend, com proteção contra spam e observabilidade.
- Criar qualificação simples por tipo de negócio e necessidade.
- Automatizar confirmação e follow-up sem prometer atendimento inexistente.
- Implementar dashboard mínimo de origem e status dos leads.

Critério de saída: funil rastreável do acesso ao atendimento, com tratamento de
dados documentado.

### Fase 3 — Descoberta do SaaS

- Entrevistar clientes e mapear tarefas frequentes, custo e disposição a pagar.
- Escolher um problema estreito: orçamento/agenda de eventos, visita técnica ou
  follow-up de propostas.
- Prototipar e testar antes de construir plataforma multi-módulo.
- Definir tenancy, papéis, cobrança, suporte e requisitos legais.

Critério de saída: problema e usuário validados, fluxo testado e escopo do MVP
com métricas de adoção.

### Fase 4 — MVP SaaS

- Criar API Node.js, painel, PostgreSQL, autenticação e auditoria.
- Usar Python apenas quando processamento/automação justificar outro serviço.
- Automatizar testes, migrações, backup, monitoramento e rollback.
- Executar piloto com poucos clientes antes da abertura pública.

Critério de saída: isolamento entre clientes comprovado, operação observável,
onboarding utilizável e hipótese comercial medida.

## Primeiras issues sugeridas

1. Corrigir captura real de leads e remover falso estado de sucesso.
2. Criar páginas válidas de privacidade, termos e direitos do titular.
3. Remover placeholders e dependências HTTP; definir imagem social local.
4. Implementar canonical, robots.txt, sitemap e dados estruturados elegíveis.
5. Atualizar README com execução e recursos reais.
6. Criar template de case e publicar o case Euler Passos Buffet.
7. Criar brief e conteúdo da primeira página vertical: `sites-para-buffet`.
8. Adicionar pipeline de validação e preview por pull request.

