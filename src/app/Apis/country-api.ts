import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { countryModel } from '../Interface';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CountryApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCountries(): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}country/GetCountries`
    );
  }

  getStatesByCountryId(countryId: number): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}country/${countryId}`
    );
  }
}