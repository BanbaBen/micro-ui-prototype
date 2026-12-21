import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { IUserResponse } from '../models/IUserResponse';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<boolean> {
    return this.http.get<IUserResponse>('/mock-users.json').pipe(
      map((response) => {
        debugger;
        const user = response.users.find((u) => u.username === username && u.password === password);

        if (user) {
          // Generate a random mock token
          const token = crypto.randomUUID();

          localStorage.setItem('token', token);
          localStorage.setItem('username', user.username);
          localStorage.setItem('role', user.role);

          return true;
        }

        return false;
      }),
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('rolle');
    localStorage.removeItem('benutzername');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
