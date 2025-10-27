# 🚀 Guia Rápido de Início

Este guia vai te ajudar a rodar o projeto em poucos passos.

## ⚡ Início Rápido (5 minutos)

### 1️⃣ Configurar Backend

```bash
# Entrar na pasta do backend
cd backend

# Instalar dependências
npm install

# Criar arquivo .env
copy .env.example .env

# ⚠️ IMPORTANTE: Edite o arquivo .env com suas credenciais do MongoDB Atlas
# Abra o arquivo .env e preencha:
#   DB_USER=seu_usuario
#   DB_PASS=@sua_senha
#   DB_CLUSTER1=@cluster0.xxxxx.mongodb.net
```

### 2️⃣ Popular Banco de Dados

```bash
# Popular banco com produtos iniciais
npm run seed
```

Você deve ver algo como:
```
✅ Conectado ao MongoDB Atlas
🗑️  Produtos antigos removidos
✅ 6 produtos inseridos com sucesso!
   - Açaí Bowl Tradicional (R$ 18.90)
   - Açaí Bowl Premium (R$ 24.90)
   ...
```

### 3️⃣ Iniciar Backend

```bash
# Iniciar servidor de desenvolvimento
npm run dev
```

Você deve ver:
```
Conectado ao MongoDBAtlas
Servidor rodando na porta 3335
```

**✅ Backend está pronto! Mantenha este terminal aberto.**

### 4️⃣ Configurar App (em outro terminal)

```bash
# Voltar para a raiz do projeto
cd ..

# Instalar dependências do app
npm install
```

### 5️⃣ Configurar URL da API

Edite o arquivo `src/api/config.ts`:

**Para iOS Simulator:**
```typescript
const API_URL = 'http://localhost:3335';
```

**Para Android Emulator:**
```typescript
const API_URL = 'http://10.0.2.2:3335';
```

**Para dispositivo físico:**
```typescript
const API_URL = 'http://192.165.1.XXX:3335'; // Use o IP da sua máquina
```

### 6️⃣ Iniciar App

```bash
# Iniciar Expo
npm start
```

Depois pressione:
- `i` para iOS Simulator
- `a` para Android Emulator
- `w` para Web

**✅ Pronto! O app está rodando e conectado ao backend.**

---

## 🧪 Testar se está funcionando

### Testar Backend

Abra seu navegador em:
```
http://localhost:3335/products
```

Você deve ver um JSON com os produtos.

### Testar App

1. O app deve abrir automaticamente
2. Você verá a lista de produtos carregados do backend
3. Clique em um produto para ver detalhes
4. Adicione ao carrinho
5. Veja o carrinho

---

## 🔧 Se algo der errado

### Backend não conecta ao MongoDB
- Verifique se o arquivo `.env` está preenchido corretamente
- Confirme que seu IP está liberado no MongoDB Atlas
- Teste a string de conexão no MongoDB Compass

### App não conecta ao backend
1. Verifique se o backend está rodando (terminal 1)
2. Confirme a URL em `src/api/config.ts`
3. Para Android, use `10.0.2.2` ao invés de `localhost`

### Porta 3335 já está em uso
- Mate o processo existente
- Ou altere a porta no `.env` do backend E em `src/api/config.ts` do app

---

## 📋 Checklist

Antes de rodar o app, certifique-se:

- [ ] MongoDB Atlas configurado
- [ ] Arquivo `.env` criado e preenchido
- [ ] Dependências do backend instaladas (`npm install`)
- [ ] Banco de dados populado (`npm run seed`)
- [ ] Backend rodando (`npm run dev`)
- [ ] Dependências do app instaladas
- [ ] URL da API configurada em `src/api/config.ts`
- [ ] App iniciado (`npm start`)

---

## 🎯 Próximos Passos

Agora que tudo está funcionando:

1. **Explore a API**: Teste os endpoints em `backend/README.md`
2. **Modifique produtos**: Use POST/PUT/DELETE para gerenciar produtos
3. **Customize o app**: Altere cores, layouts, adicione features
4. **Aprenda mais**: Veja a documentação completa no `README.md`

---

## 💡 Dicas

- Use **Postman** ou **Thunder Client** para testar a API
- Use **MongoDB Compass** para visualizar o banco de dados
- Use **Expo Go** no celular para testar em dispositivo real
- Mantenha sempre o backend rodando enquanto testa o app

**Boa sorte! 🚀**
