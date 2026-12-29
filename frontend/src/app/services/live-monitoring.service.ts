import { Injectable, inject, signal } from '@angular/core';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { AuthService } from './auth';
import { LiveEvent } from '../models/live-event.model';

export type ConnectionStatus = 'Disconnected' | 'Connecting' | 'Connected' | 'Reconnecting';

@Injectable({ providedIn: 'root' })
export class LiveMonitoringService {
  private authService = inject(AuthService);
  private connection?: HubConnection;

  // Latest events first (we keep the last 50 only)
  readonly events = signal<LiveEvent[]>([]);
  readonly status = signal<ConnectionStatus>('Disconnected');

  async start(): Promise<void> {
    if (this.connection) {
      return;
    }

    this.connection = new HubConnectionBuilder()
      .withUrl('https://localhost:7143/hubs/monitoring', {
        // The JWT travels in the query string (WebSocket cannot send headers)
        accessTokenFactory: () => this.authService.getToken() ?? '',
      })
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Warning)
      .build();

    // The server sends "ReceiveEvent" to the group "safety-managers"
    this.connection.on('ReceiveEvent', (event: LiveEvent) => {
      this.events.update((list) => [event, ...list].slice(0, 50));
    });

    this.connection.onreconnecting(() => this.status.set('Reconnecting'));
    this.connection.onreconnected(() => this.status.set('Connected'));
    this.connection.onclose(() => this.status.set('Disconnected'));

    this.status.set('Connecting');

    try {
      await this.connection.start();
      this.status.set('Connected');
    } catch (error) {
      console.error('Live monitoring connection failed:', error);
      this.connection = undefined;
      this.status.set('Disconnected');
    }
  }

  async stop(): Promise<void> {
    await this.connection?.stop();
    this.connection = undefined;
    this.status.set('Disconnected');
  }

  clear(): void {
    this.events.set([]);
  }
}
