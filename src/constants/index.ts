/**
 * Constantes da aplicação
 */

export const APP_CONFIG = {
  name: 'Açaí Shop',
  version: '1.0.0',
  deliveryFee: 5.0,
  currency: 'BRL',
  currencySymbol: 'R$',
};

export const MESSAGES = {
  cart: {
    empty: 'Carrinho Vazio',
    emptyDescription: 'Adicione produtos deliciosos ao seu carrinho',
    itemAdded: 'Adicionado! 🎉',
    itemRemoved: 'Item removido do carrinho',
    confirmRemove: 'Deseja remover este item do carrinho?',
  },
  checkout: {
    title: 'Finalizar Pedido',
    success: 'Pedido Confirmado! 🎉',
    successMessage: 'Seu pedido foi realizado com sucesso!',
    emptyCart: 'Adicione produtos ao carrinho antes de finalizar.',
  },
  loading: {
    products: 'Carregando produtos...',
    processing: 'Processando...',
  },
  errors: {
    loadProducts: 'Erro ao carregar produtos',
    generic: 'Ocorreu um erro. Tente novamente.',
  },
};

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};
