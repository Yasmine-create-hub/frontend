import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { DashboardService, DashboardStats } from '../../services/dashboard.service';
import { Chart, registerables } from 'chart.js';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [CommonModule,RouterOutlet,RouterModule] 
})
export class DashboardComponent implements OnInit, AfterViewInit {
  stats: DashboardStats | null = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (data: DashboardStats) => {
        this.stats = data;
        this.renderCharts();
      },
      error: (err: any) => console.error('Erreur chargement stats', err)
    });
  }

  ngAfterViewInit(): void {}

  private renderCharts(): void {
    if (!this.stats) return;

    const ctx = document.getElementById('demandesChart') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['En attente', 'Validées', 'Refusées'],
          datasets: [{
            data: [
              this.stats.demandesEnAttente,
              this.stats.demandesValidees,
              this.stats.demandesRefusees
            ],
            backgroundColor: ['#FBBF24', '#3B82F6', '#EF4444']
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: 'bottom' } }
        }
      });
    }
  }
}
