const express = require('express');
const ProductController = require('../controllers/Product.controller');

const router = express.Router();

// GET /products - Listar todos os produtos (com filtro opcional por categoria)
router.get('/', ProductController.index);

// GET /products/:id - Buscar produto por ID
router.get('/:id', ProductController.show);

// POST /products - Criar novo produto
router.post('/', ProductController.store);

// PUT /products/:id - Atualizar produto
router.put('/:id', ProductController.update);

// DELETE /products/:id - Deletar produto
router.delete('/:id', ProductController.destroy);

module.exports = router;
