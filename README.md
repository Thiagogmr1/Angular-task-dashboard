# Angular Task Dashboard

Aplicação corporativa de gerenciamento de tarefas desenvolvida com **Angular 21**, **Angular Material** e **Signals**, com foco em arquitetura limpa, componentização, reatividade e interface responsiva em tema claro e escuro.

## Funcionalidades

- **Dashboard gerencial**:
  - Cards de métricas em tempo real (**Total de tarefas**, **Concluídas** e **Pendentes**).
  - Barra de progresso geral calculada dinamicamente.
  - Lista das 3 próximas tarefas pendentes com ação rápida para marcação de conclusão.
- **Gestão de tarefas**:
  - Criação de tarefas com validação e envio via teclado (`Enter`).
  - Filtros por status (**Todas**, **Pendentes**, **Concluídas**) com contadores em tempo real.
  - Alternância de status (concluída/pendente) e exclusão de itens.
- **Tema claro e escuro (Light / Dark Mode)**:
  - Alternância instantânea pela barra superior com persistência em `localStorage` e detecção automática de `prefers-color-scheme`.
- **Persistência local segura**:
  - Armazenamento em `localStorage` com validação de integridade e fallback automático para dados iniciais.
- **Layout responsivo**:
  - Sidebar fixa em desktop e recolhível (`over`) em dispositivos móveis via `BreakpointObserver`.

## Arquitetura e boas práticas

- **Standalone Components** e **Lazy Loading** de rotas (`loadComponent`).
- Gerenciamento de estado reativo com **Angular Signals** (`signal`, `computed`, `input`, `output`).
- **`ChangeDetectionStrategy.OnPush`** em todos os componentes.
- Inicialização de tema via **`provideAppInitializer`**.
- Componentização modular separando páginas (`Dashboard`, `Tasks`) de componentes de apresentação reutilizáveis (`StatCard`, `PendingTaskCard`, `TaskForm`, `TaskFilters`, `TaskItem`).
- Cobertura de testes unitários com **Vitest** para serviços e componentes.

## Estrutura do projeto

```text
src/app/
├── models/
│   └── task.model.ts
├── services/
│   ├── tasks.service.ts
│   ├── tasks.service.spec.ts
│   ├── theme.service.ts
│   └── theme.service.spec.ts
├── shared/
│   └── layout/
│       ├── layout.ts
│       ├── layout.html
│       ├── layout.scss
│       └── layout.spec.ts
└── pages/
    ├── dashboard/
    │   ├── components/
    │   │   ├── stat-card/
    │   │   └── pending-task-card/
    │   ├── dashboard.ts
    │   ├── dashboard.html
    │   ├── dashboard.scss
    │   └── dashboard.spec.ts
    └── tasks/
        ├── components/
        │   ├── task-filters/
        │   ├── task-form/
        │   └── task-item/
        ├── tasks.ts
        ├── tasks.html
        ├── tasks.scss
        └── tasks.spec.ts
```

## Tecnologias

- [Angular 21](https://angular.dev/)
- [Angular Material & CDK](https://material.angular.dev/)
- [TypeScript 5.9](https://www.typescriptlang.org/)
- [Vitest](https://vitest.dev/)
- SCSS com Design Tokens CSS

## Como executar localmente

### Pré-requisitos

- Node.js 20+ e npm 10+

### Instalação e execução

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (http://localhost:4200)
npm start
```

### Build e testes

```bash
# Build de produção
npm run build

# Executar testes unitários
npm test
```
