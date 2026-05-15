import { Injectable, signal, computed } from '@angular/core';
import { forkJoin, switchMap, tap, catchError, of } from 'rxjs';
import { GeolocationService } from './geolocation.service';
import { OpenMeteoService } from './open-meteo.service';
import { OpenaqService } from './openaq.service';
import { DiseaseService } from './disease.service';
import {
  AppState, Coordinates, RiskLevel, RiskResult
} from '../models/risk.models';
import {
  normalizeAirScore, normalizeClimateScore,
  normalizeHealthScore, calculateRiskLevel
} from '../utils/risk.utils';

@Injectable({ providedIn: 'root' })
export class RiskCalculatorService {

  // --- Signals de estado ---
  readonly state = signal<AppState>('idle');
  readonly result = signal<RiskResult | null>(null);
  readonly errorMessage = signal<string>('');
  readonly locationLabel = signal<string>('');

  readonly isLoading = computed(() => this.state() === 'loading');
  readonly hasResult = computed(() => this.state() === 'success' && this.result() !== null);
  readonly hasError = computed(() => this.state() === 'error');

  constructor(
    private geo: GeolocationService,
    private meteo: OpenMeteoService,
    private openaq: OpenaqService,
    private disease: DiseaseService,
  ) { }

  analyzeByCity(cityName: string): void {
    this.state.set('loading');
    this.errorMessage.set('');
    this.locationLabel.set(cityName);

    this.geo.geocodeCity(cityName).pipe(
      switchMap(coords => this.fetchAllAPIs(coords)),
    ).subscribe({
      next: result => this.onSuccess(result),
      error: err => this.onError(err),
    });
  }

  analyzeByCurrentPosition(): void {
    this.state.set('loading');
    this.errorMessage.set('');

    this.geo.getCurrentPosition().pipe(
      tap(coords => this.locationLabel.set(`${coords.lat.toFixed(3)}, ${coords.lon.toFixed(3)}`)),
      switchMap(coords => this.fetchAllAPIs(coords)),
    ).subscribe({
      next: result => this.onSuccess(result),
      error: err => this.onError(err),
    });
  }

  private fetchAllAPIs(coords: Coordinates) {
    return forkJoin({
      climate: this.meteo.getClimate(coords.lat, coords.lon),
      air: this.openaq.getAirQuality(coords.lat, coords.lon),
      health: this.disease.getHealthData('colombia'),
    }).pipe(
      tap(({ climate, air, health }) => {
        // Quitar estos logs en producción
        console.log('🌡️ Clima:', climate);
        console.log('💨 Aire:', air);
        console.log('🦠 Salud:', health);
      }),
      switchMap(async ({ climate, air, health }) => {
        const airScore = normalizeAirScore(air);
        const climateScore = normalizeClimateScore(climate);
        const healthScore = normalizeHealthScore(health);

        const score = Math.round(
          (airScore * 0.4) + (climateScore * 0.3) + (healthScore * 0.3)
        );
        const level: RiskLevel = calculateRiskLevel(score);

        return { level, score, airQuality: air, climate, health } satisfies RiskResult;
      })
    );
  }

  analyzeByCoordinates(lat: number, lon: number): void {
  this.state.set('loading');
  this.errorMessage.set('');
  this.locationLabel.set(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);

  this.fetchAllAPIs({ lat, lon }).subscribe({
    next: result => this.onSuccess(result),
    error: err => this.onError(err),
  });
}

  private onSuccess(result: RiskResult): void {
    this.result.set(result);
    this.state.set(result.score === 0 ? 'noData' : 'success');
  }

  private onError(err: Error): void {
    this.errorMessage.set(err.message || 'Error al obtener los datos. Intenta de nuevo.');
    this.state.set('error');
  }

  reset(): void {
    this.state.set('idle');
    this.result.set(null);
    this.errorMessage.set('');
  }
}