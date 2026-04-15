import { Component, signal } from '@angular/core';
import { HeroSection } from './components/hero-section/hero-section';
import { InfoSection } from './components/info-section/info-section';
import { Recommendations } from './components/recommendations/recommendations';
import { LocationSection } from './components/location-section/location-section';
import { RiskResults } from './components/risk-results/risk-results';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    HeroSection,
    InfoSection,
    LocationSection,
    Recommendations,
    RiskResults,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('envirorisk');
}
