import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Vehicle as VehicleService } from '../../services/vehicle';
import { VehicleDto } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicles',
  imports: [CommonModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  private vehicleService = inject(VehicleService);
  private cdr = inject(ChangeDetectorRef);

  vehicles: VehicleDto[] = [];

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading = true;
    this.errorMessage = '';

    this.vehicleService.getVehicles().subscribe({
      next: (response) => {
        console.log('API Response:', response);

        this.vehicles = response.items;

        this.loading = false;

        this.cdr.detectChanges();

        console.log('Vehicles:', this.vehicles);
        console.log('Loading:', this.loading);
      },

      error: (error) => {
        console.error('Vehicle API Error:', error);
        console.log('Status:', error.status);
        console.log('Message:', error.message);
        console.log('Error body:', error.error);

        this.errorMessage = `Error ${error.status}: ${error.message}`;
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
