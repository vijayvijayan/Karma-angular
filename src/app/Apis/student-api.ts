import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { studentModel } from '../Interface';
import { apiResponse } from '../Interface/api-response';
import { environment } from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class StudentApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getStudents(): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}GetStudents`);
  }

  getStudent(id: number): Observable<apiResponse> {
    return this.http.get<apiResponse>(`${this.apiUrl}GetStudents/${id}`);
  }

  addStudent(student: studentModel): Observable<studentModel> {
  return this.http.post<studentModel>(
    `${this.apiUrl}AddStudent`,
    student
  );
}

deleteStudent(id: number): Observable<void> {
  return this.http.delete<void>(
    `${this.apiUrl}DeleteStudent/${id}`
  );
}

updateStudent(student: studentModel): Observable<studentModel> {
  return this.http.put<studentModel>(
    `${this.apiUrl}UpdateStudent`,
    student
  );
}

}