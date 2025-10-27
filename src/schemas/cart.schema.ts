import { z } from 'zod';
import { ProductSchema } from './product.schema';

/**
 * Schema de validação para itens do carrinho
 * Estende o schema de produto adicionando quantidade
 */
export const CartItemSchema = ProductSchema.extend({
  quantity: z.number()
    .int('Quantidade deve ser um número inteiro')
    .positive('Quantidade deve ser positiva')
    .min(1, 'Quantidade mínima é 1')
    .max(99, 'Quantidade máxima é 99'),
});

/**
 * Schema para validar o carrinho completo
 */
export const CartSchema = z.object({
  items: z.array(CartItemSchema),
  totalAmount: z.number().nonnegative('Total não pode ser negativo'),
  totalItems: z.number().int().nonnegative('Total de itens não pode ser negativo'),
});

/**
 * Tipos TypeScript inferidos dos schemas
 */
export type ValidatedCartItem = z.infer<typeof CartItemSchema>;
export type ValidatedCart = z.infer<typeof CartSchema>;

/**
 * Valida um item do carrinho
 * @param data - Dados do item a ser validado
 * @returns Item validado ou lança erro
 */
export const validateCartItem = (data: unknown) => {
  return CartItemSchema.parse(data);
};

/**
 * Valida quantidade de produto
 * @param quantity - Quantidade a ser validada
 * @returns true se válida, lança erro caso contrário
 */
export const validateQuantity = (quantity: number): boolean => {
  const result = z.number().int().positive().min(1).max(99).safeParse(quantity);
  
  if (!result.success) {
    throw new Error(result.error.errors[0].message);
  }
  
  return true;
};

/**
 * Valida o carrinho completo
 * @param data - Dados do carrinho
 * @returns Carrinho validado ou lança erro
 */
export const validateCart = (data: unknown) => {
  return CartSchema.parse(data);
};
