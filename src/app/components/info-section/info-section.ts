import { Component } from '@angular/core';
import { LucideAngularModule, Info, Database, TrendingUp, Activity, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-angular';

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
  readonly CheckCircle = CheckCircle;
  readonly AlertCircle = AlertCircle;
  readonly AlertTriangle = AlertTriangle;
}