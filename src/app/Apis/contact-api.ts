import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ContactApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createContact(contact: FormData): Observable<apiResponse> {
    return this.http.post<apiResponse>(
      `${this.apiUrl}contactus/contactusInsert`,
      contact
    );
  }
}