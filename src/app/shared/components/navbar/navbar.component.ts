import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <mat-toolbar color="primary" class="navbar">
      <span class="logo" routerLink="/">
        <mat-icon>flight_takeoff</mat-icon>
        Travel Planner
      </span>

      <span class="spacer"></span>

      <nav class="nav-links">
        <a mat-button routerLink="/destinations" routerLinkActive="active">
          <mat-icon>explore</mat-icon>
          Destinations
        </a>

        @if (authService.isAuthenticated()) {
          <!-- ← الـ wishlist link هنا بس للـ logged in users -->
          <a mat-button routerLink="/wishlist" routerLinkActive="active">
            <mat-icon>favorite</mat-icon>
            Wishlist
          </a>

          <a mat-button routerLink="/trips" routerLinkActive="active">
            <mat-icon>card_travel</mat-icon>
            My Trips
          </a>
        }

        @if (authService.hasRole('ROLE_ADMIN')) {
          <a mat-button routerLink="/admin/destinations/new" routerLinkActive="active">
            <mat-icon>add_location</mat-icon>
            Add Destination
          </a>
        }
      </nav>

      @if (authService.isAuthenticated()) {
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <div class="user-info">
            <p class="user-name">{{ authService.currentUser()?.firstName }} {{ authService.currentUser()?.lastName }}</p>
            <p class="user-email">{{ authService.currentUser()?.email }}</p>
          </div>
          <mat-divider></mat-divider>
          <!-- ← wishlist في الـ user menu كذلك -->
          <button mat-menu-item routerLink="/wishlist">
            <mat-icon>favorite</mat-icon>
            My Wishlist
          </button>
          <mat-divider></mat-divider>
          <button mat-menu-item (click)="authService.logout()">
            <mat-icon>logout</mat-icon>
            Logout
          </button>
        </mat-menu>
      } @else {
        <button mat-button routerLink="/auth/login">
          <mat-icon>login</mat-icon>
          Login
        </button>
        <button mat-raised-button color="accent" routerLink="/auth/register">
          Register
        </button>
      }
    </mat-toolbar>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 20px;
      font-weight: 500;
      cursor: pointer;

      mat-icon {
        font-size: 28px;
        width: 28px;
        height: 28px;
      }
    }

    .spacer {
      flex: 1;
    }

    .nav-links {
      display: flex;
      gap: 8px;
      margin-right: 16px;

      a {
        mat-icon {
          margin-right: 4px;
        }

        &.active {
          background-color: rgba(255,255,255,0.1);
        }
      }
    }

    .user-info {
      padding: 12px 16px;

      .user-name {
        font-weight: 500;
        margin: 0 0 4px 0;
      }

      .user-email {
        font-size: 12px;
        color: #666;
        margin: 0;
      }
    }
  `]
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}
}