import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { apiResponse } from '../Interface/api-response';
import { ShopProductPaginationParams, shopProductPaginationResponse } from '../Interface';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ShopProductApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Get all shop products
  getshopProduct(count: number, subCategoryId: number): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}shopproduct/${count}/${subCategoryId}`
    );
  }

  // Get shop product by ID
  getshopProductById(id: number): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}shopProduct/id/${id}`
    );
  }

  // Get shop categories
  getShopCategories(): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}shopcategory/0`
    );
  }

  // Get shop sub categories
  getShopSubCategories(): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}subcategories/active/0`
    );
  }

  // Insert product rating
  shopProductRatingInsert(ratingData: any): Observable<apiResponse> {
    return this.http.post<apiResponse>(
      `${this.apiUrl}shopproduct/shopProductRatingInsert`,
      ratingData
    );
  }

  // Get product ratings
  getShopProductRatingByProductId(shopProductId: number): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}shopproduct/getShopProductRatingById/${shopProductId}`
    );
  }

  // Product pagination
  getShopProductPagination(
  params: ShopProductPaginationParams
): Observable<shopProductPaginationResponse> {
  return this.http.get<shopProductPaginationResponse>(
    `${this.apiUrl}shopproduct/${params.subCategoryId}/${params.page}/${params.pageSize}/${params.sort}`
  );
}
}