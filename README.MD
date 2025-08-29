# F1 API 🏎️🏁

### Descrição 📝
A **F1 API** é uma API minimalista de Fórmula 1, construída para fins de aprendizado. Ela fornece informações sobre **times** e **pilotos**, permitindo que aplicações front-end consumam esses dados de forma simples.  

### Tecnologias 💻
- TypeScript
- Node.js
- Fastify
- Projeto estruturado em um único arquivo: `server.ts`

### Funcionalidades ⚙️
- Listar todos os **times** de Fórmula 1.
- Listar todos os **pilotos** de Fórmula 1.
- Filtrar pilotos por **id**

### Instalação 📦
1. Clone o repositório:
   ```bash
   git clone https://github.com/user-thiagom/f1-api.git

2. Entre na pasta do projeto:

   ```bash
   cd f1-api
   ```
3. Instale as dependências:

   ```bash
   npm install
   ```
4. Rode a API:

   ```bash
   npm run start:watch
   ```

   > A API estará disponível em `http://localhost:3333` por padrão.

### Endpoints 🔗

* **GET /teams**
  Retorna uma lista com todos os times de Fórmula 1.

* **GET /drivers**
  Retorna uma lista com todos os pilotos de Fórmula 1.

* **GET /drivers/:id**
  Retorna um piloto com o id passado.