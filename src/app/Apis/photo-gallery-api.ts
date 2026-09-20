import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PhotoGalleryApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getPhotoGallery(): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}photoGallery`
    );
  }

  getPhotoGalleryById(
    galleryTypeId: number,
    galleryType: string
  ): Observable<apiResponse> {
    return this.http.get<apiResponse>(
      `${this.apiUrl}photoGallery/${galleryTypeId}/${galleryType}`
    );
  }
}