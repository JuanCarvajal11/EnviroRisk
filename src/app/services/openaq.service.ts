import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { AirQualityData } from '../models/risk.models';
import { calculateICA, getAirLabel } from '../utils/risk.utils';

@Injectable({ providedIn: 'root' })
export class OpenaqService {

  // Ya no usamos OpenAQ — usamos Open-Meteo Air Quality (sin CORS, sin API key)
  private readonly baseUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality';

  constructor(private http: HttpClient) {}

  getAirQuality(lat: number, lon: number): Observable<AirQualityData> {
    const params = [
      `latitude=${lat}`,
      `longitude=${lon}`,
      `current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide`,
    ].join('&');

    return this.http.get<any>(`${this.baseUrl}?${params}`).pipe(
      map(data => this.parseAirQuality(data)),
      catchError(() => of(this.fallbackData()))
    );
  }

  private parseAirQuality(data: any): AirQualityData {
    const current = data.current ?? {};

    const pm25: number = current.pm2_5 ?? 0;
    const pm10: number = current.pm10 ?? 0;
    const co: number = current.carbon_monoxide ?? 0;
    const no2: number = current.nitrogen_dioxide ?? 0;

    const ica = calculateICA(pm25, pm10);

    return {
      pm25,
      pm10,
      co,
      no2,
      ica,
      label: getAirLabel(ica),
      index: `ICA: ${ica}`,
    };
  }

  private fallbackData(): AirQualityData {
    return {
      pm25: 0, pm10: 0, co: 0, no2: 0,
      ica: 0, label: 'Sin datos', index: 'ICA: N/A',
    };
  }
}