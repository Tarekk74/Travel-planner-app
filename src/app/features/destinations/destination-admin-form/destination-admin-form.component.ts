import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { DestinationService, DestinationSuggestion } from '../../../core/services/destination.service';
import { DestinationCategory, DestinationRequest } from '../../../core/models/destination.model';

@Component({
  selector: 'app-destination-admin-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './destination-admin-form.component.html',
  styleUrls: ['./destination-admin-form.component.scss']
})
export class DestinationAdminFormComponent implements OnInit {

  loading = signal(false);
  error = signal<string | null>(null);
  suggestionsLoading = signal(true);

  categories = Object.values(DestinationCategory);

  // All suggestions from backend
  allSuggestions = signal<DestinationSuggestion[]>([]);
  // Filtered suggestions based on country field typing
  filteredSuggestions = signal<DestinationSuggestion[]>([]);

  // Store selected suggestion to extract all data
  selectedSuggestion = signal<DestinationSuggestion | null>(null);

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(20)]],
    country: ['', Validators.required],
    capital: [''],
    city: [''],
    region: [''],
    population: [null as number | null],
    currency: [''],
    imageUrl: [''],
    category: [null as DestinationCategory | null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private destinationService: DestinationService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Fetch all suggestions from backend when page loads
    this.destinationService.getSuggestions().subscribe({
      next: (data) => {
        console.log('✅ Suggestions loaded:', data.length, 'countries');
        this.allSuggestions.set(data);
        this.suggestionsLoading.set(false);
      },
      error: (err) => {
        console.error(' Failed to load suggestions:', err);
        this.error.set('Failed to load country suggestions. Please try again.');
        this.suggestionsLoading.set(false);
        this.snackBar.open('Failed to load suggestions from REST Countries API', 'Close', {
          duration: 5000
        });
      }
    });

    // Listen to country field changes and filter suggestions
    this.form.get('country')!.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe((value: string | null) => {
      if (!value || value.length < 2) {
        this.filteredSuggestions.set([]);
        return;
      }
      // Filter locally without calling backend again
      const filtered = this.allSuggestions().filter(s =>
        s.country.toLowerCase().includes(value.toLowerCase())
      );
      this.filteredSuggestions.set(filtered.slice(0, 10)); // Show top 10 results
    });
  }

  // When user selects a suggestion from autocomplete, auto-fill all fields
  onSuggestionSelected(suggestion: DestinationSuggestion): void {
    console.log(' Suggestion selected:', suggestion);

    this.selectedSuggestion.set(suggestion);

    this.form.patchValue({
      country: suggestion.country,
      capital: suggestion.capital || '',
      city: suggestion.capital || '', // Default city to capital
      region: suggestion.region || '',
      population: suggestion.population || null,
      currency: suggestion.currency || '',
      imageUrl: suggestion.profileImageUrl || ''
    });

    this.snackBar.open(`Auto-filled data for ${suggestion.country}`, 'Close', {
      duration: 2000
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please fill all required fields');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const formValue = this.form.value;

    // Build payload matching backend DestinationRequest
    const payload: DestinationRequest = {
      name: formValue.name!,
      description: formValue.description!,
      country: formValue.country!,
      capital: formValue.capital || undefined,
      city: formValue.city || undefined,
      region: formValue.region || undefined,
      population: formValue.population || undefined,
      currency: formValue.currency || undefined,
      category: formValue.category!,
      flagUrl: formValue.imageUrl || undefined // Backend expects flagUrl
    };

    console.log('📤 Sending payload:', payload);

    this.destinationService.createDestination(payload).subscribe({
      next: (response) => {
        console.log(' Destination created:', response);
        this.loading.set(false);
        this.snackBar.open('Destination created successfully!', 'Close', {
          duration: 3000
        });
        this.router.navigate(['/destinations']);
      },
      error: (err: any) => {
        console.error(' Creation failed:', err);
        this.loading.set(false);

        const errorMsg = err.error?.message || err.message || 'Failed to create destination';
        this.error.set(errorMsg);

        this.snackBar.open(errorMsg, 'Close', {
          duration: 5000
        });
      }
    });
  }
}