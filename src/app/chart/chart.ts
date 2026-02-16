import { Component, OnInit, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './chart.html',
  styleUrl: './chart.css'
})
export class ChartComponent implements OnInit {
  private http = inject(HttpClient);

  // 1. Chart Configuration
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top' }
    }
  };
  public barChartType: ChartType = 'bar';

  // 2. Signal for Chart Data
  public chartData = signal<ChartData<'bar'> | null>(null);

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any>('https://dummyjson.com/quotes?limit=15').subscribe(res => {
      const quotes = res.quotes;

      // Logic: Count characters in each author's name as a "Stat" 
      // or just list the first 10 quotes lengths
      const labels = quotes.map((q: any) => q.author.split(' ')[0]); // Get first name
      const quoteLengths = quotes.map((q: any) => q.quote.length);

      this.chartData.set({
        labels: labels,
        datasets: [
          { 
            data: quoteLengths, 
            label: 'Length of Quote (Characters)',
            backgroundColor: '#0d6efd',
            borderColor: '#0a58ca',
            borderWidth: 1
          }
        ]
      });
    });
  }
}