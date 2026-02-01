import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DestinationService } from '../../../core/services/destination.service';
import { CountryService } from '../../../core/services/country.service';
import { Destination } from '../../../core/models/destination.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTabsModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="container">
      @if (loading()) {
        <div class="loading-container">
          <mat-spinner></mat-spinner>
        </div>
      } @else if (destination()) {
        <div class="header-section">
          <button mat-icon-button routerLink="/destinations" class="back-button">
            <mat-icon>arrow_back</mat-icon>
          </button>
          <h1>{{ destination()?.name }}</h1>
        </div>
        }

        <div class="content-grid">
          <div class="main-column">
            <mat-card class="image-card">
              <img
                [src]="destination()?.imageUrl || 'assets/images/placeholder-destination.jpg'"
                [alt]="destination()?.name"
                class="destination-image">
            </mat-card>

            <mat-card class="description-card">
              <mat-card-header>
                <mat-card-title>About {{ destination()?.name }}</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="location-info">
                  <mat-icon>location_on</mat-icon>
                  <span>{{ destination()?.city }}, {{ destination()?.country }}</span>
                </div>



                <p class="description">
                  {{ destination()?.description || 'No description available.' }}
                </p>

                <div class="categories">
                  @for (category of destination()?.categories; track category) {
                    <mat-chip>{{ category }}</mat-chip>
                  }
                </div>

                <div class="action-buttons">
                  @if (authService.isAuthenticated()) {
                    <button mat-raised-button color="primary" (click)="addToTrip()">
                      <mat-icon>add</mat-icon>
                      Add to Trip
                    </button>
                  } @else {
                    <button mat-raised-button color="primary" routerLink="/auth/login">
                      <mat-icon>login</mat-icon>
                      Login to Add to Trip
                    </button>
                  }
                  <button mat-stroked-button>
                    <mat-icon>share</mat-icon>
                    Share
                  </button>
                </div>
              </mat-card-content>
            </mat-card>
          </div>






  `,
  styles: [`
    .container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .header-section {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
    }

    h1 {
      margin: 0;
      font-size: 32px;
      font-weight: 500;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 24px;
    }

    @media (max-width: 992px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
    }

    .main-column, .side-column {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .image-card {
      padding: 0;
      overflow: hidden;
    }

    .destination-image {
      width: 100%;
      height: 400px;
      object-fit: cover;
    }

    .location-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
      margin-bottom: 16px;
    }

    .location-info mat-icon {
      color: #f44336;
    }

    .rating-section {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .stars {
      display: flex;
      gap: 4px;
    }

    .stars mat-icon {
      color: #ffa726;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .rating-text {
      color: #666;
      font-size: 14px;
    }

    .description {
      line-height: 1.6;
      color: #333;
      margin-bottom: 16px;
    }

    .categories {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 24px;
    }

    .action-buttons {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .flag-icon {
      width: 32px;
      height: 24px;
      margin-right: 8px;
      border: 1px solid #ddd;
    }



    .info-item {
      display: flex;
      flex-direction: column;
    }

    .label {
      font-size: 12px;
      color: #666;
      margin-bottom: 4px;
    }

    .value {
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }



    .detail-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
    }

    .detail-item mat-icon {
      color: #3f51b5;
    }
  `]
})
export class DestinationDetailComponent implements OnInit {
  destination = signal<Destination | null>(null);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public authService: AuthService,
    private destinationService: DestinationService,
    private countryService: CountryService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadDestination(id);
    }
  }

  loadDestination(id: number): void {
    this.loading.set(true);
    this.destinationService.getDestinationById(id).subscribe({
      next: (data: Destination) => {
        this.destination.set(data);
        this.loading.set(false);



      },
      error: (error: any) => {
        console.error('Error loading destination', error);
        this.loading.set(false);
      }
    });
  }





  getRatingStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars: string[] = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push('star');
    }
    if (hasHalfStar) {
      stars.push('star_half');
    }
    while (stars.length < 5) {
      stars.push('star_border');
    }

    return stars;
  }

  formatNumber(num: number | undefined): string {
    if (!num) return 'N/A';
    return num.toLocaleString();
  }

  addToTrip(): void {
    const destId = this.destination()?.id;
    if (destId) {
      this.router.navigate(['/trips/new'], {
        queryParams: { destinationId: destId }
      });
    }
  }
}