# 🔒 Schemas de Validação com Zod

Este diretório contém os schemas de validação usando **Zod** para garantir a integridade e segurança dos dados.

## 📋 Arquivos

### `product.schema.ts`
Schemas de validação para produtos.

**Validações implementadas:**
- ✅ `id`: String não vazia (obrigatório)
- ✅ `name`: Mínimo 3 caracteres
- ✅ `description`: Mínimo 10 caracteres
- ✅ `price`: Número positivo, mínimo R$ 0.01
- ✅ `image`: URL válida
- ✅ `category`: String não vazia
- ✅ `size`: String opcional

**Funções disponíveis:**
```typescript
validateProduct(data)      // Valida um produto (lança erro se inválido)
safeValidateProduct(data)  // Validação segura (retorna success/error)
validateProductList(data)  // Valida array de produtos
```

### `cart.schema.ts`
Schemas de validação para itens do carrinho.

**Validações implementadas:**
- ✅ Todas as validações de produto
- ✅ `quantity`: Inteiro entre 1 e 99

**Funções disponíveis:**
```typescript
validateCartItem(data)    // Valida item do carrinho
validateQuantity(qty)     // Valida apenas a quantidade
validateCart(data)        // Valida carrinho completo
```

## 🎯 Onde é Usado

### 1. **API de Produtos** (`src/api/products.ts`)
- Valida todos os produtos antes de retornar
- Garante que dados mockados estão corretos
- Simula validação que seria feita em API real

```typescript
const validatedProducts = validateProductList(PRODUCTS_DATA);
```

### 2. **Context do Carrinho** (`src/context/CartContext.tsx`)
- Valida quantidade ao atualizar itens
- Impede valores inválidos (negativos, decimais, > 99)
- Protege contra dados corrompidos

```typescript
validateQuantity(quantity); // Valida antes de atualizar
```

## ✨ Benefícios

1. **Type Safety**: Tipos TypeScript inferidos dos schemas
2. **Validação em Runtime**: Detecta dados inválidos durante execução
3. **Mensagens Claras**: Erros descritivos para debugging
4. **Documentação Viva**: Schemas documentam estrutura dos dados
5. **Fácil Manutenção**: Centraliza todas as regras de validação

## 📚 Exemplo de Uso

```typescript
import { validateProduct } from './schemas/product.schema';

try {
  const product = validateProduct({
    id: '1',
    name: 'Açaí Bowl',
    description: 'Delicioso açaí com frutas',
    price: 15.90,
    image: 'https://example.com/image.jpg',
    category: 'Bowl',
  });
  
  console.log('Produto válido:', product);
} catch (error) {
  console.error('Produto inválido:', error);
}
```

## 🔍 Testando Validações

Para testar as validações, tente modificar os dados em `PRODUCTS_DATA` com valores inválidos:

```typescript
// Isso causará erro de validação:
{
  id: '',              // ❌ ID vazio
  name: 'Ab',          // ❌ Menos de 3 caracteres
  price: -10,          // ❌ Preço negativo
  image: 'invalid',    // ❌ URL inválida
}
```

O app mostrará erro no console indicando exatamente qual campo está inválido!

---

**Implementação**: Zod v3.23.0  
**Status**: ✅ Totalmente funcional
