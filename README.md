# Locadora de Veículos — API + Front-end

Sistema de locadora de veículos feito em grupo no curso técnico do SENAI (Projeto Final, Grupo 5). Tem uma API REST em Node.js e uma tela web simples que consome essa API.

## O que o sistema faz
- Cadastro e login de usuários com senha criptografada (bcrypt) e autenticação por token JWT
- Cadastro de clientes e de veículos
- Registro de locações, ligando cliente e veículo
- Validação dos dados de entrada com Zod e tratamento de erros centralizado

## Tecnologias
Node.js, Express 5, Prisma ORM, MySQL/MariaDB, JWT, bcryptjs, Zod, HTML, CSS e JavaScript.

## Estrutura
```
src/
  config/        conexão com o banco (Prisma)
  controllers/   regras de cada recurso (auth, clientes, veículos, locações)
  middlewares/   autenticação, validação e erros
  routes/        rotas da API
  schemas/       validação dos dados (Zod)
prisma/          modelo do banco e migrations
scripts/         criação do banco e dados de exemplo
locadora-frontend.*  tela web
```

## Como rodar
1. Copie `.env.example` para `.env` e preencha os dados do seu MySQL
2. `npm install`
3. `npm run db:create`, depois `npm run prisma:migrate` e `npm run db:seed`
4. `npm run dev`
5. Abra `locadora-frontend.html` no navegador
