import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { WishlistService } from '../../../core/services/wishlist.service';
import { WishlistItem } from '../../../core/models/wishlist.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  template: `
    <div style="padding:24px; max-width:1000px; margin:0 auto;">

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
        <h1 style="margin:0;">My Wishlist</h1>
        <span style="color:#666;">[{{ wishlist().length }} destinations]</span>
      </div>

      @if (loading()) {
        <div style="display:flex; justify-content:center; padding:60px 0;">
          <mat-spinner></mat-spinner>
        </div>
      } @else if (error()) {
        <mat-card style="text-align:center; padding:40px;">
          <p style="color:red;">{{ error() }}</p>
          <button mat-raised-button (click)="loadWishlist()">Retry</button>
        </mat-card>
      } @else if (wishlist().length === 0) {
        <mat-card style="text-align:center; padding:60px 24px;">
          <mat-icon style="font-size:64px; width:64px; height:64px; color:#ccc;">favorite_border</mat-icon>
          <p style="color:#666; margin-top:16px;">Your wishlist is empty.<br>Start exploring destinations!</p>
          <button mat-raised-button color="primary" routerLink="/destinations" style="margin-top:16px;">
            Explore Destinations
          </button>
        </mat-card>
      } @else {
        <div style="display:flex; flex-direction:column; gap:16px;">
          @for (item of wishlist(); track item.id) {
            <mat-card style="display:flex; flex-direction:row; overflow:hidden;">

              <!-- الصورة -->
              @if (item.imageUrl) {
                <img [src]="item.imageUrl" style="width:200px; min-height:150px; object-fit:cover; flex-shrink:0;">
              } @else {
                <div style="width:200px; min-height:150px; background:#e0e0e0; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                  <mat-icon style="font-size:48px; width:48px; height:48px; color:#999;">landscape</mat-icon>
                </div>
              }

              <!-- المعلومات -->
              <mat-card-content style="flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <h3 style="margin:8px 0 4px;">{{ item.destinationName }}</h3>
                  <p style="color:#666; margin:0 0 8px; display:flex; align-items:center; gap:4px;">
                    <mat-icon style="font-size:16px; width:16px; height:16px;">location_on</mat-icon>
                    {{ item.city ? item.city + ', ' : '' }}{{ item.country }}
                  </p>
                  <p style="color:#999; font-size:0.8rem; margin:0;">
                    Added {{ item.addedAt | date:'MMM d, yyyy' }}
                  </p>
                </div>

                <div style="display:flex; gap:8px; margin-top:12px;">
                  <button mat-raised-button color="primary" [routerLink]="['/destinations', item.destinationId]">
                    <mat-icon>visibility</mat-icon>
                    View
                  </button>
                  <button mat-raised-button color="warn" (click)="removeFromWishlist(item)">
                    <mat-icon>delete</mat-icon>
                    Remove
                  </button>
                </div>
              </mat-card-content>
            </mat-card>
          }
        </div>
      }

    </div>
  `
})
export class WishlistComponent implements OnInit {

  wishlist = signal<WishlistItem[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private wishlistService: WishlistService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.loading.set(true);
    this.error.set(null);

    this.wishlistService.getWishlist().subscribe({
      next: (data) => {
        this.wishlist.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load wishlist.');
        this.loading.set(false);
      }
    });
  }

  removeFromWishlist(item: WishlistItem): void {
    this.wishlistService.removeFromWishlist(item.destinationId).subscribe({
      next: () => {
        // بيـ remove من الـ local signal بدون ما يـ reload كل الـ list
        this.wishlist.update(list => list.filter(w => w.id !== item.id));
        this.snackBar.open(`Removed ${item.destinationName}`, 'Close', { duration: 2000 });
      },
      error: () => {
        this.snackBar.open('Failed to remove item', 'Close', { duration: 2000 });
      }
    });
  }
}