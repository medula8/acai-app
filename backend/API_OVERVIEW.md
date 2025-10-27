# 📊 Visão Geral da API de Produtos

## 🎯 Arquitetura MVC

```
┌─────────────┐
│   Cliente   │  (React Native App)
└──────┬──────┘
       │ HTTP/REST
       ▼
┌─────────────┐
│   Routes    │  Product.routes.js
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Controllers │  Product.controller.js
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Models    │  Product.js (Mongoose)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  MongoDB    │  Atlas Cloud Database
└─────────────┘
```

## 📁 Arquivos Criados

### Backend
```
backend/
├── models/
│   └── Product.js              ✅ Model do Produto
├── controllers/
│   └── Product.controller.js   ✅ Lógica CRUD
├── routes/
│   ├── Product.routes.js       ✅ Rotas da API
│   └── index.js                ✅ Registradas
├── seed.js                     ✅ Popular DB
├── .env.example                ✅ Template env vars
└── README.md                   ✅ Documentação completa
```

### Frontend (Integração)
```
src/
├── api/
│   ├── config.ts               ✅ Configuração da API
│   └── products.ts             ✅ CRUD functions
```

## 🔄 Fluxo de Dados

### Listar Produtos
```
App (HomeScreen)
  └─> fetchProducts()
      └─> GET /products
          └─> ProductController.index()
              └─> Product.find()
                  └─> MongoDB
```

### Criar Produto
```
Client
  └─> createProduct(data)
      └─> POST /products
          └─> ProductController.store()
              └─> Product.create()
                  └─> MongoDB
```

## 📋 Schema do Produto

```javascript
{
  _id: ObjectId,           // Gerado automaticamente
  name: String,            // Min 3 chars, required
  description: String,     // Min 10 chars, required
  price: Number,           // Min 0.01, required
  image: String,           // URL, required
  category: String,        // Required
  size: String,            // Optional
  createdAt: Date,         // Auto timestamp
  updatedAt: Date          // Auto timestamp
}
```

## 🚦 Códigos de Status HTTP

| Código | Situação                        |
|--------|---------------------------------|
| 200    | ✅ Sucesso (GET, PUT, DELETE)   |
| 201    | ✅ Criado (POST)                |
| 400    | ❌ Dados inválidos              |
| 404    | ❌ Produto não encontrado       |
| 500    | ❌ Erro interno do servidor     |

## 🔐 Validações

### No Backend (Mongoose)
- `name`: mínimo 3 caracteres
- `description`: mínimo 10 caracteres
- `price`: maior que 0.01
- Campos required: name, description, price, image, category

### No Frontend (Zod)
- `id`: string não vazia
- `name`: mínimo 3 caracteres
- `description`: mínimo 10 caracteres
- `price`: número positivo >= 0.01
- `image`: URL válida
- `category`: string não vazia
- `size`: opcional

## 📦 Dados de Exemplo

```json
{
  "name": "Açaí Bowl Tradicional",
  "description": "Açaí puro batido com banana, coberto com granola crocante, banana fatiada e mel.",
  "price": 18.90,
  "image": "https://images.unsplash.com/photo-1684403620650...",
  "category": "Bowl",
  "size": "300ml"
}
```

## 🧪 Testando CRUD Completo

### 1. CREATE (POST)
```bash
curl -X POST http://localhost:3335/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Açaí Especial",
    "description": "Delicioso açaí com toppings especiais",
    "price": 25.00,
    "image": "https://example.com/acai.jpg",
    "category": "Bowl",
    "size": "500ml"
  }'
```

### 2. READ (GET)
```bash
# Listar todos
curl http://localhost:3335/products

# Buscar por ID
curl http://localhost:3335/products/507f1f77bcf86cd799439011

# Filtrar por categoria
curl http://localhost:3335/products?category=Bowl
```

### 3. UPDATE (PUT)
```bash
curl -X PUT http://localhost:3335/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 19.90,
    "size": "400ml"
  }'
```

### 4. DELETE
```bash
curl -X DELETE http://localhost:3335/products/507f1f77bcf86cd799439011
```

## 🎨 Boas Práticas Aplicadas

✅ **Separação de Responsabilidades**
   - Routes → Controllers → Models

✅ **Validação em Camadas**
   - Frontend (Zod) + Backend (Mongoose)

✅ **Tratamento de Erros**
   - Try/catch em todos os controllers
   - Mensagens de erro descritivas

✅ **RESTful API**
   - Verbos HTTP corretos
   - Recursos bem nomeados
   - Status codes apropriados

✅ **Documentação**
   - README completo
   - Comentários no código
   - Exemplos de uso

✅ **Segurança**
   - .env para credenciais
   - CORS configurado
   - Validação de inputs

✅ **DX (Developer Experience)**
   - Scripts npm organizados
   - Seed para dados iniciais
   - Guia rápido de início

## 🔗 Integração Frontend-Backend

### Conversão de IDs
```typescript
// Backend retorna _id (MongoDB)
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Açaí Bowl"
}

// Frontend converte para id
{
  "id": "507f1f77bcf86cd799439011",
  "name": "Açaí Bowl"
}
```

### Configuração Multi-Ambiente
```typescript
// iOS Simulator
const API_URL = 'http://localhost:3335';

// Android Emulator  
const API_URL = 'http://10.0.2.2:3335';

// Dispositivo Físico
const API_URL = 'http://192.168.1.100:3335';
```

## 📈 Próximas Melhorias Sugeridas

- [ ] Autenticação (JWT)
- [ ] Paginação nos listagens
- [ ] Upload de imagens (atualmente URLs)
- [ ] Busca avançada (por nome, preço, etc)
- [ ] Cache de produtos
- [ ] Rate limiting
- [ ] Testes automatizados
- [ ] Deploy (Heroku, Vercel, etc)

## 🎓 Aprendizado

Este projeto demonstra:
- ✅ CRUD completo e funcional
- ✅ Integração frontend-backend
- ✅ Arquitetura MVC
- ✅ RESTful API
- ✅ Validação de dados
- ✅ Banco de dados NoSQL
- ✅ Boas práticas de desenvolvimento
