import { Component, signal } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { InfoSectionComponent } from './components/info-section/info-section';
import { RecommendationsComponent } from './components/recommendations/recommendations';
import { LocationSectionComponent } from './components/location-section/location-section';
import { RiskResultsComponent } from './components/risk-results/risk-results';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    HeroSectionComponent,
    InfoSectionComponent,
    LocationSectionComponent,
    RecommendationsComponent,
    RiskResultsComponent,
    FooterComponent
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('envirorisk');
}
