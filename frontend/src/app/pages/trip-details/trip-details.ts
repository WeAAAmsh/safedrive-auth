import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDetailsService, TripDetails } from '../../services/trip-details.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-trip-details',
  imports: [CommonModule],
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css',
})
export class TripDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private tripService = inject(TripDetailsService);
  private cdr = inject(ChangeDetectorRef);

  trip: TripDetails | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid trip ID.';
      this.isLoading = false;
      return;
    }

    this.tripService.getTripDetails(id).subscribe({
      next: (data) => {
        console.log('Trip details received:', data);

        this.trip = data;
        this.isLoading = false;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading trip details:', error);

        this.errorMessage = 'Unable to load trip details.';
        this.isLoading = false;

        this.cdr.detectChanges();
      },
    });
  }
  getEventType(type: number): string {
    const types: Record<number, string> = {
      1: 'Speeding',
      2: 'Harsh Braking',
      3: 'Harsh Acceleration',
      4: 'Sharp Turn',
      5: 'Phone Use',
    };

    return types[type] ?? `Unknown (${type})`;
  }

  getSeverity(severity: number): string {
    const levels: Record<number, string> = {
      1: 'Low',
      2: 'Medium',
      3: 'High',
    };

    return levels[severity] ?? `Unknown (${severity})`;
  }

  getReviewStatus(status: number): string {
    const statuses: Record<number, string> = {
      1: 'New',
      2: 'Reviewed',
      3: 'Disputed',
      4: 'Accepted',
      5: 'Dismissed',
    };

    return statuses[status] ?? `Unknown (${status})`;
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
