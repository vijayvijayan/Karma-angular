import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class OrderApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  orderInsert(orderData: any): Observable<any> {

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set(
        'Authorization',
        `Bearer ${token}`
      );
    }

    return this.http.post<any>(
      `${this.apiUrl}order/orderInsert`,
      orderData,
      { headers }
    );
  }

  getOrderByOrderId(orderId: number): Observable<any> {

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set(
        'Authorization',
        `Bearer ${token}`
      );
    }

    return this.http.get<any>(
      `${this.apiUrl}order/${orderId}`,
      { headers }
    );
  }

  getTrackingResult(
    orderId: number,
    emailId: string
  ): Observable<any> {

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set(
        'Authorization',
        `Bearer ${token}`
      );
    }

    return this.http.get<any>(
      `${this.apiUrl}order/tracking/${orderId}/${emailId}`,
      { headers }
    );
  }
}