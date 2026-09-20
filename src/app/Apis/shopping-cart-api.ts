import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCart(cartData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}cart/GetCart`,
      cartData
    );
  }
}