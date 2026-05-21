import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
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
export class App implements OnInit {
  protected readonly title = signal('envirorisk');
  readonly riskService = inject(RiskCalculatorService);
  readonly showScrollTop = signal(false);
  readonly isDarkMode = signal(false);

  ngOnInit(): void {
    this.checkDarkModePref();
  }

  checkDarkModePref(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedPref = localStorage.getItem('theme');
      if (storedPref === 'dark' || (!storedPref && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.isDarkMode.set(true);
        document.documentElement.classList.add('dark');
      }
    }
  }

  toggleDarkMode(): void {
    this.isDarkMode.update(v => !v);
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollTop.set(window.scrollY > 400);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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