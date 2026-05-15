import { RiskLevel, AirQualityData, ClimateData, HealthData } from '../models/risk.models';

export function normalizeAirScore(air: AirQualityData): number {
  const pm25Score = Math.min((air.pm25 / 75) * 100, 100);
  const pm10Score = Math.min((air.pm10 / 150) * 100, 100);
  return (pm25Score * 0.6) + (pm10Score * 0.4);
}

export function normalizeClimateScore(climate: ClimateData): number {
  const tempScore = climate.rawTemp > 38 ? 100
    : climate.rawTemp > 32 ? 70
    : climate.rawTemp > 27 ? 40 : 15;

  const humidityScore = climate.rawHumidity > 90 ? 80
    : climate.rawHumidity > 80 ? 50
    : climate.rawHumidity > 70 ? 30 : 10;

  const precipScore = climate.precipitation > 20 ? 70
    : climate.precipitation > 10 ? 40 : 10;

  return (tempScore * 0.4) + (humidityScore * 0.35) + (precipScore * 0.25);
}

export function normalizeHealthScore(health: HealthData): number {
  return health.cases > 1000 ? 90
    : health.cases > 500 ? 65
    : health.cases > 100 ? 40 : 15;
}

export function calculateRiskLevel(score: number): RiskLevel {
  if (score >= 60) return 'high';
  if (score >= 35) return 'medium';
  return 'low';
}

export function calculateICA(pm25: number, pm10: number): number {
  return Math.round((pm25 * 0.6 + pm10 * 0.4) * 2.5);
}

export function getAirLabel(ica: number): string {
  if (ica < 50) return 'Buena';
  if (ica < 100) return 'Moderada';
  if (ica < 150) return 'Dañina para grupos sensibles';
  return 'Pobre';
}

export function getClimateLabel(temp: number, humidity: number): string {
  if (temp > 35 || humidity > 90) return 'Riesgo';
  if (temp > 28 || humidity > 80) return 'Precaución';
  return 'Favorable';
}

export function getHealthLabel(cases: number): string {
  if (cases > 1000) return 'Alerta';
  if (cases > 500) return 'Vigilancia';
  return 'Bajo riesgo';
}

export function getHealthTrend(cases: number): string {
  if (cases > 1000) return 'Alto';
  if (cases > 500) return 'Aumentando';
  return 'Estable';
}