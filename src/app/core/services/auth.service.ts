import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models/user.model';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  // Signal for reactive authentication state
  isAuthenticated = signal<boolean>(false);
  currentUser = signal<User | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router,
    private tokenService: TokenService
  ) {
    this.checkAuthStatus();
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          this.tokenService.saveToken(response.token);
          this.tokenService.saveUser(response);
          this.isAuthenticated.set(true);
          this.currentUser.set(response as any);
        })
      );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, request);
  }

  logout(): void {
    this.tokenService.clear();
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return !!this.tokenService.getToken() && !this.tokenService.isTokenExpired();
  }

  hasRole(role: string): boolean {
    return this.tokenService.hasRole(role);
  }

  private checkAuthStatus(): void {
    const token = this.tokenService.getToken();
    const user = this.tokenService.getUser();

    if (token && !this.tokenService.isTokenExpired()) {
      this.isAuthenticated.set(true);
      this.currentUser.set(user);
    } else {
      this.tokenService.clear();
      this.isAuthenticated.set(false);
      this.currentUser.set(null);
    }
  }
}
