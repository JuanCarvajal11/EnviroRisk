import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, switchMap, map, throwError } from 'rxjs';
import { Coordinates } from '../models/risk.models';

@Injectable({ providedIn: 'root' })
export class GeolocationService {

  private readonly geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search';

  constructor(private http: HttpClient) {}

  getCurrentPosition(): Observable<Coordinates> {
    return new Observable(observer => {
      if (!navigator.geolocation) {
        observer.error(new Error('Geolocalización no disponible en este navegador.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        pos => {
          observer.next({ lat: pos.coords.latitude, lon: pos.coords.longitude });
          observer.complete();
        },
        () => observer.error(new Error('No se pudo obtener la ubicación. Verifica los permisos.'))
      );
    });
  }

  geocodeCity(cityName: string): Observable<Coordinates> {
    return this.http
      .get<any>(`${this.geocodingUrl}?name=${encodeURIComponent(cityName)}&count=1&language=es`)
      .pipe(
        map(data => {
          const result = data.results?.[0];
          if (!result) throw new Error(`No se encontró la ciudad "${cityName}".`);
          return { lat: result.latitude, lon: result.longitude };
        })
      );
  }

  reverseGeocode(lat: number, lon: number): Observable<string> {
    // Open-Meteo no tiene reverse geocoding; usamos coordenadas como label
    return new Observable(observer => {
      observer.next(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);
      observer.complete();
    });
  }
}