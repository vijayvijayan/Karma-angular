import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class SubscribeApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createSubscribe(contactDetails: any): Observable<any> {

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set(
        'Authorization',
        `Bearer ${token}`
      );
    }

    return this.http.post<any>(
      `${this.apiUrl}Subscription`,
      contactDetails,
      { headers }
    );
  }
}