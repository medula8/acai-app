# Backend API - Aplicativo de Açaí

API REST para gerenciamento de produtos de açaí, desenvolvida com Node.js, Express e MongoDB.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB Atlas** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **Socket.io** - Comunicação em tempo real
- **Multer** - Upload de arquivos
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Variáveis de ambiente

## 📁 Estrutura do Projeto

```
backend/
├── config/          # Configurações (upload, etc)
├── controllers/     # Lógica de negócio
├── models/          # Modelos do MongoDB
├── routes/          # Rotas da API
├── uploads/         # Arquivos enviados
├── index.js         # Arquivo principal
├── seed.js          # Script para popular DB
└── .env             # Variáveis de ambiente
```

## 🛠️ Configuração

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do MongoDB Atlas:

```env
PORT=3335
DB_USER=seu_usuario
DB_PASS=@sua_senha
DB_NAME=acai_db
DB_CLUSTER1=@cluster0.xxxxx.mongodb.net
DB_CLUSTER2=retryWrites=true&w=majority
```

### 3. Popular o banco de dados

Execute o script de seed para adicionar produtos iniciais:

```bash
npm run seed
```

### 4. Iniciar o servidor

**Modo desenvolvimento (com nodemon):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3335`

## 📡 Endpoints da API de Produtos

### Listar todos os produtos
```http
GET /products
```

**Query Parameters (opcionais):**
- `category` - Filtrar por categoria

**Resposta de sucesso (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Açaí Bowl Tradicional",
    "description": "Açaí puro batido com banana...",
    "price": 18.90,
    "image": "https://...",
    "category": "Bowl",
    "size": "300ml",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Buscar produto por ID
```http
GET /products/:id
```

**Resposta de sucesso (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Açaí Bowl Tradicional",
  "description": "Açaí puro batido com banana...",
  "price": 18.90,
  "image": "https://...",
  "category": "Bowl",
  "size": "300ml"
}
```

**Resposta de erro (404):**
```json
{
  "error": "Produto não encontrado"
}
```

### Criar novo produto
```http
POST /products
```

**Body:**
```json
{
  "name": "Açaí Bowl Tradicional",
  "description": "Açaí puro batido com banana...",
  "price": 18.90,
  "image": "https://...",
  "category": "Bowl",
  "size": "300ml"
}
```

**Resposta de sucesso (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Açaí Bowl Tradicional",
  ...
}
```

**Resposta de erro (400):**
```json
{
  "error": "Campos obrigatórios: name, description, price, image, category"
}
```

### Atualizar produto
```http
PUT /products/:id
```

**Body (campos opcionais):**
```json
{
  "name": "Novo Nome",
  "price": 19.90
}
```

**Resposta de sucesso (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Novo Nome",
  "price": 19.90,
  ...
}
```

### Deletar produto
```http
DELETE /products/:id
```

**Resposta de sucesso (200):**
```json
{
  "message": "Produto deletado com sucesso"
}
```

## 🧪 Testando a API

Você pode testar os endpoints usando:

- **Navegador** - Para GET requests: `http://localhost:3335/products`
- **Postman** - Para todos os métodos HTTP
- **cURL** - Linha de comando
- **Thunder Client** - Extensão do VS Code

### Exemplos com cURL:

**Listar produtos:**
```bash
curl http://localhost:3335/products
```

**Criar produto:**
```bash
curl -X POST http://localhost:3335/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Açaí Test",
    "description": "Produto de teste",
    "price": 15.90,
    "image": "https://example.com/image.jpg",
    "category": "Bowl",
    "size": "300ml"
  }'
```

## 🔄 Integração com o App Mobile

O app React Native consome esta API através do arquivo `src/api/products.ts`.

Para testar em diferentes ambientes:

- **iOS Simulator:** Use `localhost` ou `127.0.0.1`
- **Android Emulator:** Use `10.0.2.2` (mapeia para localhost do host)
- **Dispositivo físico:** Use o IP da sua máquina na rede local

Configure o IP em `src/api/config.ts` no app.

## 📝 Boas Práticas Implementadas

✅ Separação de responsabilidades (MVC)  
✅ Validações de entrada  
✅ Tratamento de erros  
✅ Códigos de status HTTP apropriados  
✅ Timestamps automáticos (createdAt, updatedAt)  
✅ Query parameters para filtros  
✅ Documentação clara de endpoints  

## 🐛 Troubleshooting

**Erro de conexão com MongoDB:**
- Verifique se suas credenciais no `.env` estão corretas
- Confirme que seu IP está liberado no MongoDB Atlas
- Teste a string de conexão no MongoDB Compass

**Porta já em uso:**
- Altere a porta no arquivo `.env`
- Ou mate o processo usando a porta 3335

**CORS error no app:**
- Verifique se o servidor está rodando
- Confirme que o CORS está habilitado no `index.js`

## 📄 Licença

ISC
