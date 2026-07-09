# Teste-Jest

> Repositório de estudo e portfólio focado em **princípios de desenvolvimento web backend** com [NestJS](https://nestjs.com/) e testes automatizados usando [Jest](https://jestjs.io/).

Este projeto é a base de um portfólio backend. No momento ele contém a estrutura inicial de uma API REST, com módulos de domínio, serviços, controladores, DTOs, entidades e testes automatizados — tudo organizado para evoluir em direção a uma aplicação completa e bem testada.

---

## Tecnologias e Ferramentas

- [NestJS](https://nestjs.com/) — framework Node.js para aplicações escaláveis
- [TypeScript](https://www.typescriptlang.org/)
- [Jest](https://jestjs.io/) — testes unitários, cobertura e testes end-to-end
- [Supertest](https://github.com/ladjs/supertest) — testes de integração HTTP
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) — padronização e formatação de código
- Armazenamento em memória (mock) — sem banco de dados configurado ainda

---

## Estrutura do Projeto

```
src/
├── main.ts                  # Ponto de entrada da aplicação
├── app.module.ts            # Módulo raiz
├── app.controller.ts        # Rota raiz (/)
├── app.service.ts           # Serviço raiz
├── app.service.spec.ts      # Teste unitário do AppService
└── modules/
    ├── games/               # Módulo de Jogos
    ├── reviews/             # Módulo de Avaliações
    └── users/               # Módulo de Usuários

    Cada módulo contém:
    ├── *.controller.ts      # Rotas HTTP
    ├── *.service.ts         # Regras de negócio
    ├── *.service.spec.ts    # Testes unitários
    ├── *.module.ts          # Configuração do módulo
    ├── dto/                 # Data Transfer Objects
    └── entities/            # Entidades de domínio

test/
└── app.e2e-spec.ts          # Teste end-to-end da aplicação
```

---

## Domínios da Aplicação

A API está sendo modelada em torno de três domínios principais:

### Users (Usuários)

Criação e consulta de usuários.

- `POST /users` — cria um novo usuário
- `GET /users/:id` — retorna um usuário pelo ID

### Games (Jogos)

Cadastro e listagem de jogos, com cálculo automático de nota média.

- `POST /games` — cadastra um novo jogo
- `GET /games` — lista todos os jogos
- `GET /games/:id` — retorna um jogo pelo ID

### Reviews (Avaliações)

Avaliações feitas por usuários sobre jogos.

- Validação de nota entre 1 e 100
- Verificação da existência do jogo e do usuário
- Recálculo automático da média de notas do jogo

> ⚠️ No momento os dados são mantidos apenas em memória. Reiniciar a aplicação apaga todos os registros.

---

## Testes Automatizados

O foco principal deste repositório é a prática de testes. Atualmente existem:

### Testes Unitários

Localizados ao lado dos serviços (`*.service.spec.ts`), utilizam o módulo de testes do NestJS para isolar a unidade em teste e aplicar mocks quando necessário.

### Testes End-to-End

Localizados em `test/app.e2e-spec.ts`, utilizam `supertest` para subir a aplicação completa e testar as rotas HTTP.

---

## Como Executar

### Requisitos

- Node.js instalado (versão compatível com o NestJS 11)
- npm

### Instalar dependências

```bash
npm install
```

### Iniciar a aplicação

```bash
# Modo desenvolvimento com hot-reload
npm run start:dev

# Modo produção
npm run build
npm run start:prod
```

A aplicação fica disponível em `http://localhost:3000` por padrão (porta pode ser alterada via variável `PORT`).

### Executar os testes

```bash
# Testes unitários
npm test

# Testes unitários em modo observação
npm run test:watch

# Cobertura de testes
npm run test:cov

# Testes end-to-end
npm run test:e2e
```

### Lint e formatação

```bash
# Verificar/corriger problemas de lint
npm run lint

# Formatar código com Prettier
npm run format
```

---

## Estado Atual

O projeto está em fase de construção. O que já funciona:

- Estrutura base de API REST com NestJS
- Módulos de domínio: Users, Games e Reviews
- Regras de negócio iniciais e validações
- Testes unitários com Jest passando

O que ainda está pendente ou pode evoluir:

- Persistência de dados (banco de dados relacional ou NoSQL)
- Validação completa dos DTOs (ex.: class-validator)
- Autenticação e autorização
- Documentação da API (ex.: Swagger)
- Testes end-to-end completos para todos os módulos
- CI/CD, Docker e deploy

---

## Objetivo

Este repositório serve como laboratório para consolidar práticas de desenvolvimento backend, com ênfase em:

- Arquitetura modular e escalável
- Injeção de dependências
- Separação de responsabilidades
- Testes automatizados como parte do ciclo de desenvolvimento
- Princípios de código limpo e bem estruturado

---

## Licença

UNLICENSED

---

_Feito com foco em aprendizado e boas práticas de desenvolvimento backend._
