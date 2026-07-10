import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register() {
    this.error = '';

    if (this.password !== this.confirmPassword) {
      this.error = 'Lösenorden matchar inte';
      return;
    }

    this.loading = true;

    this.authService.register(
      this.username,
      this.email,
      this.password
    ).subscribe({
      next: () => {
        // Efter registrering → gå till login
        this.router.navigateByUrl('/login');
      },
      error: () => {
        this.error = 'Registrering misslyckades';
        this.loading = false;
      }
    });
  }
}
