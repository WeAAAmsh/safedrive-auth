<<<<<<< HEAD
import { ChangeDetectorRef, Component, OnDestroy, OnInit, effect, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription, catchError, exhaustMap, of, timer } from 'rxjs';
import { NotificationService } from '../../../services/notification';
import { LiveMonitoringService } from '../../../services/live-monitoring.service';
import { Notification } from '../../../models/notification.model';

@Component({
  imports: [DatePipe],
=======
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Authentication } from '../../../Core/services/authentication';
import { Users } from '../../../Core/services/users';

@Component({
  imports: [RouterLink],
>>>>>>> main
  selector: 'app-admin-header',
  styleUrl: './admin-header.css',
  templateUrl: './admin-header.html',
})
<<<<<<< HEAD
export class AdminHeader implements OnInit, OnDestroy {
  private notificationService = inject(NotificationService);
  private liveMonitoring = inject(LiveMonitoringService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  private pollingSubscription?: Subscription;

  notifications: Notification[] = [];
  unreadCount = 0;
  isLoading = false;

  constructor() {
    // When a live event arrives, refresh the bell (the server creates the
    // notification right after saving the event, so we wait a moment)
    effect(() => {
      if (this.liveMonitoring.events().length > 0) {
        setTimeout(() => this.loadUnreadCount(), 1000);
      }
    });
  }

  ngOnInit(): void {
    this.loadUnreadCount();

    // Poll the unread count every 30 seconds
    this.pollingSubscription = timer(30000, 30000)
      .pipe(
        exhaustMap(() =>
          this.notificationService.getUnreadCount().pipe(catchError(() => of(this.unreadCount))),
        ),
      )
      .subscribe((count) => {
        this.unreadCount = count;
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.pollingSubscription?.unsubscribe();
  }

  loadUnreadCount(): void {
    this.notificationService.getUnreadCount().subscribe({
      next: (count) => {
        this.unreadCount = count;
        this.cdr.detectChanges();
      },
      error: (error) => console.error('Error loading unread count:', error),
    });
  }

  loadNotifications(): void {
    this.isLoading = true;

    this.notificationService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading notifications:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notifications.forEach((n) => (n.isRead = true));
        this.unreadCount = 0;
        this.cdr.detectChanges();
      },
      error: (error) => console.error('Error marking all as read:', error),
    });
  }

  // Mark as read, then go to the page the notification points to
  openNotification(notification: Notification): void {
    const go = () => {
      if (notification.link) {
        // The backend sends links like /trips/2; our pages live under /admin
        const url = notification.link.startsWith('/admin')
          ? notification.link
          : '/admin' + notification.link;
        this.router.navigateByUrl(url).catch((e) => console.error('Navigation failed:', e));
      }
    };

    if (notification.isRead) {
      go();
      return;
    }

    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.isRead = true;
        this.unreadCount = Math.max(0, this.unreadCount - 1);
        this.cdr.detectChanges();
        go();
      },
      error: (error) => console.error('Error marking as read:', error),
    });
  }
}
=======
export class AdminHeader {
  private auth = inject(Authentication);
  users = inject(Users);
  menuOpen = signal(false);

  user = computed(() => this.auth.currentSession()?.user);

  logout() {
    this.auth.logout();
  }
}
>>>>>>> main
