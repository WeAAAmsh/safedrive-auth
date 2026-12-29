import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SimulatorService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:5099';

  start(profile: string = 'risky', count: number = 5) {
    return this.http.post<void>(
      `${this.apiUrl}/start`,
      {},
      {
        params: { profile, count },
      },
    );
  }

  getStatus() {
    return this.http.get<{ running: boolean }>(`${this.apiUrl}/status`);
  }
}
