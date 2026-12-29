import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DrivingEvent {
  id: number;
  tripId: number;
  type: number;
  severity: number;
  speedKmh: number | null;
  latitude: number | null;
  longitude: number | null;
  occurredAt: string;
  reviewStatus: number;
  disputeReason: string | null;
  reviewNote: string | null;
  reviewerName: string | null;
}

export interface TripDetails {
  id: number;
  driverName: string;
  vehiclePlateNumber: string;
  startedAt: string;
  endedAt: string | null;
  distanceKm: number | null;
  score: number | null;
  status: number | string;
  events: DrivingEvent[];
}

@Injectable({
  providedIn: 'root',
})
export class TripDetailsService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7143/api/Trips';

  getTripDetails(id: number): Observable<TripDetails> {
    return this.http.get<TripDetails>(`${this.apiUrl}/${id}`);
  }
}
