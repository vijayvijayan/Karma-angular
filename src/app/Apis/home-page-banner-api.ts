import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HomePageBannerApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getHomePageBanners(): Observable<apiResponse> {

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set(
        'Authorization',
        `Bearer ${token}`
      );
    }

    return this.http.get<apiResponse>(
      `${this.apiUrl}homePageBanner/0`,
      { headers }
    );
  }
}