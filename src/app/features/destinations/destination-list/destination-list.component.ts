import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DestinationService } from '../../../core/services/destination.service';
import { Destination } from '../../../core/models/destination.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-destination-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="container">

      <div class="header">
        <h1>Explore Destinations</h1>
        @if (authService.hasRole('ROLE_ADMIN')) {
          <button mat-raised-button color="primary" routerLink="/admin/destinations/new">
            <mat-icon>add</mat-icon>
            Add Destination
          </button>
        }
      </div>

      <!-- ← كل الـ @if/@else if/@else متصلين بدون فراغ بينهم -->
      @if (loading()) {
        <div class="loading">
          <mat-spinner></mat-spinner>
        </div>
      } @else if (error()) {
        <div class="error-box">
          <p>{{ error() }}</p>
          <button mat-raised-button (click)="loadDestinations()">Retry</button>
        </div>
      } @else if (destinations().length === 0) {
        <div class="empty-box">
          <mat-icon>travel_explore</mat-icon>
          <p>No destinations found.</p>
        </div>
      } @else {
        <div class="destinations-grid">
          @for (dest of destinations(); track dest.id) {
            <mat-card class="dest-card" [routerLink]="['/destinations', dest.id]">

              @if (dest.imageUrl) {
                <img [src]="dest.imageUrl" class="card-image" [alt]="dest.name">
              } @else {
                <div class="card-image placeholder-img">
                  <mat-icon>landscape</mat-icon>
                </div>
              }

              <mat-card-content>
                <h3>{{ dest.name }}</h3>
                <p class="location">
                  <mat-icon>location_on</mat-icon>
                  {{ dest.city ? dest.city + ', ' : '' }}{{ dest.country }}
                </p>
                <p class="description">{{ dest.description }}</p>

                <div class="categories">
                  @for (cat of dest.categories; track cat) {
                    <span class="chip">{{ cat }}</span>
                  }
                </div>

                <div class="rating">
                  <mat-icon class="star-icon">star</mat-icon>
                  <span>{{ dest.averageRating | number:'1.1-1' }} ({{ dest.reviewCount }})</span>
                </div>
              </mat-card-content>
            </mat-card>
          }
        </div>
      }

    </div>
  `,
  styles: [`
    .container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .header h1 {
      margin: 0;
    }

    .loading {
      display: flex;
      justify-content: center;
      padding: 60px 0;
    }

    .error-box, .empty-box {
      text-align: center;
      padding: 60px 24px;
    }

    .empty-box mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
    }

    .destinations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }

    .dest-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .dest-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 6px 16px rgba(0,0,0,0.15);
    }

    .card-image {
      width: 100%;
      height: 180px;
      object-fit: cover;
    }

    .placeholder-img {
      background: #e0e0e0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .placeholder-img mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #999;
    }

    mat-card-content h3 {
      margin: 12px 0 4px;
    }

    .location {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #666;
      font-size: 0.85rem;
      margin: 0 0 8px;
    }

    .location mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .description {
      font-size: 0.85rem;
      color: #777;
      margin: 0 0 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .categories {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 10px;
    }

    .chip {
      background: #e8eaf6;
      color: #3f51b5;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 0.75rem;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.85rem;
      color: #f57c00;
    }

    .star-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: #f57c00;
    }
  `]
})
export class DestinationListComponent implements OnInit {

  destinations = signal<Destination[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private destinationService: DestinationService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDestinations();
  }

  loadDestinations(): void {
    this.loading.set(true);
    this.error.set(null);

    this.destinationService.getAllDestinations().subscribe({
          next: (data: any) => {
            this.destinations.set(data.content ?? data);
            this.loading.set(false);
          },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load destinations. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
