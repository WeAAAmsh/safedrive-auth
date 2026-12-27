import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';
import { LiveMonitoringService } from '../../services/live-monitoring.service';
import { LiveEvent } from '../../models/live-event.model';

@Component({
  selector: 'app-live-monitoring',
  imports: [DatePipe, RouterLink],
  templateUrl: './live-monitoring.html',
  styleUrl: './live-monitoring.css',
})
export class LiveMonitoring implements OnInit, AfterViewInit, OnDestroy {
  private live = inject(LiveMonitoringService);

  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLDivElement>;

  events = this.live.events;
  status = this.live.status;

  private map?: L.Map;
  private markers = L.layerGroup();

  constructor() {
    // Redraw the map markers every time the events list changes
    effect(() => {
      this.drawMarkers(this.events());
    });
  }

  ngOnInit(): void {
    this.live.start();
  }

  ngAfterViewInit(): void {
    // Create the map (centered on Amman) with OpenStreetMap tiles
    this.map = L.map(this.mapContainer.nativeElement).setView([31.9539, 35.9106], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
    this.markers.addTo(this.map);

    // Show events that already arrived before the map was ready
    this.drawMarkers(this.events());
  }

  ngOnDestroy(): void {
    this.live.stop();
    this.map?.remove();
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
    if (!this.map) return; // map is not ready yet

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
