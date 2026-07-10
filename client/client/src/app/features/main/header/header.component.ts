import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { inject } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.css',
})
export class Header {

  userId = localStorage.getItem('userId');
  username = localStorage.getItem('username');

  private authService = inject(AuthService);

  expanded = false;
  dropdownOpen = false;

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  closeDropdown() {
    this.dropdownOpen = false;
  }

  /* @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;

    if (!target.closest('.relative')) {
      this.dropdownOpen = false;
    }
  } */

  logout() {
    this.authService.logout();
    location.href = '/login';
  }
}
