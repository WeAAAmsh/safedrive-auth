import { Component } from "@angular/core";
import { BaseChartDirective } from "ng2-charts";

@Component({
  tandalone: true,
  imports: [CommonModule, BaseChartDirective, RouterLink, ...],
  selector: "app-admin-dashboard",
  styleUrl: "./admin-dashboard.css",
  templateUrl: "./admin-dashboard.html",
})
export class AdminDashboard {}
