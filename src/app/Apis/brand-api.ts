import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { brandModel } from '../Interface';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class BrandApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getBrands(): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}brand/GetBrandList`);
  }
}