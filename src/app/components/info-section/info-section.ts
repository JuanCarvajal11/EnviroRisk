import { Component } from '@angular/core';
import { LucideAngularModule, Info, Database, TrendingUp, Activity } from 'lucide-angular';

@Component({
  selector: 'app-info-section',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './info-section.html',
})
export class InfoSectionComponent {
  readonly Info = Info;
  readonly Database = Database;
  readonly TrendingUp = TrendingUp;
  readonly Activity = Activity;
}