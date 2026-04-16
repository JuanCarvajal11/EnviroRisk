import { Component, EventEmitter, Output } from '@angular/core';
import { LucideAngularModule, Leaf } from 'lucide-angular';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './hero-section.html',
})
export class HeroSectionComponent {
  @Output() analyze = new EventEmitter<void>();

  readonly Leaf = Leaf;

  onAnalyze(): void {
    this.analyze.emit();
  }
}