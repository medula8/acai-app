const Product = require('../models/Product');

// Listar todos os produtos
const index = async (req, res) => {
    try {
        const { category } = req.query;
        
        // Filtrar por categoria se fornecida
        const filter = category ? { category } : {};
        const products = await Product.find(filter).sort({ createdAt: -1 });
        
        return res.json(products);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar produtos', details: error.message });
    }
};

// Buscar produto por ID
const show = async (req, res) => {
    try {
        const { id } = req.params;
        
        const product = await Product.findById(id);
        
        if (!product) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        
        return res.json(product);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar produto', details: error.message });
    }
};

// Criar novo produto
const store = async (req, res) => {
    try {
        const { name, description, price, image, category, size } = req.body;
        
        // Validações básicas
        if (!name || !description || !price || !image || !category) {
            return res.status(400).json({ 
                error: 'Campos obrigatórios: name, description, price, image, category' 
            });
        }
        
        if (price <= 0) {
            return res.status(400).json({ error: 'Preço deve ser maior que zero' });
        }
        
        const product = await Product.create({
            name,
            description,
            price,
            image,
            category,
            size
        });
        
        return res.status(201).json(product);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao criar produto', details: error.message });
    }
};

// Atualizar produto
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, image, category, size } = req.body;
        
        const product = await Product.findById(id);
        
        if (!product) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        
        // Validar preço se fornecido
        if (price !== undefined && price <= 0) {
            return res.status(400).json({ error: 'Preço deve ser maior que zero' });
        }
        
        // Atualizar apenas campos fornecidos
        if (name !== undefined) product.name = name;
        if (description !== undefined) product.description = description;
        if (price !== undefined) product.price = price;
        if (image !== undefined) product.image = image;
        if (category !== undefined) product.category = category;
        if (size !== undefined) product.size = size;
        
        await product.save();
        
        return res.json(product);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao atualizar produto', details: error.message });
    }
};

// Deletar produto
const destroy = async (req, res) => {
    try {
        const { id } = req.params;
        
        const product = await Product.findById(id);
        
        if (!product) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        
        await Product.findByIdAndDelete(id);
        
        return res.json({ message: 'Produto deletado com sucesso' });
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao deletar produto', details: error.message });
    }
};

module.exports = { index, show, store, update, destroy };
