import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DestinationService } from '../../../core/services/destination.service';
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
    MatFormFieldModule
  ],
  templateUrl: './destination-admin-form.component.html',
  styleUrls: ['./destination-admin-form.component.scss']
})
export class DestinationAdminFormComponent {

  loading = signal(false);
  error = signal<string | null>(null);

  // ← categories مطابقة الـ enum في الباك بالضبط
  categories = Object.values(DestinationCategory);

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(20)]],
    country: ['', Validators.required],
    city: [''],
    imageUrl: [''],
    category: [null as string | null, Validators.required]  // ← single select
  });

  constructor(
    private fb: FormBuilder,
    private destinationService: DestinationService,
    private router: Router
  ) {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    // ← بنـ build الـ payload مطابق DestinationRequest فقط
    const payload: DestinationRequest = {
      name: this.form.value.name!,
      description: this.form.value.description!,
      country: this.form.value.country!,
      city: this.form.value.city || undefined,
      imageUrl: this.form.value.imageUrl || undefined,
      categories: this.form.value.category
        ? [this.form.value.category as DestinationCategory]
        : []
    };

    this.destinationService.createDestination(payload).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/admin/destinations']);  // ← بيـ redirect لـ admin list بعد الإضافة
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
        this.error.set('Failed to create destination');
      }
    });
  }
}