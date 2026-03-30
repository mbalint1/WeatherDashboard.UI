import type { AxiosInstance } from 'axios';
import type { CurrentWeather, Forecast, Tides, MarineConditions } from '../types/weather';

export async function fetchCurrentWeather(client: AxiosInstance): Promise<CurrentWeather> {
  const { data } = await client.get<CurrentWeather>('/api/weather/current');
  return data;
}

export async function fetchForecast(client: AxiosInstance): Promise<Forecast> {
  const { data } = await client.get<Forecast>('/api/weather/forecast');
  return data;
}

export async function fetchTides(client: AxiosInstance): Promise<Tides> {
  const { data } = await client.get<Tides>('/api/tides/today');
  return data;
}

export async function fetchMarine(client: AxiosInstance): Promise<MarineConditions> {
  const { data } = await client.get<MarineConditions>('/api/marine/current');
  return data;
}