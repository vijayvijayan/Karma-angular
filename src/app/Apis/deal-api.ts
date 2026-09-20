import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { dealModel } from '../Interface';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class DealApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDeal(dealId:number): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}ShopProduct/deals/${dealId}`);
  }
}