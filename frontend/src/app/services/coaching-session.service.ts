import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CoachingSession } from '../models/coaching-session.model';

@Injectable({
  providedIn: 'root',
})
export class CoachingSessionService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7143/api/CoachingSessions';

  getCoachingSession(id: number): Observable<CoachingSession> {
    return this.http.get<CoachingSession>(`${this.apiUrl}/${id}`);
  }
}
