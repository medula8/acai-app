require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const INITIAL_PRODUCTS = [
    {
        name: 'Açaí Bowl Tradicional',
        description: 'Açaí puro batido com banana, coberto com granola crocante, banana fatiada e mel.',
        price: 18.90,
        image: 'https://images.unsplash.com/photo-1684403620650-81dc661a69db?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
        category: 'Bowl',
        size: '300ml',
    },
    {
        name: 'Açaí Bowl Premium',
        description: 'Açaí batido com guaraná, coberto com frutas vermelhas, granola, coco ralado e pasta de amendoim.',
        price: 24.90,
        image: 'https://images.unsplash.com/photo-1684403731883-67a71a793d2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
        category: 'Bowl',
        size: '400ml',
    },
    {
        name: 'Açaí Bowl Fitness',
        description: 'Açaí com whey protein, coberto com frutas, granola sem açúcar e pasta de castanha.',
        price: 26.90,
        image: 'https://images.unsplash.com/photo-1602234382521-610b2abf9029?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=765',
        category: 'Bowl',
        size: '400ml',
    },
    {
        name: 'Smoothie de Açaí',
        description: 'Smoothie cremoso de açaí batido com morango, banana e leite de coco.',
        price: 15.90,
        image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=80',
        category: 'Smoothie',
        size: '500ml',
    },
    {
        name: 'Copo Doce',
        description: 'Porção generosa de chocolate batido com açaí, coberto com morangos',
        price: 32.90,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
        category: 'Bowl',
        size: '700ml',
    },
    {
        name: 'Açaí com Nutella',
        description: 'Açaí cremoso coberto com Nutella, morangos frescos, banana e granola.',
        price: 28.90,
        image: 'https://images.unsplash.com/photo-1586798595885-d5b994c43444?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
        category: 'Bowl',
        size: '400ml',
    },
];

async function seedDatabase() {
    const { DB_USER, DB_PASS, DB_NAME, DB_CLUSTER1, DB_CLUSTER2 } = process.env;
    const uri = `mongodb+srv://${DB_USER}:${DB_PASS}${DB_CLUSTER1}/${DB_NAME}?${DB_CLUSTER2}`;

    try {
        await mongoose.connect(uri);
        console.log('✅ Conectado ao MongoDB Atlas');

        // Limpar produtos existentes
        await Product.deleteMany({});
        console.log('🗑️  Produtos antigos removidos');

        // Inserir produtos iniciais
        const products = await Product.insertMany(INITIAL_PRODUCTS);
        console.log(`✅ ${products.length} produtos inseridos com sucesso!`);
        
        products.forEach(product => {
            console.log(`   - ${product.name} (R$ ${product.price.toFixed(2)})`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Erro ao popular banco de dados:', error.message);
        process.exit(1);
    }
}

seedDatabase();
