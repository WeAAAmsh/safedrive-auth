// This file is responsible for communication between
// Angular and the Notifications API that we have on the backend.

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// RxJS stands for Reactive Extensions for JavaScript;
// It is a library used in Angular to handle asynchronous data.
// - إرسال HTTP Request للـ Backend.
// - استقبال البيانات من API.
// - التعامل مع تدفق البيانات (Data Streams).

import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private http = inject(HttpClient);
  //- HttpClient: A built-in Angular service for handling HTTP requests. - inject(): An Angular method used to obtain an instance of a service or dependency. - private: Indicates that the `http` variable is accessible only within this class.

  private apiUrl = 'https://localhost:7143/api/Notifications';
  // Get all notifications
  getNotifications(unreadOnly: boolean = false): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.apiUrl, {
      params: {
        unreadOnly: unreadOnly,
      },
    });
  }
  // Get unread notifications count
  getUnreadCount(): Observable<number> {
    // - We send a GET request. - We receive a numeric value from the backend. - The result arrives asynchronously; therefore, the return type is `Observable<number>`.
    return this.http.get<number>(`${this.apiUrl}/unread-count`);
  }
  // Mark one notification as read
  markAsRead(id: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${id}/read`, {});
  }
  // Mark all notifications as read
  markAllAsRead(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/read-all`, {});
  }
}
