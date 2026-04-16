import { Component } from '@angular/core';
import { LucideAngularModule, Database, Shield, GraduationCap } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './footer.html',
})
export class FooterComponent {
  readonly Database = Database;
  readonly Shield = Shield;
  readonly GraduationCap = GraduationCap;
}