# Desafio Frontend

> Uma aplicação moderna e completa para gerenciamento de usuários com autenticação JWT, controle de permissões e operações CRUD.

![Sistema de Usuários](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?logo=typescript)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5.27.1-blue?logo=antdesign)
![Vite](https://img.shields.io/badge/Vite-7.1.2-purple?logo=vite)

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Credenciais de Teste](#credenciais-de-teste)
- [API Endpoints](#api-endpoints)
- [Contribuição](#contribuição)
- [Licença](#licença)

### ✨ Principais Características

- 🔐 **Autenticação JWT** com renovação automática de sessão
- 👥 **Controle de Acesso** baseado em roles (Admin/User)
- 🎨 **Tema Claro/Escuro** com persistência local
- 📱 **Design Responsivo** para todos os dispositivos
- 🔄 **Cache Inteligente** com React Query
- 🌐 **Internacionalização** em Português Brasileiro
- ⚡ **Performance Otimizada** com lazy loading

## 🚀 Tecnologias Utilizadas

### Core Framework
- **React** `18.3.1` - Biblioteca principal para construção da UI
- **TypeScript** `5.9.2` - Superset do JavaScript com tipagem estática
- **Vite** `7.1.2` - Bundler e servidor de desenvolvimento ultrarrápido

### Gerenciamento de Estado & Dados
- **React Query (TanStack Query)** `5.84.2` - Cache e sincronização de estado servidor
- **React Context API** - Gerenciamento de estado global (autenticação e tema)

### Interface de Usuário
- **Ant Design** `5.27.1` - Biblioteca de componentes visuais enterprise
- **@ant-design/icons** `6.0.0` - Conjunto de ícones do Ant Design
- **TailwindCSS** `3.4.17` - Framework CSS utility-first
- **Tailwind Merge** `2.6.0` - Utilitário para merge de classes do Tailwind

### Roteamento & Navegação
- **React Router DOM** `6.30.1` - Biblioteca de roteamento declarativo

### Requisições HTTP
- **Axios** `1.11.0` - Cliente HTTP baseado em promises

### Utilitários & Validação
- **Day.js** `1.11.13` - Biblioteca para manipulação de datas
- **Class Variance Authority** `0.7.1` - Criação de variantes de componentes
- **clsx** `2.1.1` - Utilitário para concatenação condicional de classes

### Desenvolvimento & Build
- **@vitejs/plugin-react-swc** `4.0.0` - Plugin Vite com SWC para React
- **ESBuild** - Bundler extremamente rápido
- **PostCSS** `8.5.6` - Ferramenta para transformação de CSS
- **Autoprefixer** `10.4.21` - Plugin para adicionar prefixos CSS automaticamente

### Testes
- **Vitest** `3.2.4` - Framework de testes unitários ultrarrápido

### Backend (Fusão com Express)
- **Express** `5.1.0` - Framework web para Node.js
- **CORS** `2.8.5` - Middleware para Cross-Origin Resource Sharing
- **Dotenv** `17.2.1` - Carregamento de variáveis de ambiente

## 🎯 Funcionalidades

### 🔐 Autenticação & Segurança
- [x] Login com validação de formulário
- [x] Autenticação JWT via DummyJSON API
- [x] Renovação automática de sessão (a cada 9 minutos)
- [x] Controle de acesso baseado em roles (Admin/User)
- [x] Rotas protegidas com redirecionamento automático
- [x] Logout seguro com limpeza de dados

### 👥 Gerenciamento de Usuários
- [x] Dashboard com lista paginada de usuários
- [x] Busca em tempo real por nome/usuário
- [x] Filtros personalizáveis (10/20/50 itens por página)
- [x] Visualização detalhada de perfis de usuários
- [x] CRUD completo (Create, Read, Update, Delete)
- [x] Validação de formulários com feedback visual

### 🎨 Interface & Experiência do Usuário
- [x] Tema claro/escuro com switch no header
- [x] Persistência de preferências no localStorage
- [x] Design responsivo para mobile, tablet e desktop
- [x] Notificações visuais para todas as ações
- [x] Loading states e feedback de erro
- [x] Interface em Português Brasileiro

### 🔒 Controle de Permissões
- [x] **Usuário Common**: Visualização de outros usuários
- [x] **Administrador**: Acesso total (CRUD + visualização completa)
- [x] Proteção de rotas baseada em roles
- [x] Interface adaptada conforme permissões

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18.0 ou superior)
- **PNPM** (recomendado) ou **npm**
- **Git**

```bash
# Verificar versões instaladas
node --version
pnpm --version
git --version
```

## 🛠️ Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd sistema-gerenciamento-usuarios
```

### 2. Instale as dependências
```bash
# Usando PNPM (recomendado)
pnpm install

# Ou usando NPM
npm install
```

### 3. Configure as variáveis de ambiente (opcional)
```bash
# Crie um arquivo .env na raiz do projeto
cp .env.example .env
```

### 4. Execute o projeto em modo de desenvolvimento
```bash
# Usando PNPM
pnpm dev

# Ou usando NPM
npm run dev
```

### 5. Acesse a aplicação
Abra seu navegador e acesse: `http://localhost:8080`

## 🖥️ Como Usar

### 1. **Acesso ao Sistema**
- Acesse a URL da aplicação
- Use uma das credenciais de teste (veja seção abaixo)
- Faça login para acessar o dashboard

### 2. **Dashboard Principal**
- Visualize a lista de usuários com paginação
- Use a barra de busca para filtrar usuários
- Ajuste o número de itens por página (10/20/50)
- Alterne entre tema claro e escuro

### 3. **Visualização de Usuários**
- Clique no ícone "👁️" para ver detalhes completos
- Visualize informações pessoais, contato e profissionais

### 4. **Gerenciamento (Admin)**
- **Criar**: Use o botão "Novo Usuário"
- **Editar**: Clique no ícone "✏️" 
- **Excluir**: Clique no ícone "🗑️" e confirme

### 5. **Configurações**
- Use o switch no header para alternar temas
- Clique no avatar para acessar opções do usuário
- Faça logout através do menu dropdown

## 📁 Estrutura do Projeto

```
├── client/                     # Frontend React
│   ├── components/            # Componentes reutilizáveis
│   │   ├── ui/               # Componentes base do UI
│   │   ├── DashboardLayout.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── UserFormModal.tsx
│   ├── contexts/             # Contextos do React
│   │   ├── AuthContext.tsx   # Gerenciamento de autenticação
│   │   └── ThemeContext.tsx  # Gerenciamento de tema
│   ├── pages/                # Páginas/Rotas
│   │   ├── Dashboard.tsx     # Lista de usuários
│   │   ├── Login.tsx         # Página de login
│   │   ├── UserDetails.tsx   # Detalhes do usuário
│   │   └── NotFound.tsx      # Página 404
│   ├── services/             # Serviços e APIs
│   │   ├── api.ts           # Configuração do Axios
│   │   ├── authService.ts   # Serviços de autenticação
│   │   └── usersService.ts  # Serviços de usuários
│   ├── App.tsx              # Componente raiz
│   └── global.css           # Estilos globais
├── server/                   # Backend Express
│   ├── routes/              # Rotas da API
│   └── index.ts             # Servidor principal
├── shared/                   # Tipos compartilhados
│   ├── api.ts               # Interfaces da API
│   └── auth.ts              # Tipos de autenticação
├── public/                   # Arquivos estáticos
├── package.json             # Dependências e scripts
├── tailwind.config.ts       # Configuração do Tailwind
├── vite.config.ts           # Configuração do Vite
└── README.md               # Este arquivo
```

## 🔑 Credenciais de Teste

O sistema utiliza a API DummyJSON para demonstração. Use as seguintes credenciais:

### 👨‍💼 Administrador
```
Usuário: emilys
Senha: emilyspass
```
**Permissões**: Acesso completo ao sistema (visualizar, criar, editar, excluir usuários)

### 👤 Usuário Comum
```
Usuário: michaelw  
Senha: michaelwpass
```
**Permissões**: Apenas visualização de usuários

## 🌐 API Endpoints

O sistema consome a [DummyJSON API](https://dummyjson.com/) com os seguintes endpoints:

### Autenticação
- `POST /auth/login` - Realizar login
- `GET /auth/me` - Obter dados do usuário autenticado
- `POST /auth/refresh` - Renovar token JWT

### Usuários
- `GET /users` - Listar usuários (com paginação e busca)
- `GET /users/{id}` - Obter usuário específico
- `POST /users/add` - Criar novo usuário
- `PUT /users/{id}` - Atualizar usuário
- `DELETE /users/{id}` - Excluir usuário

## 🎨 Temas e Customização

### Cores do Sistema
O sistema suporta tema claro e escuro com as seguintes cores principais:

**Tema Claro:**
- Primário: `#1890ff` (Azul)
- Background: `#ffffff`
- Texto: `#000000`

**Tema Escuro:**
- Primário: `#1890ff` (Azul)
- Background: `#141414`
- Texto: `#ffffff`

### Personalizando Temas
Para personalizar as cores, edite:
- `client/global.css` - Variáveis CSS
- `client/contexts/ThemeContext.tsx` - Configuração do Ant Design
- `tailwind.config.ts` - Configuração do Tailwind

## 📚 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev                    # Inicia servidor de desenvolvimento
pnpm build                  # Build de produção
pnpm start                  # Inicia servidor de produção
pnpm preview               # Preview do build de produção

# Qualidade de Código
pnpm typecheck             # Verificação de tipos TypeScript
pnpm test                  # Executa testes unitários
pnpm format.fix            # Formatação de código com Prettier

# Build Avançado
pnpm build:client          # Build apenas do frontend
pnpm build:server          # Build apenas do backend
```
### Build Manual
```bash
pnpm build
# Os arquivos estarão em /dist
```


## 🙏 Agradecimentos

- [DummyJSON](https://dummyjson.com/) - API de demonstração
- [Ant Design](https://ant.design/) - Biblioteca de componentes
- [TailwindCSS](https://tailwindcss.com/) - Framework CSS
- [React Query](https://tanstack.com/query) - Gerenciamento de estado servidor
- [Vite](https://vitejs.dev/) - Ferramenta de build

---

<div align="center">


</div>
