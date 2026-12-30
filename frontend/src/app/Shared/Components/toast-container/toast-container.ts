import { Component, inject } from '@angular/core';
import { ToastService } from '../../../Core/services/toast-service';

@Component({
  selector: 'app-toast-container',
  styleUrl: './toast-container.css',
  templateUrl: './toast-container.html',
})
export class ToastContainer {
  toastService = inject(ToastService);
}
