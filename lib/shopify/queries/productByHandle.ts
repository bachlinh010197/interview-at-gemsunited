import { PRODUCT_FRAGMENT } from '../fragments';

export const GET_PRODUCT_BY_HANDLE_QUERY = `
  ${PRODUCT_FRAGMENT}
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) { ...ProductFragment }
  }
`;

export interface GetProductByHandleData {
  product: Record<string, unknown> | null;
}

export interface GetProductByHandleVars {
  handle: string;
}
