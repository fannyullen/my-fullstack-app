import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from '../../shared/Models/post.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private baseUrl = 'https://localhost:5247/api/posts';

  constructor(private http: HttpClient) {}

  getFeed(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/feed`);
  }

  createPost(content: string) {
    return this.http.post(this.baseUrl, { content });
  }

  deletePost(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
