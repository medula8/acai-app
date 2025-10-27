import { Product } from './product';

export type RootStackParamList = {
  Home: undefined;
  Product: { product: Product };
  Cart: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
