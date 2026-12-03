# 📚 Biblioteca Pessoal — API REST de Livros com SQLite, MVC, Autenticação e Controle de Acesso (Parte 3)

API RESTful completa com operações **CRUD** (*Create, Read, Update, Delete*), **autenticação baseada em sessão/cookies** e **controle de acesso por papéis** desenvolvida em **Node.js** e **Express**, estruturada no padrão arquitetural **MVC** (*Models, Controllers, Routes* + *Middlewares*), com persistência relacional em **SQLite** (`better-sqlite3`) e **CORS com credenciais** para consumo por uma interface web desacoplada.

Projeto desenvolvido como atividade prática da disciplina de **Desenvolvimento Web 2** (Curso Técnico em Informática para Internet — IFCE Campus Maranguape).

---

## 🚀 Funcionalidades

- **Persistência relacional em SQLite:** Três tabelas (`autores`, `livros` e `usuarios`) com integridade referencial ativa (`PRAGMA foreign_keys = ON`), modo `WAL`, unicidade *case-insensitive* (`COLLATE NOCASE`) em `livros.titulo` e `usuarios.email`, e restrição `CHECK (papel IN ('user', 'admin'))`.
- **Povoamento inicial (`Seed`):** Script idempotente (`npm run seed`) que popula o banco com 5 autores clássicos, 12 obras literárias e 2 usuários de teste (`admin` e `user`) sem duplicidade (`INSERT OR IGNORE`).
- **Autenticação segura com `bcrypt`:** Senhas armazenadas exclusivamente como *hash* (`$2b$10$...`), nunca em texto puro. O cadastro (`POST /auth/register`) ignora qualquer campo `papel` enviado pelo cliente (todo novo cadastro nasce como `user`), e o login (`POST /auth/login`) retorna mensagem uniforme (`401 Credenciais inválidas`) tanto para e-mail inexistente quanto para senha incorreta.
- **Sessões e cookies (`express-session`):** Estado de login mantido no servidor e identificado pelo cookie `connect.sid` configurado com `httpOnly: true`, `sameSite: 'lax'` e validade de 2 horas. Inclui verificação de sessão ativa (`GET /auth/me`) e encerramento (`POST /auth/logout`).
- **Controle de acesso com middlewares:**
  - `exigirLogin`: bloqueia acessos sem sessão válida com `401 Unauthorized`.
  - `exigirPapel('admin')`: bloqueia usuários autenticados sem permissão com `403 Forbidden`.
  - Leitura pública (`GET`), criação/edição apenas para usuários logados (`POST`/`PUT`) e exclusão restrita a administradores (`DELETE`).
- **Listagem de livros com `INNER JOIN` e filtros dinâmicos:** Retorna o nome do autor junto aos dados do livro e suporta filtros combináveis por query string (`?autor=3&titulo=dom`).
- **Listagem de autores e livros por autor:** Endpoints dedicados (`GET /autores` e `GET /autores/:id/livros`).
- **Front-end desacoplado com CORS e credenciais:** Interface servida via **Live Server** (`http://localhost:5500`) consumindo a API (`http://localhost:3000`) com `credentials: 'include'` no `fetch` e `origin: 'http://localhost:5500'` + `credentials: true` no servidor, ajustando a tela dinamicamente conforme o login e o papel do usuário.

---

## 🛠️ Tecnologias Utilizadas

- **Back-end:** Node.js, Express (`express.Router`), `cors`, `bcrypt`, `express-session`
- **Banco de Dados:** SQLite com `better-sqlite3` (consultas parametrizadas com `?` contra *SQL Injection*)
- **Front-end:** HTML5, CSS3, JavaScript (ES6+, `fetch` com `credentials: 'include'`, `async/await`)
- **Ferramentas de Desenvolvimento:** `nodemon`, Live Server (VS Code), Thunder Client

---

## 📁 Estrutura do Projeto

O repositório mantém a versão anterior em `livros-parte2/` e a versão atual completa em `livros-parte3/`:

```text
livros-parte3/
├── backend/
│   ├── controllers/
│   │   ├── auth-controller.js     # Cadastro, login, sessão atual (/me) e logout
│   │   ├── autores-controller.js  # Regras HTTP e respostas dos autores
│   │   └── livros-controller.js   # Validações, tratamento de erros e respostas HTTP dos livros
│   ├── data/
│   │   └── livros.sqlite          # Banco de dados SQLite (gerado automaticamente, ignorado no Git)
│   ├── middlewares/
│   │   └── autenticacao.js        # Middlewares exigirLogin (401) e exigirPapel (403)
│   ├── models/
│   │   ├── autor-model.js         # Consultas SQL da tabela autores
│   │   ├── livro-model.js         # Consultas SQL (JOIN, filtros e CRUD) da tabela livros
│   │   └── usuario-model.js       # Consultas SQL da tabela usuarios (sem expor senha_hash)
│   ├── routes/
│   │   ├── auth-routes.js         # Definição das rotas de /auth
│   │   ├── autores-routes.js      # Definição das rotas de /autores
│   │   └── livros-routes.js       # Definição das rotas de /livros com proteção por middleware
│   ├── .gitignore                 # Ignora node_modules/ e data/
│   ├── db.js                      # Conexão SQLite, PRAGMAs, DDL das tabelas e autores iniciais
│   ├── package.json               # Dependências e scripts (start, dev, seed)
│   ├── seed.js                    # Script para popular o banco com livros e usuários de teste
│   └── server.js                  # Configuração do Express, CORS, sessões, rotas e erros
└── frontend/
    ├── index.html                 # Interface com área de login, formulário e tabela de livros
    ├── scripts/
    │   └── app.js                 # Consumo da API (http://localhost:3000) com credentials: 'include'
    └── styles/
        └── styles.css             # Estilização da aplicação
```

