import { Component, inject, signal } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { InfoSectionComponent } from './components/info-section/info-section';
import { RecommendationsComponent } from './components/recommendations/recommendations';
import { LocationSectionComponent } from './components/location-section/location-section';
import { RiskResultsComponent } from './components/risk-results/risk-results';
import { FooterComponent } from './components/footer/footer';
import { RiskCalculatorService } from './services/risk-calculator.service';

@Component({
  selector: 'app-root',
  imports: [
    HeroSectionComponent,
    InfoSectionComponent,
    LocationSectionComponent,
    RecommendationsComponent,
    RiskResultsComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('envirorisk');
  readonly riskService = inject(RiskCalculatorService);

  scrollToLocation(): void {
    document.getElementById('location-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  onAnalyze(input: string): void {
    if (input.startsWith('COORDS:')) {
      const [lat, lon] = input.replace('COORDS:', '').split(',').map(Number);
      this.riskService.analyzeByCoordinates(lat, lon);
    } else {
      this.riskService.analyzeByCity(input);
    }

    setTimeout(() =>
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
    , 300);
  }

  onUseCurrentLocation(): void {
    this.riskService.analyzeByCurrentPosition();
    setTimeout(() =>
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
    , 1500);
  }
}