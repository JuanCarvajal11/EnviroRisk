import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ClimateData } from '../models/risk.models';
import { getClimateLabel } from '../utils/risk.utils';

@Injectable({ providedIn: 'root' })
export class OpenMeteoService {

  private readonly baseUrl = 'https://api.open-meteo.com/v1/forecast';

  constructor(private http: HttpClient) {}

  getClimate(lat: number, lon: number): Observable<ClimateData> {
    const params = [
      `latitude=${lat}`,
      `longitude=${lon}`,
      `current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m`,
      `timezone=auto`,
    ].join('&');

    return this.http.get<any>(`${this.baseUrl}?${params}`).pipe(
      map(data => this.parseClimate(data))
    );
  }

  private parseClimate(data: any): ClimateData {
    const c = data.current ?? {};
    const temp: number = c.temperature_2m ?? 20;
    const humidity: number = c.relative_humidity_2m ?? 60;
    const precipitation: number = c.precipitation ?? 0;

    return {
      rawTemp: temp,
      rawHumidity: humidity,
      precipitation,
      temp: `${temp}°C`,
      humidity: `${humidity}%`,
      label: getClimateLabel(temp, humidity),
    };
  }
}