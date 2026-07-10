import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  private baseURL = 'http://localhost:5247/api';

  private http = inject(HttpClient);
}
