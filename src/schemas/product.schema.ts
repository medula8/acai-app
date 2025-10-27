import { z } from 'zod';

/**
 * Schema de validação para produtos usando Zod
 * Garante que todos os dados de produtos sejam válidos e seguros
 */
export const ProductSchema = z.object({
  id: z.string().min(1, 'ID é obrigatório'),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  description: z.string().min(10, 'Descrição deve ter no mínimo 10 caracteres'),
  price: z.number().positive('Preço deve ser positivo').min(0.01, 'Preço mínimo é R$ 0.01'),
  image: z.string().url('URL da imagem inválida'),
  category: z.string().min(1, 'Categoria é obrigatória'),
  size: z.string().optional(),
});

/**
 * Schema para validar um array de produtos
 */
export const ProductListSchema = z.array(ProductSchema);

/**
 * Tipos TypeScript inferidos do schema Zod
 * Garante que o tipo está sempre sincronizado com a validação
 */
export type ValidatedProduct = z.infer<typeof ProductSchema>;

/**
 * Valida um produto individual
 * @param data - Dados do produto a serem validados
 * @returns Produto validado ou lança erro
 */
export const validateProduct = (data: unknown) => {
  return ProductSchema.parse(data);
};

/**
 * Valida um produto de forma segura (não lança erro)
 * @param data - Dados do produto a serem validados
 * @returns { success: true, data } ou { success: false, error }
 */
export const safeValidateProduct = (data: unknown) => {
  return ProductSchema.safeParse(data);
};

/**
 * Valida uma lista de produtos
 * @param data - Lista de produtos a serem validados
 * @returns Lista de produtos validados ou lança erro
 */
export const validateProductList = (data: unknown) => {
  return ProductListSchema.parse(data);
};
