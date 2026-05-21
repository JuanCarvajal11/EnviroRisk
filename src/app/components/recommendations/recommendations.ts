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
      icon: Activity,
      title: 'Actividades aeróbicas óptimas',
      description: 'Los bajos niveles de material particulado y gases permiten realizar ejercicio cardiovascular exigente al aire libre sin comprometer la capacidad pulmonar.',
    },
    {
      icon: Home,
      title: 'Ventilación estratégica',
      description: 'Aprovecha la buena calidad del aire exterior para abrir ventanas y renovar el oxígeno en espacios cerrados, diluyendo posibles patógenos interiores.',
    },
    {
      icon: Shield,
      title: 'Prevención diaria estándar',
      description: 'El riesgo de afecciones respiratorias o transmisión viral es mínimo. Mantén tu esquema de hidratación y rutinas de higiene habituales.',
    },
  ],
  medium: [
    {
      icon: Heart,
      title: 'Restricción para grupos sensibles',
      description: 'Personas con asma, EPOC, niños y adultos mayores deben reducir esfuerzos físicos prolongados al aire libre. Prioriza rutinas en interiores.',
    },
    {
      icon: Shield,
      title: 'Uso de mascarilla profiláctica',
      description: 'Considera el uso de mascarilla N95 si transitas cerca de avenidas principales o si detectas irritación ocular y garganta seca.',
    },
    {
      icon: Home,
      title: 'Control de ambiente interior',
      description: 'Evita ventilar tu hogar durante horas pico de tráfico. Utiliza extractores al cocinar para no sumar macropartículas al ambiente cerrado.',
    },
  ],
  high: [
    {
      icon: Activity,
      title: 'Suspensión de actividad exterior',
      description: 'La toxicidad del aire o el nivel epidemiológico representan un riesgo crítico. Suspende ejercicios y esfuerzos físicos fuera de casa inmediatamente.',
    },
    {
      icon: Shield,
      title: 'Aislamiento y barreras físicas',
      description: 'Uso imperativo de respiradores N95/FFP2 en exteriores (las mascarillas de tela no filtran PM2.5). Sella rendijas si hay presencia de smog severo.',
    },
    {
      icon: Heart,
      title: 'Monitoreo médico estricto',
      description: 'Ante dolor torácico, tos persistente o dificultad aguda para respirar, acude a emergencias médicas. Los niveles actuales pueden desencadenar crisis agudas.',
    },
  ],
};

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './recommendations.html',
})
export class RecommendationsComponent implements OnChanges {
  @Input() riskLevel: RiskLevel = 'low';

  currentRecommendations: Recommendation[] = [];

  ngOnChanges(): void {
    this.currentRecommendations = RECOMMENDATIONS[this.riskLevel];
  }
}