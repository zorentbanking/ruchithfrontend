import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://localhost:7008/api/auth';
  isAuthenticated = false;
  constructor(private http: HttpClient) { }
  setLoginStatus(status: boolean) {
    this.isAuthenticated = status;

  }
  getLoginStatus(): boolean {
    return this.isAuthenticated;
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials, { responseType: 'text' });
  }
  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user, { responseType: 'text' });
  }
}
