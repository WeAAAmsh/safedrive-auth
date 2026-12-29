import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { VehicleDto, PagedResponse } from '../models/vehicle.model';

@Injectable({
  providedIn: 'root',
})
export class Vehicle {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7143/api/Vehicles';

  getVehicles(): Observable<PagedResponse<VehicleDto>> {
    return this.http.get<PagedResponse<VehicleDto>>(this.apiUrl, {
      params: {
        pageNumber: 1,
        pageSize: 10,
        sortDescending: false,
      },
    });
  }
}
