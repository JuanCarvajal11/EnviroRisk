import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { HealthData } from '../models/risk.models';
import { getHealthLabel, getHealthTrend } from '../utils/risk.utils';

@Injectable({ providedIn: 'root' })
export class DiseaseService {

  private readonly baseUrl = 'https://disease.sh/v3/covid-19/countries';

  constructor(private http: HttpClient) { }

  getHealthData(country = 'colombia'): Observable<HealthData> {
    return this.http.get<any>(`${this.baseUrl}/${country}`).pipe(
      map(data => this.parseHealth(data)),
      catchError(() => of(this.fallbackData()))
    );
  }

  private parseHealth(data: any): HealthData {
    const active: number = data.active ?? 0;
    const critical: number = data.critical ?? 0;
    const casesPerMillion: number = data.casesPerOneMillion ?? 0;

    // Usar casos activos y críticos en lugar de todayCases
    const relevantScore = active > 10000 ? 500
      : critical > 1000 ? 300
        : casesPerMillion > 5000 ? 200 : 0;

    return {
      cases: active,
      deaths: critical,
      recovered: data.recovered ?? 0,
      trend: getHealthTrend(relevantScore),
      label: getHealthLabel(relevantScore),
    };
  }

  private fallbackData(): HealthData {
    return { cases: 0, deaths: 0, recovered: 0, trend: 'Sin datos', label: 'Sin datos' };
  }
}