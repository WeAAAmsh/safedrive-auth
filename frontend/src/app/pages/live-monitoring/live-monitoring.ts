import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize, Subscription, switchMap, takeWhile, timer } from 'rxjs';
import * as L from 'leaflet';

import { LiveMonitoringService } from '../../services/live-monitoring.service';
import { SimulatorService } from '../../services/simulator.service';
import { LiveEvent } from '../../models/live-event.model';

@Component({
  selector: 'app-live-monitoring',
  imports: [DatePipe, RouterLink],
  templateUrl: './live-monitoring.html',
  styleUrl: './live-monitoring.css',
})
export class LiveMonitoring implements OnInit, AfterViewInit, OnDestroy {
  private live = inject(LiveMonitoringService);
  private simulator = inject(SimulatorService);

  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLDivElement>;

  events = this.live.events;
  status = this.live.status;

  simulationStarting = signal(false);
  simulationRunning = signal(false);
  simulationError = signal('');

  private simulationMonitor?: Subscription;

  private map?: L.Map;
  private markers = L.layerGroup();

  constructor() {
    effect(() => {
      this.drawMarkers(this.events());
    });
  }

  ngOnInit(): void {
    this.live.start();
    this.checkSimulationStatus();
  }

  ngAfterViewInit(): void {
    this.map = L.map(this.mapContainer.nativeElement).setView([31.9539, 35.9106], 11);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);

    this.markers.addTo(this.map);
    this.drawMarkers(this.events());
  }

  ngOnDestroy(): void {
    this.simulationMonitor?.unsubscribe();
    this.live.stop();
    this.map?.remove();
  }

  startSimulation(): void {
    if (this.simulationStarting() || this.simulationRunning()) {
      return;
    }

    this.simulationStarting.set(true);
    this.simulationError.set('');

    this.simulator
      .start('risky', 5)
      .pipe(
        finalize(() => {
          this.simulationStarting.set(false);
        }),
      )
      .subscribe({
        next: () => {
          this.simulationRunning.set(true);
          this.monitorSimulation();
        },
        error: (error) => {
          console.error('Failed to start simulation:', error);

          this.simulationError.set(
            error.status === 409
              ? 'A simulation is already running.'
              : 'Could not start the simulation. Make sure the simulator server is running.',
          );
        },
      });
  }

  private checkSimulationStatus(): void {
    this.simulator.getStatus().subscribe({
      next: (result) => {
        if (result.running) {
          this.simulationRunning.set(true);
          this.monitorSimulation();
        }
      },
      error: (error) => {
        console.error('Could not check simulator status:', error);
      },
    });
  }

  private monitorSimulation(): void {
    this.simulationMonitor?.unsubscribe();

    this.simulationMonitor = timer(0, 1000)
      .pipe(
        switchMap(() => this.simulator.getStatus()),
        takeWhile((result) => result.running, true),
        finalize(() => {
          this.simulationRunning.set(false);
        }),
      )
      .subscribe({
        next: (result) => {
          if (!result.running) {
            this.simulationRunning.set(false);
          }
        },
        error: (error) => {
          console.error('Could not monitor simulation:', error);
          this.simulationRunning.set(false);
          this.simulationError.set('Could not retrieve simulation status.');
        },
      });
  }

  clear(): void {
    this.live.clear();
  }

  statusClass(): string {
    switch (this.status()) {
      case 'Connected':
        return 'bg-success';
      case 'Disconnected':
        return 'bg-danger';
      default:
        return 'bg-warning text-dark';
    }
  }

  severityClass(severity: string): string {
    switch (severity) {
      case 'High':
        return 'bg-danger';
      case 'Medium':
        return 'bg-warning text-dark';
      default:
        return 'bg-success';
    }
  }

  private colorFor(severity: string): string {
    switch (severity) {
      case 'High':
        return '#dc3545';
      case 'Medium':
        return '#fd7e14';
      default:
        return '#198754';
    }
  }

  private drawMarkers(events: LiveEvent[]): void {
    if (!this.map) return;

    this.markers.clearLayers();

    for (const e of events) {
      const color = this.colorFor(e.severity);

      const marker = L.circleMarker([e.latitude, e.longitude], {
        radius: e.isHighSeverity ? 10 : 7,
        color,
        fillColor: color,
        fillOpacity: 0.7,
      });

      const popup = document.createElement('div');
      popup.textContent = `${e.driverName} - ${e.type} (${e.severity}) - ${e.speedKmh} km/h`;

      marker.bindPopup(popup);
      marker.addTo(this.markers);
    }
  }
}
