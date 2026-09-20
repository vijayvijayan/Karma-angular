import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { countryModel } from '../Interface';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class ArticleNewApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getArticleNewByTemplate(template:string): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}articleNew/template/${template}`);
  }

   getArticleNewByMenuId(id:number): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}articleNew/menuId/${id}`);
  }
}