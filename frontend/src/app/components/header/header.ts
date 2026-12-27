import { Component, OnInit, inject, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { NotificationService } from '../../services/notification';
import { Notification } from '../../models/notification.model';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription, timer, exhaustMap, catchError, of } from 'rxjs';

@Component({
  imports: [DatePipe],
  // The DatePipe is responsible for formatting dates; for instance, instead of displaying the date in its raw format, it presents it as a concise date and time.
  selector: 'app-header', // selector يعني الاسم يلي بناديه لاستدعاء component داخل html
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit, OnDestroy {
  // Get NotificationService using Dependency Injection
  private notificationService = inject(NotificationService);

  // Store notifications
  notifications: Notification[] = [];

  // Number of unread notifications
  unreadCount = 0;

  // Control dropdown visibility
  isNotificationOpen = false;

  // Control loading state
  isLoading = false;

  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  private pollingSubscription?: Subscription;

  // Load unread count when Header initializes
  ngOnInit(): void {
    this.loadUnreadCount();

    this.pollingSubscription = timer(30000, 30000)
      .pipe(
        exhaustMap(() =>
          this.notificationService.getUnreadCount().pipe(
            catchError((error) => {
              console.error('Error polling notifications:', error);
              return of(this.unreadCount);
            }),
          ),
        ),
      )
      .subscribe({
        next: (count) => {
          this.unreadCount = count;
          this.cdr.markForCheck();

          if (this.isNotificationOpen) {
            this.loadNotifications();
          }
        },
      });
  }

  ngOnDestroy(): void {
    this.pollingSubscription?.unsubscribe();
  }

  // Get unread notifications count
  loadUnreadCount(): void {
    this.notificationService.getUnreadCount().subscribe({
      next: (count) => {
        this.unreadCount = count;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading unread count:', error);
      },
    });
  }

  // Open or close notifications dropdown
  toggleNotifications(): void {
    this.isNotificationOpen = !this.isNotificationOpen;

    if (this.isNotificationOpen) {
      this.loadNotifications();
    }
  }

  // Get all notifications
  loadNotifications(): void {
    this.isLoading = true;

    this.notificationService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.isLoading = false;

        this.cdr.markForCheck();
        console.log('Notifications received:', data);
      },
      error: (error) => {
        console.error('Error loading notifications:', error);

        this.isLoading = false;

        this.cdr.markForCheck();
      },
    });
  }

  // Mark one notification as read
  markAsRead(notification: Notification): void {
    if (notification.isRead) {
      return;
    }

    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.isRead = true;
        this.unreadCount = Math.max(0, this.unreadCount - 1);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error marking notification as read:', error);
      },
    });
  }

  // Mark all notifications as read
  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notifications.forEach((notification) => {
          notification.isRead = true;
        });

        this.unreadCount = 0;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error marking all notifications as read:', error);
      },
    });
  }

  // Open notification and mark it as read before navigation
  openNotification(notification: Notification): void {
    this.isNotificationOpen = false;

    // If notification is already read, navigate directly
    if (notification.isRead) {
      if (notification.link) {
        this.router.navigateByUrl(notification.link).catch((error) => {
          console.error('Navigation failed:', error);
        });
      }
      return;
    }

    // Mark notification as read first
    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.isRead = true;
        this.unreadCount = Math.max(0, this.unreadCount - 1);
        this.cdr.detectChanges();

        // Navigate to the notification link after marking it as read
        if (notification.link) {
          this.router.navigateByUrl(notification.link).catch((error) => {
            console.error('Navigation failed:', error);
          });
        }
      },
      error: (error) => {
        console.error('Error marking notification as read:', error);
      },
    });
  }
}

// الكلاس يلي بتمثل ال component
