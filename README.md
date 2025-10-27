# 🍇 Aplicativo de Açaí - Full Stack

Aplicativo completo de e-commerce de açaí com React Native (Expo) + Node.js + MongoDB.

## 📱 Frontend (React Native + Expo)

### Tecnologias
- React Native 0.76
- Expo 52
- TypeScript
- React Navigation
- Zod (validação de schemas)
- Context API (gerenciamento de estado)

### Estrutura
```
src/
├── api/              # Comunicação com backend
├── components/       # Componentes reutilizáveis
├── context/          # Context API (CartContext)
├── navigation/       # Navegação do app
├── screens/          # Telas do app
├── schemas/          # Validação com Zod
├── types/            # TypeScript types
└── utils/            # Funções utilitárias
```

### Como rodar o App

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar API:**
Edite `src/api/config.ts` e configure a URL da API conforme seu ambiente:
- iOS Simulator: `http://localhost:3335`
- Android Emulator: `http://10.0.2.2:3335`
- Dispositivo físico: `http://<IP_DA_SUA_MAQUINA>:3335`

3. **Iniciar o app:**
```bash
npm start
```

Depois escolha:
- `i` para iOS
- `a` para Android
- `w` para Web

## 🚀 Backend (Node.js + Express + MongoDB)

API REST completa com CRUD de produtos.

### Tecnologias
- Node.js
- Express
- MongoDB Atlas (Mongoose)
- Socket.io
- Multer (upload de arquivos)
- CORS

### Como rodar o Backend

1. **Acessar pasta do backend:**
```bash
cd backend
```

2. **Instalar dependências:**
```bash
npm install
```

3. **Configurar variáveis de ambiente:**

Copie `.env.example` para `.env`:
```bash
copy .env.example .env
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

4. **Popular banco de dados:**
```bash
npm run seed
```

5. **Iniciar servidor:**
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3335`

## 🔗 Endpoints da API

### Produtos
- `GET /products` - Listar todos os produtos
- `GET /products/:id` - Buscar produto por ID
- `POST /products` - Criar novo produto
- `PUT /products/:id` - Atualizar produto
- `DELETE /products/:id` - Deletar produto

Veja documentação completa em `backend/README.md`

## 🎯 Ordem de Execução

Para testar o app completo:

1. **Primeiro, inicie o backend:**
```bash
cd backend
npm run dev
```

2. **Em outro terminal, inicie o app:**
```bash
npm start
```

3. **Abra o app no simulador/emulador de sua escolha**

## 🧪 Testando

### Testar Backend
Acesse no navegador: `http://localhost:3335/products`

Ou use cURL:
```bash
curl http://localhost:3335/products
```

### Testar App
1. Certifique-se de que o backend está rodando
2. Configure a URL correta em `src/api/config.ts`
3. Inicie o app e navegue pelas telas

## 📝 Funcionalidades

- ✅ Listagem de produtos de açaí
- ✅ Visualização de detalhes do produto
- ✅ Carrinho de compras
- ✅ Adicionar/remover itens do carrinho
- ✅ Cálculo de total
- ✅ API REST completa (CRUD)
- ✅ Validação de dados com Zod
- ✅ Comunicação real-time (Socket.io)

## 🛠️ Desenvolvimento

### Estrutura de Pastas
```
acai-expo-app/
├── backend/          # API Node.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── ...
├── src/              # App React Native
│   ├── api/
│   ├── components/
│   ├── screens/
│   └── ...
└── ...
```

## 🐛 Troubleshooting

**App não conecta ao backend:**
- Verifique se o backend está rodando
- Confirme a URL correta em `src/api/config.ts`
- Para Android Emulator, use `10.0.2.2` ao invés de `localhost`
- Para dispositivo físico, use o IP da máquina na mesma rede

**Erro ao popular banco:**
- Verifique as credenciais no `.env`
- Confirme que seu IP está liberado no MongoDB Atlas
- Teste a conexão usando MongoDB Compass

**Expo não inicia:**
- Execute `npm install` novamente
- Limpe o cache: `expo start -c`
- Verifique se todas as dependências estão instaladas

## 📄 Licença

ISC
