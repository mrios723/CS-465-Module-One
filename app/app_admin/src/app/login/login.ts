
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  credentials = {
    email: '',
    password: ''
  };

  message = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onLogin(): void {
    this.message = '';

    this.http.post<{ token: string }>(
      'http://localhost:3000/api/login',
      this.credentials
    ).subscribe({
      next: (response) => {
        sessionStorage.setItem('token', response.token);
        this.router.navigate(['/']);
      },
      error: () => {
        this.message = 'Login failed. Invalid email or password.';
      }
    });
  }
}
