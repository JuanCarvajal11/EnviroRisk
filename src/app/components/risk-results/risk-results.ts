import { Component, Input, OnChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { NgStyle, DecimalPipe } from '@angular/common';
import {
  LucideAngularModule,
  Wind, CloudRain, Activity,
  AlertTriangle, CheckCircle, AlertCircle, Volume2,
  LucideIconData
} from 'lucide-angular';
import { AirQualityData, ClimateData, HealthData } from '../../models/risk.models';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

type RiskLevel = 'low' | 'medium' | 'high';

interface RiskConfig {
  text: string;
  icon: LucideIconData;
  bgGradient: string;
  textColor: string;
  bgLight: string;
  borderColor: string;
}

const RISK_CONFIG: Record<RiskLevel, RiskConfig> = {
  low: {
    text: 'Bajo',
    icon: CheckCircle,
    bgGradient: 'from-emerald-500 to-green-600',
    textColor: 'text-emerald-700',
    bgLight: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
  medium: {
    text: 'Medio',
    icon: AlertCircle,
    bgGradient: 'from-amber-500 to-orange-600',
    textColor: 'text-amber-700',
    bgLight: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  high: {
    text: 'Alto',
    icon: AlertTriangle,
    bgGradient: 'from-red-500 to-rose-600',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50',
    borderColor: 'border-red-200',
  },
};

const INDICATOR_LEFT: Record<RiskLevel, string> = {
  low: '16.67%',
  medium: '50%',
  high: '83.33%',
};

@Component({
  selector: 'app-risk-results',
  standalone: true,
  imports: [LucideAngularModule, NgStyle, DecimalPipe],
  templateUrl: './risk-results.html',
})
export class RiskResultsComponent implements OnChanges, AfterViewInit {
  @Input() riskLevel: RiskLevel = 'low';
  @Input() location = '';
  @Input() airQuality: AirQualityData = {
    pm25: 0, pm10: 0, co: 0, no2: 0,
    ica: 0, label: '...', index: 'ICA: 0'
  };
  @Input() climate: ClimateData = {
    rawTemp: 0, rawHumidity: 0, precipitation: 0,
    temp: '...', humidity: '...', label: '...'
  };
  @Input() health: HealthData = {
    cases: 0, deaths: 0, recovered: 0,
    trend: '...', label: '...'
  };

  @ViewChild('airChart') airChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('climateChart') climateChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('healthChart') healthChartRef!: ElementRef<HTMLCanvasElement>;
  
  chartInstance: Chart | null = null;
  climateChartInstance: Chart | null = null;
  healthChartInstance: Chart | null = null;

  readonly Wind = Wind;
  readonly CloudRain = CloudRain;
  readonly Activity = Activity;
  readonly Volume2 = Volume2;
  readonly CheckCircle = CheckCircle;
  readonly AlertCircle = AlertCircle;
  readonly AlertTriangle = AlertTriangle;

  config: RiskConfig = RISK_CONFIG['low'];
  indicatorLeft: string = '16.67%';

  ngOnChanges(): void {
    this.config = RISK_CONFIG[this.riskLevel];
    this.indicatorLeft = INDICATOR_LEFT[this.riskLevel];
    this.renderCharts();
  }

  ngAfterViewInit(): void {
    this.renderCharts();
  }

  renderCharts(): void {
    const isDark = document.documentElement.classList.contains('dark');
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isDark ? '#cbd5e1' : '#475569'; // slate-300 / slate-600

    this.renderAirChart(isDark, gridColor, textColor);
    this.renderClimateChart(isDark, gridColor, textColor);
    this.renderHealthChart(isDark, textColor);
  }

  renderAirChart(isDark: boolean, gridColor: string, textColor: string): void {
    if (!this.airChartRef || !this.airChartRef.nativeElement) return;
    if (this.chartInstance) this.chartInstance.destroy();

    const ctx = this.airChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chartInstance = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['PM2.5', 'PM10', 'CO (x0.1)', 'NO2'],
        datasets: [{
          label: 'Contaminantes',
          data: [
            this.airQuality.pm25,
            this.airQuality.pm10,
            this.airQuality.co * 0.1,
            this.airQuality.no2
          ],
          backgroundColor: 'rgba(16, 185, 129, 0.2)', // emerald-500
          borderColor: 'rgba(16, 185, 129, 1)',
          pointBackgroundColor: 'rgba(16, 185, 129, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(16, 185, 129, 1)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: gridColor },
            grid: { color: gridColor },
            pointLabels: { color: textColor, font: { family: "'Inter', sans-serif", size: 10, weight: 'bold' } },
            ticks: { color: textColor, backdropColor: 'transparent', font: { size: 10 } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  renderClimateChart(isDark: boolean, gridColor: string, textColor: string): void {
    if (!this.climateChartRef || !this.climateChartRef.nativeElement) return;
    if (this.climateChartInstance) this.climateChartInstance.destroy();

    const ctx = this.climateChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.climateChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Temp (°C)', 'Humedad (%)'],
        datasets: [{
          label: 'Clima',
          data: [this.climate.rawTemp, this.climate.rawHumidity],
          backgroundColor: [
            'rgba(59, 130, 246, 0.7)', // blue-500
            'rgba(14, 165, 233, 0.7)'  // sky-500
          ],
          borderColor: [
            'rgba(59, 130, 246, 1)',
            'rgba(14, 165, 233, 1)'
          ],
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: "'Inter', sans-serif" } }
          },
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { family: "'Inter', sans-serif", weight: 'bold' } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  renderHealthChart(isDark: boolean, textColor: string): void {
    if (!this.healthChartRef || !this.healthChartRef.nativeElement) return;
    if (this.healthChartInstance) this.healthChartInstance.destroy();

    const ctx = this.healthChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    // Filter out zeros to avoid ugly doughnut pieces if API returns 0
    const dataVals = [this.health.cases, this.health.recovered, this.health.deaths];
    
    this.healthChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Activos', 'Recuperados', 'Fallecidos'],
        datasets: [{
          data: dataVals,
          backgroundColor: [
            'rgba(234, 179, 8, 0.8)',  // yellow-500
            'rgba(16, 185, 129, 0.8)', // emerald-500
            'rgba(239, 68, 68, 0.8)'   // red-500
          ],
          borderWidth: 2,
          borderColor: isDark ? '#1e293b' : '#ffffff' // slate-800 or white
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: textColor,
              font: { family: "'Inter', sans-serif", size: 11 },
              usePointStyle: true,
              boxWidth: 8
            }
          }
        }
      }
    });
  }

  speakResults(): void {
    if (!window.speechSynthesis) return;
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    const locText = this.location ? ` en ${this.location}` : '';
    const textToSpeak = `
      Resultados del análisis${locText}. 
      Nivel de riesgo general: ${this.config.text}. 
      Calidad del aire: ${this.airQuality.label}, con un índice de ${this.airQuality.ica}. 
      Condiciones climáticas: Temperatura de ${this.climate.temp} y ${this.climate.label}. 
      Salud pública: Nivel ${this.health.label}, con una tendencia ${this.health.trend}.
    `;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'es-ES';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  }
}