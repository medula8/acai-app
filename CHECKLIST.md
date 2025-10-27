# ✅ Checklist de Configuração

Use este checklist para garantir que tudo está configurado corretamente.

## 🔧 Configuração Inicial

### Backend

- [ ] **Navegue para pasta backend**
  ```bash
  cd backend
  ```

- [ ] **Instale dependências**
  ```bash
  npm install
  ```

- [ ] **Crie arquivo .env**
  ```bash
  copy .env.example .env
  ```

- [ ] **Configure variáveis de ambiente no .env**
  - [ ] `DB_USER` - Seu usuário do MongoDB Atlas
  - [ ] `DB_PASS` - Sua senha do MongoDB Atlas
  - [ ] `DB_NAME` - Nome do banco (ex: acai_db)
  - [ ] `DB_CLUSTER1` - URL do cluster (ex: @cluster0.xxxxx.mongodb.net)
  - [ ] `DB_CLUSTER2` - String de conexão (ex: retryWrites=true&w=majority)
  - [ ] `PORT` - Porta do servidor (padrão: 3335)

### MongoDB Atlas

- [ ] **Conta criada no MongoDB Atlas**
  - [ ] Acesse: https://www.mongodb.com/cloud/atlas

- [ ] **Cluster criado**
  - [ ] Cluster gratuito (M0) é suficiente

- [ ] **Usuário do banco criado**
  - [ ] Database Access → Add New Database User
  - [ ] Anote usuário e senha

- [ ] **IP liberado**
  - [ ] Network Access → Add IP Address
  - [ ] Opção 1: Adicione seu IP atual
  - [ ] Opção 2: Adicione 0.0.0.0/0 (permite todos - apenas para dev)

- [ ] **String de conexão copiada**
  - [ ] Clusters → Connect → Connect your application
  - [ ] Driver: Node.js
  - [ ] Copie a string de conexão

### App (Frontend)

- [ ] **Volte para raiz do projeto**
  ```bash
  cd ..
  ```

- [ ] **Instale dependências (se ainda não instalou)**
  ```bash
  npm install
  ```

- [ ] **Configure URL da API**
  - [ ] Abra `src/api/config.ts`
  - [ ] Escolha a URL correta para seu ambiente:
    - [ ] iOS Simulator: `http://localhost:3335`
    - [ ] Android Emulator: `http://10.0.2.2:3335`
    - [ ] Dispositivo físico: `http://<SEU_IP>:3335`

## 🚀 Primeira Execução

### 1. Popular Banco de Dados

- [ ] **Execute o script de seed**
  ```bash
  cd backend
  npm run seed
  ```

- [ ] **Verifique se viu mensagens de sucesso**
  ```
  ✅ Conectado ao MongoDB Atlas
  🗑️  Produtos antigos removidos
  ✅ 6 produtos inseridos com sucesso!
  ```

### 2. Iniciar Backend

- [ ] **Inicie o servidor**
  ```bash
  npm run dev
  ```

- [ ] **Verifique se viu mensagens de sucesso**
  ```
  Conectado ao MongoDBAtlas
  Servidor rodando na porta 3335
  ```

- [ ] **Deixe este terminal aberto!**

### 3. Testar Backend (Opcional mas Recomendado)

- [ ] **Em outro terminal, teste a API**
  ```bash
  cd backend
  node test-api.js
  ```

- [ ] **OU acesse no navegador**
  - [ ] http://localhost:3335/products

### 4. Iniciar App

- [ ] **Em outro terminal, na raiz do projeto**
  ```bash
  npm start
  ```

- [ ] **Escolha plataforma**
  - [ ] Pressione `i` para iOS
  - [ ] Pressione `a` para Android
  - [ ] Pressione `w` para Web

## 🧪 Verificação

### Backend está funcionando?

- [ ] **Servidor rodando sem erros**
- [ ] **Console mostra "Conectado ao MongoDBAtlas"**
- [ ] **Acesso http://localhost:3335/products retorna JSON**
- [ ] **Teste automatizado passou (node test-api.js)**

