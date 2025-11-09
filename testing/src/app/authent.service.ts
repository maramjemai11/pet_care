import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';

export interface User {
  id_prop: number;
  nom: string;
  prenom: string;
  email: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
}

@Injectable({
  providedIn: 'root',
})
export class AuthentService {
  private baseUrl = 'http://localhost:8080/petcare-master/backend/api';

  constructor(private http: HttpClient) {}

  login(email: string, mdp: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login.php`, {
      email: email,
      mdp: mdp,
    });
  }

  signup(data: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/signup.php`, data, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  isLoggedIn() {
    let ls = localStorage.getItem('user');
    if (ls) {
      return true;
    } else {
      return false;
    }
  }
}
