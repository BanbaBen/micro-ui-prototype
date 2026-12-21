import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  login(): void {
    this.loading = true;
    this.errorMessage = '';

    // Call auth.service.ts
    this.authService.login(this.username, this.password).subscribe({
      next: (success: boolean) => {
        this.loading = false;

        if (success) {
          // Login successful
          this.router.navigate(['/dashboard']);
        } else {
          // Invalid credentials
          this.errorMessage = 'Invalid username or password.';
        }
      },

      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Login failed. Please try again.';

        console.error(error);
      },
    });
  }
}