### App está funcionando?

- [ ] **App abre no emulador/simulador**
- [ ] **Produtos carregam na tela inicial**
- [ ] **Possível clicar em produto e ver detalhes**
- [ ] **Possível adicionar ao carrinho**
- [ ] **Console do app não mostra erros de conexão**

## 🐛 Troubleshooting

### ❌ Erro "Conectado ao MongoDB"

**Possíveis causas:**
- [ ] Credenciais erradas no `.env`
- [ ] IP não liberado no MongoDB Atlas
- [ ] String de conexão incorreta

**Solução:**
1. Verifique `DB_USER` e `DB_PASS` no `.env`
2. Vá em Network Access no MongoDB Atlas
3. Adicione seu IP ou 0.0.0.0/0
4. Teste conexão com MongoDB Compass

### ❌ Erro "EADDRINUSE"

**Causa:** Porta 3335 já está em uso

**Solução:**
- [ ] Mate o processo existente
- [ ] OU altere PORT no `.env` (ex: 3336)
- [ ] Se alterou, atualize `src/api/config.ts` também

### ❌ App não conecta ao backend

**Possíveis causas:**
- [ ] Backend não está rodando
- [ ] URL errada em `src/api/config.ts`
- [ ] Android usando localhost ao invés de 10.0.2.2

**Solução:**
1. Certifique que backend está rodando
2. Para Android, use `http://10.0.2.2:3335`
3. Para iOS, use `http://localhost:3335`
4. Para dispositivo físico, use `http://<IP_DA_MAQUINA>:3335`

### ❌ Seed falha

**Possíveis causas:**
- [ ] Backend já está rodando (pare antes do seed)
- [ ] Credenciais incorretas
- [ ] Sem conexão com internet

**Solução:**
1. Pare o backend (Ctrl+C)
2. Verifique `.env`
3. Execute `npm run seed` novamente
4. Depois reinicie backend com `npm run dev`

## 📱 Encontrar IP da Máquina

### Windows
```bash
ipconfig
```
Procure por "IPv4 Address" na seção da sua rede ativa

### Mac/Linux
```bash
ifconfig
```
Procure por "inet" (ex: inet 192.168.1.100)

Use este IP em `src/api/config.ts` se for testar em dispositivo físico.

## 🎯 Ordem Correta de Execução

**Sempre siga esta ordem:**

1. ✅ Configurar `.env`
2. ✅ Instalar dependências backend (`npm install`)
3. ✅ Popular banco (`npm run seed`)
4. ✅ Iniciar backend (`npm run dev`) → **Deixar rodando**
5. ✅ Configurar `src/api/config.ts`
6. ✅ Instalar dependências app (`npm install` na raiz)
7. ✅ Iniciar app (`npm start`)

## 📊 Status Final

Quando tudo estiver pronto, você deve ter:

- [ ] ✅ Backend rodando na porta 3335
- [ ] ✅ 6 produtos no banco de dados
- [ ] ✅ App rodando no emulador/simulador
- [ ] ✅ Produtos carregando no app
- [ ] ✅ Carrinho funcionando
- [ ] ✅ Sem erros no console

---

## 🎉 Próximos Passos

Agora que está tudo funcionando:

1. **Explore a API** - Veja `backend/README.md`
2. **Teste CRUD** - Use `backend/EXEMPLOS.md`
3. **Customize** - Adicione novos produtos, mude cores, etc
4. **Aprenda** - Leia `PROJETO_COMPLETO.md`

---

## 💾 Backup

Antes de fazer mudanças grandes:
- [ ] Faça backup do `.env`
- [ ] Commit no git
- [ ] Documente mudanças

---

**Boa sorte! 🚀**

Se algo não funcionar, consulte:
- `QUICKSTART.md` - Guia rápido
- `README.md` - Documentação completa
- `backend/README.md` - Docs da API
