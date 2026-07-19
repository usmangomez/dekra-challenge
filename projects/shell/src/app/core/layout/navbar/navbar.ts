import { Component, inject, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MobileMenu } from './components/mobile-menu/mobile-menu';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [MatIcon, MobileMenu],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly router = inject(Router);

  isMobileMenuExpanded = signal(false);

  protected handleMobileMenuClick(value: boolean): void {
    this.isMobileMenuExpanded.set(value);
  }

  protected handleNavigationClick(value: string) {
    this.router.navigate([value]);
    this.isMobileMenuExpanded.set(false);
  }
}
