import { Component, EventEmitter, Output, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, MapPin, Search, Navigation } from 'lucide-angular';
import * as L from 'leaflet';

interface City {
  name: string;
  label: string;
}

@Component({
  selector: 'app-location-section',
  standalone: true,
  imports: [LucideAngularModule, FormsModule],
  templateUrl: './location-section.html',
})
export class LocationSectionComponent implements AfterViewInit, OnDestroy {
  @Output() analyze = new EventEmitter<string>();
  @Output() useCurrentLocation = new EventEmitter<void>();

  readonly MapPin = MapPin;
  readonly Search = Search;
  readonly Navigation = Navigation;

  location = '';
  selectedCoords: { lat: number; lon: number } | null = null;

  private map!: L.Map;
  private marker!: L.Marker;

  readonly cities: City[] = [
    { name: 'Bogotá, Colombia', label: '🏙️ Bogotá' },
    { name: 'Medellín, Colombia', label: '🌸 Medellín' },
    { name: 'Cali, Colombia', label: '💃 Cali' },
    { name: 'Barranquilla, Colombia', label: '🎉 Barranquilla' },
    { name: 'Cartagena, Colombia', label: '🏖️ Cartagena' },
    { name: 'Manizales, Colombia', label: '☕ Manizales' },
    { name: 'Pereira, Colombia', label: '🌿 Pereira' },
    { name: 'Bucaramanga, Colombia', label: '🌄 Bucaramanga' },
    { name: 'Santa Marta, Colombia', label: '🏝️ Santa Marta' },
    { name: 'Cúcuta, Colombia', label: '🌡️ Cúcuta' },
    { name: 'Ibagué, Colombia', label: '🎵 Ibagué' },
    { name: 'Pasto, Colombia', label: '🌋 Pasto' },
    { name: 'Villavicencio, Colombia', label: '🐊 Villavicencio' },
    { name: 'Montería, Colombia', label: '🐄 Montería' },
    { name: 'Armenia, Colombia', label: '☕ Armenia' },
  ];

  ngAfterViewInit(): void {
    this.initMap();
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap(): void {
    // Centrado en Colombia
    this.map = L.map('map', {
      center: [4.5709, -74.2973],
      zoom: 6,
      zoomControl: true,
    });

    // Tiles gratuitos de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(this.map);

    // Ícono personalizado del marker
    const customIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });

    // Click en el mapa
    this.map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;

      // Mover o crear marker
      if (this.marker) {
        this.marker.setLatLng([lat, lng]);
      } else {
        this.marker = L.marker([lat, lng], { icon: customIcon }).addTo(this.map);
      }

      // Guardar coords y actualizar label
      this.selectedCoords = { lat, lon: lng };
      this.location = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

      // Popup con botón de analizar
      this.marker.bindPopup(`
        <div style="text-align:center; padding: 4px;">
          <p style="margin:0 0 8px; font-weight:600;">📍 ${lat.toFixed(4)}, ${lng.toFixed(4)}</p>
          <button
            id="analyze-btn"
            style="background:#10b981; color:white; border:none; padding:6px 16px; border-radius:8px; cursor:pointer; font-size:14px;"
          >
            Analizar esta ubicación
          </button>
        </div>
      `).openPopup();

      // Evento del botón dentro del popup
      setTimeout(() => {
        document.getElementById('analyze-btn')?.addEventListener('click', () => {
          this.analyzeByCoords(lat, lng);
        });
      }, 100);
    });
  }

  private analyzeByCoords(lat: number, lon: number): void {
    // Emitimos las coords como string especial que el servicio puede detectar
    this.analyze.emit(`COORDS:${lat},${lon}`);
    this.map.closePopup();
  }

  onCitySelect(cityName: string): void {
    if (cityName) {
      this.location = cityName;
      this.analyze.emit(cityName);
    }
  }

  handleSubmit(): void {
    if (this.location.trim()) {
      this.analyze.emit(this.location.trim());
    }
  }

  handleUseCurrentLocation(): void {
    this.useCurrentLocation.emit();
  }
}