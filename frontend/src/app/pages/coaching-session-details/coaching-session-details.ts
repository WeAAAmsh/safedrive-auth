import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';

import { CoachingSessionService } from '../../services/coaching-session.service';
import { CoachingSession } from '../../models/coaching-session.model';

@Component({
  selector: 'app-coaching-session-details',
  imports: [CommonModule],
  templateUrl: './coaching-session-details.html',
  styleUrl: './coaching-session-details.css',
})
export class CoachingSessionDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private coachingService = inject(CoachingSessionService);
  private cdr = inject(ChangeDetectorRef);

  session: CoachingSession | null = null;

  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid coaching session ID.';
      this.isLoading = false;
      return;
    }

    this.coachingService
      .getCoachingSession(id)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }),
      )
      .subscribe({
        next: (data) => {
          console.log('Coaching session received:', data);
          this.session = data;
        },
        error: (error) => {
          console.error('Error loading coaching session:', error);
          this.errorMessage = 'Unable to load coaching session details.';
        },
      });
  }

  getStatus(status: number): string {
    const statuses: Record<number, string> = {
      1: 'Scheduled',
      2: 'Completed',
      3: 'Missed',
    };

    return statuses[status] ?? `Unknown (${status})`;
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

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
