import { Component } from '@angular/core';
import { UserStatsCards } from '../user-stats-cards/user-stats-cards';

@Component({
  imports: [UserStatsCards],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {}
