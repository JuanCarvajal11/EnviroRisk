import { Component, Input, OnChanges } from '@angular/core';
import { NgStyle } from '@angular/common';
import {
  LucideAngularModule,
  Wind, CloudRain, Activity,
  AlertTriangle, CheckCircle, AlertCircle,
  LucideIconData
} from 'lucide-angular';
import { AirQualityData, ClimateData, HealthData } from '../../models/risk.models';

type RiskLevel = 'low' | 'medium' | 'high';

interface RiskConfig {
  text: string;
  icon: LucideIconData;
  bgGradient: string;
  textColor: string;
  bgLight: string;
  borderColor: string;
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
  @Input() airQuality: AirQualityData = {
    pm25: 0, pm10: 0, co: 0, no2: 0,
    ica: 0, label: '...', index: 'ICA: 0'
  };
  @Input() climate: ClimateData = {
    rawTemp: 0, rawHumidity: 0, precipitation: 0,
    temp: '...', humidity: '...', label: '...'
  };
  @Input() health: HealthData = {
    cases: 0, deaths: 0, recovered: 0,
    trend: '...', label: '...'
  };

  readonly Wind = Wind;
  readonly CloudRain = CloudRain;
  readonly Activity = Activity;

  config: RiskConfig = RISK_CONFIG['low'];
  indicatorLeft: string = '16.67%';

  ngOnChanges(): void {
    this.config = RISK_CONFIG[this.riskLevel];
    this.indicatorLeft = INDICATOR_LEFT[this.riskLevel];
  }
}