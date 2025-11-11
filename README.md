# AgenMedi

Sistema de gerenciamento de agenda de consultas médicas desenvolvido com arquitetura full-stack moderna, projetado para facilitar a administração de hospitais, médicos, pacientes e consultas.

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Tecnologias](#-tecnologias)
- [Arquitetura do Projeto](#-arquitetura-do-projeto)
- [Backend](#backend)
- [Frontend](#frontend)
- [Configuração e Instalação](#-configuração-e-instalação)
- [Uso com Docker](#-uso-com-docker)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Estrutura de Diretórios](#-estrutura-de-diretórios)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)

## 🎯 Visão Geral

O **AgenMedi** é uma plataforma completa para gestão hospitalar que permite:

- Gerenciamento de usuários (Diretores, Secretários e Médicos)
- Cadastro e controle de pacientes
- Administração de hospitais e especialidades médicas
- Sistema de relatórios médicos
- Autenticação e autorização baseada em JWT
- Interface responsiva e moderna

## 🚀 Tecnologias

### Backend
- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Superset JavaScript tipado
- **Prisma** - ORM moderno para Node.js e TypeScript
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação baseada em tokens
- **Bcrypt** - Hash de senhas
- **Swagger** - Documentação automática da API
- **Vitest** - Framework de testes unitários e E2E
- **Docker** - Containerização

### Frontend
- **React** 19.1.1 - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna
- **React Router DOM** - Roteamento
- **Tailwind CSS** 4.x - Framework CSS utilitário
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones
- **SWC** - Compilador rápido

## 🏗 Arquitetura do Projeto

```
agenmedi-personal/
├── backend/              # Aplicação NestJS
│   ├── src/              # Código fonte
│   ├── prisma/           # Schema e migrations do banco
│   ├── test/             # Testes E2E e unitários
│   └── Dockerfile        # Container do backend
├── frontend/             # Aplicação React
│   ├── src/              # Código fonte
│   └── vite.config.js    # Configuração do Vite
├── docs/                 # Documentação adicional
└── docker-compose.yml    # Orquestração de containers
```

## 🔧 Backend

### Tecnologias e Ferramentas

O backend foi desenvolvido com **NestJS**, um framework Node.js modular e escalável que utiliza TypeScript por padrão. A aplicação segue os princípios SOLID e utiliza injeção de dependências nativa do NestJS.

#### Stack Principal
- **NestJS 10.x** - Framework core
- **Prisma 6.15** - ORM para gerenciamento de dados
- **PostgreSQL** - Banco de dados principal
- **Passport JWT** - Estratégia de autenticação
- **Swagger/OpenAPI** - Documentação interativa da API
- **Class Validator & Transformer** - Validação de DTOs
- **Zod** - Validação de schemas

#### Ferramentas de Desenvolvimento
- **Vitest** - Framework de testes com suporte a coverage
- **ESLint + Prettier** - Linting e formatação de código
- **SWC** - Compilador de alta performance
- **Docker** - Containerização e desenvolvimento local

### Modelos de Dados (Prisma)

O sistema trabalha com os seguintes modelos principais:

#### Usuario
Modelo base para todos os tipos de usuários do sistema.
```prisma
- id: String (UUID)
- nome: String
- email: String (único)
- senha: String (hash)
- cpf: String (único)
- telefone: String (opcional)
- cargo: Enum (DIRETOR | SECRETARIO | MEDICO)
- ativo: Boolean
- genero: String (opcional)
- hospitalId: String (FK para Hospital)
```

#### Hospital
Representa instituições de saúde cadastradas.
```prisma
- id: String (UUID)
- nome: String
- endereço: rua, bairro, cidade, uf
- telefone: String
- email: String (único)
- cnpj: String (único)
```

#### Medico
Extensão de Usuario com informações específicas de médicos.
```prisma
- id: String (UUID)
- crm: String (único)
- usuarioId: String (FK para Usuario)
- especialidadeId: String (FK para Especialidade)
- valorConsulta: Float (padrão: 0.0)
- duracaoConsulta: Int (padrão: 30 minutos)
```

#### Paciente
Dados dos pacientes cadastrados no sistema.
```prisma
- id: String (UUID)
- nome, email, cpf, telefone, genero
- dataNascimento: DateTime
- cadastradoPorSecretarioId: String (FK)
```

#### Especialidade
Especialidades médicas disponíveis.
```prisma
- id: String (UUID)
- nome: String
- descricao: String (opcional)
```

#### Relatorio
Relatórios médicos gerados em consultas.
```prisma
- id: String (UUID)
- conteudo: String
- medicoId: String (FK)
- pacienteId: String (FK)
- criadoEm, atualizadoEm: DateTime
```

### API REST

A API expõe endpoints RESTful protegidos por autenticação JWT. A documentação completa está disponível via Swagger em `http://localhost:3333/api/docs` quando o servidor está em execução.

#### Principais Endpoints
- `POST /auth/login` - Autenticação de usuários
- `POST /auth/register` - Registro de novos usuários
- `GET /usuarios` - Lista usuários (autenticado)
- `POST /medicos` - Cria médico (autenticado)
- `GET /medicos/:id` - Busca médico por ID
- `PUT /medicos/:id` - Atualiza dados do médico
- `POST /pacientes` - Cadastra paciente
- `GET /hospitais` - Lista hospitais
- `POST /relatorios` - Cria relatório médico

### Segurança

- **Autenticação JWT**: Tokens com expiração configurável
- **Hash de Senhas**: Bcrypt com salt rounds
- **Validação de Dados**: DTOs com class-validator
- **Guards do NestJS**: Proteção de rotas por cargo
- **CORS**: Configurado para desenvolvimento e produção

### Testes

O backend possui cobertura de testes unitários e E2E utilizando Vitest:

```bash
# Testes unitários
npm run test

# Testes com watch mode
npm run test:watch

# Testes E2E
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 🎨 Frontend

### Tecnologias e Ferramentas

O frontend é uma Single Page Application (SPA) construída com **React 19** e **Vite**, oferecendo uma experiência moderna e responsiva.

#### Stack Principal
- **React 19.1.1** - Biblioteca para construção de interfaces
- **TypeScript** - Desenvolvimento tipado
- **Vite 7.x** - Build tool ultrarrápida com HMR
- **React Router DOM 7.9** - Roteamento client-side
- **Tailwind CSS 4.1** - Estilização utilitária
- **Radix UI** - Componentes primitivos acessíveis
- **Lucide React** - Biblioteca de ícones

#### Componentes e UI
- **shadcn/ui pattern** - Sistema de componentes customizáveis
- **Class Variance Authority** - Gerenciamento de variantes
- **clsx + tailwind-merge** - Composição de classes CSS
- **Navigation Menu (Radix)** - Menus acessíveis

### Estrutura da Aplicação

```
frontend/src/
├── components/       # Componentes reutilizáveis
│   ├── ui/           # Componentes base (shadcn/ui)
│   └── layout/       # Layouts e wrappers
├── pages/            # Páginas da aplicação
├── services/         # Chamadas à API
├── hooks/            # Custom React hooks
├── contexts/         # Context API
├── utils/            # Funções utilitárias
├── lib/              # Configurações de bibliotecas
├── assets/           # Imagens e recursos estáticos
└── App.tsx           # Componente raiz
```

### Funcionalidades

- **Autenticação**: Login, logout e persistência de sessão
- **Dashboard**: Painel administrativo com métricas
- **Gestão de Usuários**: CRUD completo de médicos, secretários e diretores
- **Cadastro de Pacientes**: Formulários validados
- **Agendamento**: Interface para marcação de consultas
- **Relatórios**: Visualização e criação de relatórios médicos
- **Responsividade**: Design adaptativo para mobile, tablet e desktop

### Estilização

O projeto utiliza **Tailwind CSS 4** com configuração moderna através do plugin Vite:

```javascript
// vite.config.js
import tailwindcss from '@tailwindcss/vite'

export default {
    plugins: [
      react(),
    tailwindcss()
  ]
}
```

#### Convenções de Estilo
- Componentes seguem o padrão **shadcn/ui**
- Uso de CSS Variables para temas
- Classes utilitárias do Tailwind
- Animações via **tw-animate-css**

### Roteamento

O roteamento é gerenciado pelo **React Router DOM v7**:

```typescript
// Exemplo de estrutura de rotas
/                    → Home/Landing page
/login               → Página de autenticação
/dashboard           → Dashboard principal (protegida)
/medicos             → Lista de médicos
/medicos/novo        → Formulário de cadastro
/pacientes           → Gestão de pacientes
/relatorios          → Relatórios médicos
```

### Comunicação com API

O frontend consome a API REST do backend através de funções de serviço organizadas:

```typescript
// Exemplo de estrutura de serviço
const API_BASE = import.meta.env.VITE_BACKEND_URL

export const medicoService = {
    listar: () => fetch(`${API_BASE}/medicos`),
  buscar: (id) => fetch(`${API_BASE}/medicos/${id}`),
  criar: (data) => fetch(`${API_BASE}/medicos`, {
      method: 'POST',
    body: JSON.stringify(data)
  })
}
```

## ⚙️ Configuração e Instalação

### Pré-requisitos

- **Node.js** 20.x ou superior
- **npm** 9.x ou superior
- **PostgreSQL** 14.x ou superior (ou Docker)
- **Git**

### Instalação Local

#### 1. Clone o repositório

```bash
git clone https://github.com/mateus-s-a/agenmedi-personal.git
cd agenmedi-personal
```

#### 2. Configure as variáveis de ambiente

Copie os arquivos de exemplo e configure:

```bash
# Raiz do projeto
cp .env.example .env

# Backend
cd backend
cp .env.example .env
```

Edite os arquivos `.env` com suas configurações:

```env
# .env (raiz)
POSTGRES_USER=agenmedi_user
POSTGRES_PASSWORD=sua_senha_segura
POSTGRES_DB=agenmedi_db

BACKEND_PORT=3333
DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5432/${POSTGRES_DB}?schema=public
JWT_SECRET=sua-chave-jwt-super-secreta

VITE_PORT=5173
VITE_BACKEND_URL=http://localhost:${BACKEND_PORT}
```

#### 3. Instale as dependências

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

#### 4. Configure o banco de dados

```bash
cd backend

# Executa migrations
npx prisma migrate dev

# (Opcional) Popula banco com dados de exemplo
npx prisma db seed
```

#### 5. Inicie os servidores

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Servidor rodando em http://localhost:3333
# Swagger em http://localhost:3333/api/docs
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Aplicação rodando em http://localhost:5173
```

## 🐳 Uso com Docker

A maneira mais simples de executar o projeto é usando Docker Compose.

### Configuração Docker

#### 1. Configure as variáveis de ambiente

```bash
cp .env.example .env
# Edite o arquivo .env conforme necessário
```

#### 2. Construa e inicie os containers

```bash
# Build e start de todos os serviços
docker-compose up --build

# Ou em modo detached
docker-compose up -d
```

#### 3. Execute as migrations

```bash
# Após os containers iniciarem
docker-compose exec backend npx prisma migrate deploy
```

### Serviços Docker

O `docker-compose.yml` configura os seguintes serviços:

- **postgres**: Banco de dados PostgreSQL (porta 5432)
- **backend**: API NestJS (porta 3333)
- **frontend**: Aplicação React com Vite (porta 5173)

### Comandos Docker Úteis

```bash
# Ver logs de um serviço
docker-compose logs -f backend

# Parar os containers
docker-compose down

# Parar e remover volumes
docker-compose down -v

# Rebuild de um serviço específico
docker-compose up --build backend

# Acessar shell do container
docker-compose exec backend sh

# Executar comando Prisma
docker-compose exec backend npx prisma studio
```

## 📜 Scripts Disponíveis

### Backend

```bash
npm run build          # Build para produção
npm run dev            # Modo desenvolvimento com hot-reload
npm run start          # Inicia servidor de produção
npm run start:debug    # Inicia com debugger
npm run lint           # Executa ESLint
npm run format         # Formata código com Prettier
npm run test           # Executa testes unitários
npm run test:watch     # Testes em modo watch
npm run test:cov       # Testes com coverage
npm run test:e2e       # Testes end-to-end
```

### Frontend

```bash
npm run dev            # Servidor de desenvolvimento
npm run build          # Build para produção
npm run preview        # Preview do build de produção
npm run lint           # Executa ESLint
```

### Prisma

```bash
npx prisma generate       # Gera Prisma Client
npx prisma migrate dev    # Cria e aplica migration
npx prisma migrate deploy # Aplica migrations em produção
npx prisma studio         # Abre interface visual do banco
npx prisma db seed        # Popula banco com dados iniciais
npx prisma db push        # Sincroniza schema sem migrations
```

## 📁 Estrutura de Diretórios

### Backend Detalhado

```
backend/
├── prisma/
│   ├── migrations/          # Histórico de migrations
│   ├── schema.prisma        # Schema do banco de dados
│   └── seed.ts              # Script de seed (opcional)
├── src/
│   ├── auth/                # Módulo de autenticação
│   │   ├── guards/          # Guards JWT
│   │   ├── strategies/      # Passport strategies
│   │   └── dto/             # DTOs de auth
│   ├── usuarios/            # Módulo de usuários
│   │   ├── dto/             # CreateUsuarioDto, UpdateUsuarioDto
│   │   ├── entities/        # Usuario entity
│   │   ├── usuarios.controller.ts
│   │   ├── usuarios.service.ts
│   │   └── usuarios.module.ts
│   ├── medicos/             # Módulo de médicos
│   ├── pacientes/           # Módulo de pacientes
│   ├── hospitais/           # Módulo de hospitais
│   ├── especialidades/      # Módulo de especialidades
│   ├── relatorios/          # Módulo de relatórios
│   ├── database/            # Módulo do Prisma
│   │   ├── prisma.service.ts
│   │   └── database.module.ts
│   ├── common/              # Recursos compartilhados
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   └── pipes/
│   ├── config/              # Configurações
│   ├── app.module.ts        # Módulo raiz
│   └── main.ts              # Arquivo de entrada
├── test/                    # Testes E2E
├── .env.example
├── .eslintrc.js
├── .prettierrc
├── nest-cli.json
├── tsconfig.json
├── vitest.config.ts
├── Dockerfile
└── package.json
```

### Frontend Detalhado

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes base (Button, Input, etc)
│   │   ├── layout/          # Header, Footer, Sidebar
│   │   └── forms/           # Formulários reutilizáveis
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Dashboard/
│   │   ├── Medicos/
│   │   ├── Pacientes/
│   │   └── Relatorios/
│   ├── services/
│   │   ├── api.ts           # Configuração axios/fetch
│   │   ├── auth.service.ts
│   │   ├── medico.service.ts
│   │   └── paciente.service.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useApi.ts
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── utils/
│   │   ├── validators.ts
│   │   └── formatters.ts
│   ├── lib/
│   │   └── utils.ts         # cn() e outras utils
│   ├── assets/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── components.json          # Configuração shadcn/ui
├── tsconfig.json
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🔐 Variáveis de Ambiente

### Backend (`.env`)

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | String de conexão PostgreSQL | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Chave secreta para JWT | `sua-chave-super-secreta-123` |
| `JWT_EXPIRES_IN` | Tempo de expiração do token | `7d` (opcional) |
| `BACKEND_PORT` | Porta do servidor | `3333` |
| `NODE_ENV` | Ambiente de execução | `development` ou `production` |

### Frontend (`.env`)

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `VITE_BACKEND_URL` | URL da API backend | `http://localhost:3333` |
| `VITE_PORT` | Porta do dev server | `5173` |

### Docker (`.env` raiz)

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `POSTGRES_USER` | Usuário do PostgreSQL | `agenmedi_user` |
| `POSTGRES_PASSWORD` | Senha do banco | `senha_segura_123` |
| `POSTGRES_DB` | Nome do banco | `agenmedi_db` |

### Workflow de Contribuição

1. **Fork** o repositório
2. **Clone** seu fork:
   ```bash
   git clone https://github.com/seu-usuario/agenmedi-personal.git
   ```
3. **Crie uma branch** para sua feature:
   ```bash
   git checkout -b feature/nome-da-feature
   ```
4. **Commit** suas mudanças:
   ```bash
   git commit -m \"feat: adiciona nova funcionalidade\"
   ```
5. **Push** para sua branch:
   ```bash
   git push origin feature/nome-da-feature
   ```
6. Abra um **Pull Request**

### Convenções de Commit

Este projeto segue o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Apenas documentação
- `style:` Formatação, ponto e vírgula, etc
- `refactor:` Refatoração de código
- `test:` Adição de testes
- `chore:` Manutenção geral

### Código de Conduta

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade

## 📄 Licença

Este projeto está sob a licença **UNLICENSED** (privado). Todos os direitos reservados.

---

**Desenvolvido para facilitar a gestão hospitalar**
