import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LiveMonitoringService } from '../../services/live-monitoring.service';

@Component({
  selector: 'app-live-monitoring',
  imports: [DatePipe, RouterLink],
  templateUrl: './live-monitoring.html',
  styleUrl: './live-monitoring.css',
})
export class LiveMonitoring implements OnInit, OnDestroy {
  private live = inject(LiveMonitoringService);

  events = this.live.events;
  status = this.live.status;

  ngOnInit(): void {
    this.live.start();
  }

  ngOnDestroy(): void {
    this.live.stop();
  }

  clear(): void {
    this.live.clear();
  }
}
