import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { DestinationService } from '../../../core/services/destination.service';
import { Destination } from '../../../core/models/destination.model';
import { CountryService } from '../../../core/services/country.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './destination-detail.component.html',
  styleUrls: ['./destination-detail.component.css']
})
export class DestinationDetailComponent implements OnInit {

  destination = signal<Destination | null>(null);
  countryInfo = signal<any>(null);
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private destinationService: DestinationService,
    private countryService: CountryService,
    public authService: AuthService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.destinationService.getDestinationById(id).subscribe({
      next: (res: Destination) => {
        this.destination.set(res);

        this.countryService.getCountryInfo(res.country).subscribe(
          (info: any) => {
            this.countryInfo.set(info);
          }
        );

        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  formatNumber(value: number | undefined | null): string {
    if (value == null) return '—';
    return value.toLocaleString();
  }

  addToTrip(): void {
    // TODO: implement trip logic
    console.log('Adding to trip:', this.destination()?.name);
  }

  // ← delete بيـ confirm أولاً ثم بيـ call الـ service
  deleteDestination(): void {
    const confirmed = confirm(`Are you sure you want to delete "${this.destination()?.name}"?`);
    if (!confirmed) return;

    const id = this.destination()?.id;
    if (id == null) return;

    this.destinationService.deleteDestination(id).subscribe({
      next: () => {
        this.router.navigate(['/destinations']);
      },
      error: (err) => {
        console.error('Delete failed:', err);
        alert('Failed to delete destination.');
      }
    });
  }
}