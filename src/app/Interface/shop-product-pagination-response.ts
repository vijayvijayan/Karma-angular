import { shopProductModel } from "./shop-product-model";

export interface shopProductPaginationResponse {
  products: shopProductModel[];
  totalCount: number;
  page: number;
  pageSize: number;
}