/**
 * Formata um valor numérico para moeda brasileira (Real)
 * @param amount - Valor a ser formatado
 * @returns String formatada como R$ 0,00
 */
export const formatCurrency = (amount: number): string => {
  return `R$ ${amount.toFixed(2).replace('.', ',')}`;
};

/**
 * Formata o nome do produto com primeira letra maiúscula
 * @param name - Nome do produto
 * @returns Nome formatado
 */
export const formatProductName = (name: string): string => {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

/**
 * Formata um número para exibição com separador de milhares
 * @param value - Número a ser formatado
 * @returns String formatada
 */
export const formatNumber = (value: number): string => {
  return value.toLocaleString('pt-BR');
};