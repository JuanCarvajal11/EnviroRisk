export type RiskLevel = 'low' | 'medium' | 'high';
export type AppState = 'idle' | 'loading' | 'success' | 'error' | 'noData';

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface AirQualityData {
  pm25: number;
  pm10: number;
  co: number;
  no2: number;
  ica: number;
  label: string;
  index: string;
}

export interface ClimateData {
  rawTemp: number;
  rawHumidity: number;
  precipitation: number;
  temp: string;
  humidity: string;
  label: string;
}

export interface HealthData {
  cases: number;
  deaths: number;
  recovered: number;
  trend: string;
  label: string;
}

export interface RiskResult {
  level: RiskLevel;
  score: number;
  airQuality: AirQualityData;
  climate: ClimateData;
  health: HealthData;
}