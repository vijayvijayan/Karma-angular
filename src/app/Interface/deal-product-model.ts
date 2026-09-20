import { shopProductModel } from "./shop-product-model";

export interface dealProductModel{
    id?:number;
    dealId?:number;
    deal?: dealProductModel;
    shopProductId?:number;
    shopProduct?:shopProductModel
}