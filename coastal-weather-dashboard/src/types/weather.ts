export interface CurrentWeather {
  timestamp: string;
  temperatureFahrenheit: number;
  temperatureCelsius: number;
  relativeHumidity: number;
  windSpeedMph: number;
  windDirection: string;
  shortForecast: string;
  icon: string;
  barometricPressure: number;
  dewpointFahrenheit: number;
}

export interface ForecastPeriod {
  name: string;
  startTime: string;
  endTime: string;
  isDaytime: boolean;
  temperatureFahrenheit: number;
  windSpeed: string;
  windDirection: string;
  shortForecast: string;
  detailedForecast: string;
  icon: string;
}

export interface Forecast {
  location: string;
  generatedAt: string;
  periods: ForecastPeriod[];
}

export interface TidePrediction {
  time: string;
  waterLevelFeet: number;
  type: 'H' | 'L';
}

export interface Tides {
  stationId: string;
  stationName: string;
  requestTime: string;
  predictions: TidePrediction[];
}

export interface MarineConditions {
  stationId: string;
  timestamp: string;
  waterTemperatureFahrenheit: number;
  waterTemperatureCelsius: number;
  waterLevelFeet: number;
  windSpeedKnots: number;
  windSpeedMph: number;
  windDirection: string;
}