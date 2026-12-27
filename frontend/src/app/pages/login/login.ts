import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { LoginRequest } from '../../models/login.model';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);

  email = '';
  password = '';

  onLogin(): void {
    const credentials: LoginRequest = {
      email: this.email,
      password: this.password,
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.authService.saveToken(response.token);
        this.authService.saveUser(response.user);

        console.log('Login successful');
        console.log('User:', this.authService.getUser());
        console.log('Role:', this.authService.getUserRole());

        if (response.mustChangePassword) {
          console.log('User must change password');
          return;
        }
      },

      error: (error) => {
        console.error('Login failed:', error);
      },
    });
  }
}
  