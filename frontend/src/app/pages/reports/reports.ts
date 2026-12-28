import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ReportsService } from '../../services/reports.service';
import { DriverScorecardRow } from '../../models/scorecard.model';

@Component({
  selector: 'app-reports',
  imports: [FormsModule],
  templateUrl: './reports.html',
})
export class Reports {
  private reportsService = inject(ReportsService);

  // Default range: the last 30 days
  from = this.toInputDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
  to = this.toInputDate(new Date());
  driverId: number | null = null;

  rows = signal<DriverScorecardRow[]>([]);
  loading = signal(false);
  exporting = signal(false);
  errorMessage = signal('');
  searched = signal(false);

  load(): void {
    if (!this.isRangeValid()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.reportsService.getScorecards(this.from, this.to, this.driverId).subscribe({
      next: (data) => {
        this.rows.set(data);
        this.searched.set(true);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading scorecards:', error);
        this.errorMessage.set('Unable to load the scorecards.');
        this.loading.set(false);
      },
    });
  }

  exportExcel(): void {
    this.export(this.reportsService.downloadExcel(this.from, this.to, this.driverId), 'xlsx');
  }

  exportPdf(): void {
    this.export(this.reportsService.downloadPdf(this.from, this.to, this.driverId), 'pdf');
  }

  riskClass(risk: string): string {
    switch (risk) {
      case 'Low':
        return 'bg-success';
      case 'Medium':
        return 'bg-warning text-dark';
      case 'High':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  private export(request: Observable<Blob>, extension: string): void {
    if (!this.isRangeValid()) {
      return;
    }

    this.exporting.set(true);
    this.errorMessage.set('');

    request.subscribe({
      next: (blob) => {
        const fileName = `driver-scorecards_${this.from.replaceAll('-', '')}_${this.to.replaceAll('-', '')}.${extension}`;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
        this.exporting.set(false);
      },
      error: (error) => {
        console.error('Export failed:', error);
        this.errorMessage.set('Unable to export the report.');
        this.exporting.set(false);
      },
    });
  }

  private isRangeValid(): boolean {
    if (!this.from || !this.to) {
      this.errorMessage.set('Please choose both dates.');
      return false;
    }

    if (this.to < this.from) {
      this.errorMessage.set('"To" must be on or after "From".');
      return false;
    }

    return true;
  }

  private toInputDate(date: Date): string {
    return date.toISOString().slice(0, 10);
  }
}
