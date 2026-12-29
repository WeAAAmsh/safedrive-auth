import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DriverScorecardRow } from '../models/scorecard.model';

@Injectable({ providedIn: 'root' })
export class ReportsService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7143/api/Reports/scorecards';

  getScorecards(
    from: string,
    to: string,
    driverId?: number | null,
  ): Observable<DriverScorecardRow[]> {
    return this.http.get<DriverScorecardRow[]>(this.apiUrl, {
      params: this.buildParams(from, to, driverId),
    });
  }

  downloadExcel(from: string, to: string, driverId?: number | null): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/excel`, {
      params: this.buildParams(from, to, driverId),
      responseType: 'blob',
    });
  }

  downloadPdf(from: string, to: string, driverId?: number | null): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/pdf`, {
      params: this.buildParams(from, to, driverId),
      responseType: 'blob',
    });
  }

  private buildParams(from: string, to: string, driverId?: number | null): HttpParams {
    let params = new HttpParams().set('from', from).set('to', to);

    if (driverId) {
      params = params.set('driverId', driverId);
    }

    return params;
  }
}
