import { Product } from '../types/product';
import { validateProductList } from '../schemas/product.schema';
import config from './config';

/**
 * Busca todos os produtos da API
 * @param category - Categoria opcional para filtrar produtos
 */
export const fetchProducts = async (category?: string): Promise<Product[]> => {
  try {
    const url = category 
      ? `${config.apiUrl}${config.endpoints.products}?category=${category}`
      : `${config.apiUrl}${config.endpoints.products}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erro ao buscar produtos: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Converte _id do MongoDB para id
    const products = data.map((product: any) => ({
      ...product,
      id: product._id,
    }));
    
    // Valida os dados com Zod antes de retornar
    const validatedProducts = validateProductList(products);
    return validatedProducts;
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    throw new Error('Não foi possível carregar os produtos. Verifique se o servidor está rodando.');
  }
};

/**
 * Busca um produto específico por ID
 * @param id - ID do produto
 */
export const getProductById = async (id: string): Promise<Product | undefined> => {
  try {
    const response = await fetch(`${config.apiUrl}${config.endpoints.products}/${id}`);
    
    if (response.status === 404) {
      return undefined;
    }
    
    if (!response.ok) {
      throw new Error(`Erro ao buscar produto: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Converte _id do MongoDB para id
    const product = {
      ...data,
      id: data._id,
    };
    
    // Valida o produto
    const validatedProducts = validateProductList([product]);
    return validatedProducts[0];
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    throw new Error('Não foi possível carregar o produto.');
  }
};

/**
 * Cria um novo produto
 * @param product - Dados do produto (sem id)
 */
export const createProduct = async (product: Omit<Product, 'id'>): Promise<Product> => {
  try {
    const response = await fetch(`${config.apiUrl}${config.endpoints.products}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao criar produto');
    }
    
    const data = await response.json();
    
    return {
      ...data,
      id: data._id,
    };
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    throw error;
  }
};

/**
 * Atualiza um produto existente
 * @param id - ID do produto
 * @param product - Dados atualizados do produto
 */
export const updateProduct = async (id: string, product: Partial<Product>): Promise<Product> => {
  try {
    const response = await fetch(`${config.apiUrl}${config.endpoints.products}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao atualizar produto');
    }
    
    const data = await response.json();
    
    return {
      ...data,
      id: data._id,
    };
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    throw error;
  }
};

/**
 * Deleta um produto
 * @param id - ID do produto
 */
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`${config.apiUrl}${config.endpoints.products}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao deletar produto');
    }
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    throw error;
  }
};