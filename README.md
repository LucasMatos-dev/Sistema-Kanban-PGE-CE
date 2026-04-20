# 📋 Sistema Kanban — PGE-CE

Sistema de Controle de Tarefas (Kanban) desenvolvido com **Angular 19** e **PrimeNG 19**.

---

## 🚀 Como Executar

### Pré-requisitos

- **Node.js** >= 18
- **npm**

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o Mock da API (JSON Server)

```bash
npm run json-server
```

> O servidor sobe na porta `3000` usando o arquivo `db.json`.

### 3. Iniciar a Aplicação Angular

Em **outro terminal**:

```bash
npm start
```

Acesse: **http://localhost:4200**

> O `proxy.conf.json` redireciona chamadas `/api` para o JSON Server automaticamente.

---

## 🧪 Testes Unitários

```bash
npm run test
```

Os testes usam **Karma + Jasmine** e cobrem:

- **Formulário** — validação condicional (Urgente → Data obrigatória), datas passadas, palavras proibidas
- **TaskService** — operações CRUD com `HttpClient` mockado
- **TaskStateService** — lógica derivada de Signals (`urgentPendingCount` computed)

---

## 🐳 Docker (Opcional)

```bash
docker build -t kanban-pge .
docker run -p 80:80 kanban-pge
```

---

## 📁 Estrutura do Projeto

```
src/app/
├── core/                          # Serviços, modelos e interceptors
│   ├── interceptors/
│   │   └── api.interceptor.ts     # Header X-API-Key + tratamento global de erros HTTP
│   ├── models/
│   │   └── task.model.ts          # Interface Task + enums Prioridade e StatusTarefa
│   └── services/
│       ├── task.service.ts        # CRUD via HttpClient (GET/POST/PUT/DELETE)
│       ├── task-state.service.ts  # Estado global com Signals (writableSignal + computed + effect)
│       ├── filter.service.ts      # Filtros reativos com BehaviorSubject + combineLatest
│       └── log.service.ts         # Logging centralizado (info/warn/error)
│
├── features/                      # Funcionalidades principais
│   ├── kanban-board/
│   │   ├── kanban-board.*         # Página principal: quadro, filtros, CRUD e drag & drop
│   │   └── kanban-column/         # Coluna do Kanban (componente por status)
│   └── task-form/
│       └── task-form.*            # Formulário reativo de criar/editar tarefa (p-dialog)
│
├── layout/
│   └── header/                    # Header com logo PGE + badge de urgentes
│
└── shared/                        # Componentes, diretivas e validators reutilizáveis
    ├── components/
    │   ├── task-card/             # Card presentational (título, prioridade, tags, ações)
    │   ├── task-detail/           # Modal de visualização detalhada da tarefa
    │   ├── confirm-modal/         # Modal genérico de confirmação (exclusão)
    │   └── urgent-tasks-badge/    # Badge reativo (consume Signals do TaskStateService)
    ├── directives/
    │   └── forbidden-words.*      # Diretiva customizada de validação de palavras proibidas
    ├── validators/
    │   ├── future-date.validator.ts     # Validador: data não pode ser passada
    │   └── forbidden-words.validator.ts # Validador reativo: palavras proibidas
    └── utils/
        └── priority.utils.ts      # Funções utilitárias: severidade e overdue
```

---

## ⚙️ Funcionalidades Implementadas

| Seção | Funcionalidade |
|-------|---------------|
| **1. Formulário** | Reactive Forms, validações customizadas (data futura, palavras proibidas), lógica condicional (Urgente → Data obrigatória), diretiva customizada |
| **2. Quadro Kanban** | Colunas por status, Drag & Drop (CDK), filtros por título/tags, prioridade e intervalo de datas |
| **3. Componentização** | TaskCard (presentational), ConfirmModal (genérico), TaskDetail |
| **4. API + Interceptor** | CRUD completo, HttpInterceptor com header X-API-Key e tratamento global de erros |
| **5. Observabilidade** | LogService centralizado, Toast (p-toast) em cada operação, registro de erros |
| **6. Testes** | Formulário, TaskService (mock HTTP), TaskStateService (Signals) |
| **7. Signals** | writableSignal, computed (urgentPendingCount), effect (log automático), Badge reativo |

---

## 🛠 Tecnologias

- Angular 19 (Standalone Components + Signals)
- PrimeNG 19 (Aura Theme)
- Angular CDK (Drag & Drop)
- RxJS (BehaviorSubject, combineLatest, toObservable)
- JSON Server (Mock API)
- Karma + Jasmine (Testes)
