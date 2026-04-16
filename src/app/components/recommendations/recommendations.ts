import { Component, Input, OnChanges } from '@angular/core';
import { NgFor } from '@angular/common';
import { LucideAngularModule, Shield, Heart, Home, Activity, LucideIconData } from 'lucide-angular';

type RiskLevel = 'low' | 'medium' | 'high';

interface Recommendation {
  icon: LucideIconData;
  title: string;
  description: string;
}

const RECOMMENDATIONS: Record<RiskLevel, Recommendation[]> = {
  low: [
    {
      icon: Heart,
      title: 'Mantén tus actividades normales',
      description: 'Las condiciones ambientales son favorables. Continúa con tus actividades al aire libre sin restricciones.',
    },
    {
      icon: Activity,
      title: 'Ejercicio al aire libre',
      description: 'Es un buen momento para realizar actividades físicas al exterior. La calidad del aire es óptima.',
    },
    {
      icon: Shield,
      title: 'Prevención general',
      description: 'Mantén hábitos saludables y monitorea regularmente las condiciones ambientales de tu zona.',
    },
  ],
  medium: [
    {
      icon: Shield,
      title: 'Precaución moderada',
      description: 'Reduce el tiempo prolongado al aire libre, especialmente durante las horas pico de contaminación.',
    },
    {
      icon: Heart,
      title: 'Grupos sensibles',
      description: 'Niños, adultos mayores y personas con condiciones respiratorias deben limitar actividades exteriores intensas.',
    },
    {
      icon: Home,
      title: 'Ventilación controlada',
      description: 'Ventila tu hogar durante las horas de menor contaminación, preferiblemente en la mañana temprano.',
    },
  ],
  high: [
    {
      icon: Shield,
      title: 'Evita exposición prolongada',
      description: 'Limita significativamente las actividades al aire libre. Permanece en interiores el mayor tiempo posible.',
    },
    {
      icon: Heart,
      title: 'Protección prioritaria',
      description: 'Usa mascarilla al salir, especialmente si perteneces a grupos vulnerables. Consulta a tu médico ante síntomas.',
    },
    {
      icon: Home,
      title: 'Ambiente interior seguro',
      description: 'Mantén ventanas cerradas, usa purificadores de aire si es posible, y evita actividades que generen contaminación interior.',
    },
  ],
};

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [LucideAngularModule, NgFor],
  templateUrl: './recommendations.html',
})
export class RecommendationsComponent implements OnChanges {
  @Input() riskLevel: RiskLevel = 'low';

  currentRecommendations: Recommendation[] = [];

  ngOnChanges(): void {
    this.currentRecommendations = RECOMMENDATIONS[this.riskLevel];
  }
}