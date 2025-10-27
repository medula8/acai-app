/**
 * Script simples para testar a API de produtos
 * Execute: node test-api.js
 */

const API_URL = 'http://localhost:3335';

// Cores para output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testAPI() {
    log('\n🧪 Iniciando testes da API de Produtos\n', 'blue');

    try {
        // Teste 1: Listar todos os produtos
        log('1️⃣ Testando GET /products...', 'yellow');
        const listResponse = await fetch(`${API_URL}/products`);
        
        if (!listResponse.ok) {
            throw new Error(`❌ Erro ao listar produtos: ${listResponse.status}`);
        }
        
        const products = await listResponse.json();
        log(`✅ Sucesso! ${products.length} produtos encontrados`, 'green');
        
        if (products.length > 0) {
            log(`   Primeiro produto: ${products[0].name}`, 'reset');
        }

        // Teste 2: Buscar produto específico
        if (products.length > 0) {
            const productId = products[0]._id;
            log('\n2️⃣ Testando GET /products/:id...', 'yellow');
            
            const getResponse = await fetch(`${API_URL}/products/${productId}`);
            
            if (!getResponse.ok) {
                throw new Error(`❌ Erro ao buscar produto: ${getResponse.status}`);
            }
            
            const product = await getResponse.json();
            log(`✅ Produto encontrado: ${product.name}`, 'green');
        }

        // Teste 3: Criar novo produto
        log('\n3️⃣ Testando POST /products...', 'yellow');
        const newProduct = {
            name: 'Teste de Açaí',
            description: 'Produto criado via script de teste automatizado',
            price: 19.90,
            image: 'https://images.unsplash.com/photo-1684403620650-81dc661a69db',
            category: 'Bowl',
            size: '350ml'
        };

        const createResponse = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newProduct),
        });

        if (!createResponse.ok) {
            const error = await createResponse.json();
            throw new Error(`❌ Erro ao criar produto: ${error.error}`);
        }

        const createdProduct = await createResponse.json();
        log(`✅ Produto criado com sucesso! ID: ${createdProduct._id}`, 'green');

        // Teste 4: Atualizar produto
        log('\n4️⃣ Testando PUT /products/:id...', 'yellow');
        const updateData = {
            price: 21.90,
            description: 'Produto atualizado via script de teste'
        };

        const updateResponse = await fetch(`${API_URL}/products/${createdProduct._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData),
        });

        if (!updateResponse.ok) {
            const error = await updateResponse.json();
            throw new Error(`❌ Erro ao atualizar produto: ${error.error}`);
        }

        const updatedProduct = await updateResponse.json();
        log(`✅ Produto atualizado! Novo preço: R$ ${updatedProduct.price.toFixed(2)}`, 'green');

        // Teste 5: Deletar produto
        log('\n5️⃣ Testando DELETE /products/:id...', 'yellow');
        const deleteResponse = await fetch(`${API_URL}/products/${createdProduct._id}`, {
            method: 'DELETE',
        });

        if (!deleteResponse.ok) {
            const error = await deleteResponse.json();
            throw new Error(`❌ Erro ao deletar produto: ${error.error}`);
        }

        const deleteResult = await deleteResponse.json();
        log(`✅ ${deleteResult.message}`, 'green');

        // Teste 6: Filtrar por categoria
        log('\n6️⃣ Testando filtro por categoria...', 'yellow');
        const filterResponse = await fetch(`${API_URL}/products?category=Bowl`);
        
        if (!filterResponse.ok) {
            throw new Error(`❌ Erro ao filtrar produtos: ${filterResponse.status}`);
        }
        
        const filteredProducts = await filterResponse.json();
        log(`✅ ${filteredProducts.length} produtos da categoria "Bowl" encontrados`, 'green');

        // Resumo final
        log('\n' + '='.repeat(50), 'blue');
        log('✅ TODOS OS TESTES PASSARAM COM SUCESSO!', 'green');
        log('='.repeat(50) + '\n', 'blue');

    } catch (error) {
        log('\n❌ ERRO NOS TESTES:', 'red');
        log(error.message, 'red');
        log('\n💡 Verifique se o servidor está rodando em http://localhost:3335\n', 'yellow');
        process.exit(1);
    }
}

// Executar testes
testAPI();
