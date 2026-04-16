import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, MapPin, Search, Navigation } from 'lucide-angular';

@Component({
  selector: 'app-location-section',
  standalone: true,
  imports: [LucideAngularModule, FormsModule],
  templateUrl: './location-section.html',
})
export class LocationSectionComponent {
  @Input() location = '';
  @Output() locationChange = new EventEmitter<string>();
  @Output() analyze = new EventEmitter<void>();

  readonly MapPin = MapPin;
  readonly Search = Search;
  readonly Navigation = Navigation;

  handleSubmit(): void {
    if (this.location.trim()) {
      this.analyze.emit();
    }
  }

  handleUseCurrentLocation(): void {
    this.locationChange.emit('Manizales, Caldas');
    setTimeout(() => this.analyze.emit(), 300);
  }
}