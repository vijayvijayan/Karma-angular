import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class BlogApi {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  blogInsert(blogData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}blog/blogInsert`,
      blogData
    );
  }

  blogCommentInsert(blogData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}blog/blogCommentInsert`,
      blogData
    );
  }

  blogDelete(blogId: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}blog/deleteblogitem/${blogId}`
    );
  }

  getBlogByBlogTypeId(blogId: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/GetBlogItem/${blogId}`
    );
  }

  getBlogByUserId(userId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/GetBlogList/${userId}`
    );
  }

  getBlogItemByBlogId(blogId: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/GetBlogItem/${blogId}`
    );
  }

  getBlogItemWithNextPrev(blogId: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/GetBlogItemWithNextPrev/${blogId}`
    );
  }

  getBlogPagination(
    blogTypeId: number,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/${blogTypeId}/${page}/${pageSize}`
    );
  }

  getBlogType(): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/GetBlogTypeList`
    );
  }

  getBlogCommentsUsingParentId(
    parentId: number,
    blogId: number
  ): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}blog/getBlogCommentsUsingParentId/${parentId}/${blogId}`
    );
  }
}