---

## ⚙️ Instalação e Execução

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada).
- Extensão **Live Server** no VS Code para servir o front-end.

### Passo a passo

1. **Clone este repositório e acesse a pasta do back-end da Parte 3:**
   ```bash
   git clone https://github.com/douglaskaran04-ifce/livros-api.git
   cd livros-api/livros-parte3/backend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Popule o banco de dados com os registros iniciais:**
   ```bash
   npm run seed
   ```
   *(Este comando cria automaticamente a pasta `data/`, o arquivo `livros.sqlite`, os 5 autores, os 12 livros e os 2 usuários iniciais).*

4. **Inicie o servidor da API:**
   ```bash
   npm run dev
   ```
   *(Ou `npm start` para execução padrão sem nodemon).* A API estará disponível em `http://localhost:3000`.

5. **Inicie o front-end:**
   - Abra `livros-parte3/frontend/index.html` com o **Live Server** no VS Code.
   - Acesse usando **`http://localhost:5500`** (não `127.0.0.1`), pois o CORS com cookies exige origem exata.
   - *Dica:* para o Live Server abrir sempre por `localhost`, adicione no `settings.json` do VS Code:
     ```json
     "liveServer.settings.host": "localhost"
     ```

### Usuários de teste (criados pelo `seed`)

| E-mail | Senha | Papel | Permissões |
| :--- | :--- | :--- | :--- |
| `user@exemplo.com` | `user123` | `user` | Consultar, cadastrar e editar livros |
| `admin@exemplo.com` | `admin123` | `admin` | Consultar, cadastrar, editar e excluir livros |

---

## 🔌 Documentação dos Endpoints

### Autenticação (`/auth`)

| Método | Rota | Acesso | Descrição | Corpo (JSON) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Público | Cadastra novo usuário (sempre com papel `user`) | `{ "email", "senha" }` | `201 Created` / `400` / `409` |
| `POST` | `/auth/login` | Público | Autentica usuário e inicia sessão (`connect.sid`) | `{ "email", "senha" }` | `200 OK` / `400` / `401` |
| `GET` | `/auth/me` | Logado | Retorna `id`, `email` e `papel` da sessão ativa | — | `200 OK` / `401` |
| `POST` | `/auth/logout` | Público | Destrói a sessão no servidor e limpa o cookie | — | `204 No Content` |

### Autores (`/autores`) e Livros (`/livros`)

| Método | Rota | Acesso | Descrição | Corpo (JSON) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/autores` | Público | Lista todos os autores ordenados por nome | — | `200 OK` |
| `GET` | `/autores/:id/livros` | Público | Lista todos os livros de um autor específico | — | `200 OK` / `400` / `404` |
| `GET` | `/livros` | Público | Lista livros com nome do autor (`?autor=ID&titulo=TEXTO`) | — | `200 OK` |
| `GET` | `/livros/:id` | Público | Retorna um livro específico pelo `ID` | — | `200 OK` / `400` / `404` |
| `POST` | `/livros` | Logado | Cadastra um novo livro (retorna cabeçalho `Location`) | `{ "titulo", "ano", "autor_id" }` | `201 Created` / `400` / `401` / `409` |
| `PUT` | `/livros/:id` | Logado | Atualiza os dados de um livro existente | `{ "titulo", "ano", "autor_id" }` | `200 OK` / `400` / `401` / `404` / `409` |
| `DELETE` | `/livros/:id` | Admin | Remove um livro do banco de dados | — | `204 No Content` / `400` / `401` / `403` / `404` |

### Exemplos de Requisições (`curl`)

#### Fazer login e salvar o cookie de sessão (`POST /auth/login`)
```bash
curl -c cookies.txt -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@exemplo.com", "senha": "admin123"}'
```

#### Consultar o usuário autenticado (`GET /auth/me`)
```bash
curl -b cookies.txt http://localhost:3000/auth/me
```

#### Cadastrar um livro autenticado (`POST /livros`)
```bash
curl -b cookies.txt -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Esaú e Jacó", "ano": 1904, "autor_id": 1}'
```

#### Excluir um livro como administrador (`DELETE /livros/13`)
```bash
curl -b cookies.txt -X DELETE http://localhost:3000/livros/13
```

#### Encerrar a sessão (`POST /auth/logout`)
```bash
curl -b cookies.txt -X POST http://localhost:3000/auth/logout
```

---

## 🗺️ Roadmap do Projeto

- [x] **Parte 1:** API REST completa em memória + Front-end integrado com `fetch`.
- [x] **Parte 2:** Persistência relacional com **SQLite**, arquitetura **MVC**, rotas modulares com `express.Router` e comunicação via **CORS**.
- [x] **Parte 3:** Autenticação com `bcrypt` e sessões (`express-session`), controle de acesso por papel (`401`/`403`) e CORS com credenciais.

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais. Sinta-se à vontade para utilizá-lo como referência de estudos.
