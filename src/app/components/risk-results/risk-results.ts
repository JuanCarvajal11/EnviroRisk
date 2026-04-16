import { Component, Input, OnChanges } from '@angular/core';
import { NgStyle } from '@angular/common';
import {
  LucideAngularModule,
  Wind, CloudRain, Activity,
  AlertTriangle, CheckCircle, AlertCircle,
  LucideIconData
} from 'lucide-angular';

type RiskLevel = 'low' | 'medium' | 'high';

interface RiskConfig {
  text: string;
  icon: LucideIconData;
  bgGradient: string;
  textColor: string;
  bgLight: string;
  borderColor: string;
}

interface MockData {
  airQuality: { value: number; label: string; index: string };
  climate: { temp: string; humidity: string; label: string };
  health: { cases: number; trend: string; label: string };
}

const RISK_CONFIG: Record<RiskLevel, RiskConfig> = {
  low: {
    text: 'Bajo',
    icon: CheckCircle,
    bgGradient: 'from-emerald-500 to-green-600',
    textColor: 'text-emerald-700',
    bgLight: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
  medium: {
    text: 'Medio',
    icon: AlertCircle,
    bgGradient: 'from-amber-500 to-orange-600',
    textColor: 'text-amber-700',
    bgLight: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  high: {
    text: 'Alto',
    icon: AlertTriangle,
    bgGradient: 'from-red-500 to-rose-600',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50',
    borderColor: 'border-red-200',
  },
};

const MOCK_DATA: Record<RiskLevel, MockData> = {
  low: {
    airQuality: { value: 42, label: 'Buena', index: 'ICA: 42' },
    climate: { temp: '22°C', humidity: '65%', label: 'Favorable' },
    health: { cases: 12, trend: 'Estable', label: 'Bajo riesgo' },
  },
  medium: {
    airQuality: { value: 88, label: 'Moderada', index: 'ICA: 88' },
    climate: { temp: '28°C', humidity: '82%', label: 'Precaución' },
    health: { cases: 45, trend: 'Aumentando', label: 'Vigilancia' },
  },
  high: {
    airQuality: { value: 165, label: 'Pobre', index: 'ICA: 165' },
    climate: { temp: '32°C', humidity: '90%', label: 'Riesgo' },
    health: { cases: 98, trend: 'Alto', label: 'Alerta' },
  },
};

const INDICATOR_LEFT: Record<RiskLevel, string> = {
  low: '16.67%',
  medium: '50%',
  high: '83.33%',
};

@Component({
  selector: 'app-risk-results',
  standalone: true,
  imports: [LucideAngularModule, NgStyle],
  templateUrl: './risk-results.html',
})
export class RiskResultsComponent implements OnChanges {
  @Input() riskLevel: RiskLevel = 'low';
  @Input() location = '';

  readonly Wind = Wind;
  readonly CloudRain = CloudRain;
  readonly Activity = Activity;

  config!: RiskConfig;
  data!: MockData;
  indicatorLeft!: string;

  ngOnChanges(): void {
    this.config = RISK_CONFIG[this.riskLevel];
    this.data = MOCK_DATA[this.riskLevel];
    this.indicatorLeft = INDICATOR_LEFT[this.riskLevel];
  }
}