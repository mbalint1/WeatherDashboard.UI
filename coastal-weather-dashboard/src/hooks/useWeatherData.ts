import { useQuery } from '@tanstack/react-query';
import { useMsal } from '@azure/msal-react';
import { createApiClient } from '../api/apiClient';
import { fetchCurrentWeather, fetchForecast, fetchTides, fetchMarine } from '../api/weatherApi';

const TEN_MINUTES = 10 * 60 * 1000;
const SIX_HOURS = 6 * 60 * 60 * 1000;

export function useCurrentWeather() {
  const { instance } = useMsal();
  const client = createApiClient(instance);

  return useQuery({
    queryKey: ['weather', 'current'],
    queryFn: () => fetchCurrentWeather(client),
    refetchInterval: TEN_MINUTES,
    staleTime: TEN_MINUTES,
  });
}

export function useForecast() {
  const { instance } = useMsal();
  const client = createApiClient(instance);

  return useQuery({
    queryKey: ['weather', 'forecast'],
    queryFn: () => fetchForecast(client),
    refetchInterval: TEN_MINUTES,
    staleTime: TEN_MINUTES,
  });
}

export function useTides() {
  const { instance } = useMsal();
  const client = createApiClient(instance);

  return useQuery({
    queryKey: ['tides', 'today'],
    queryFn: () => fetchTides(client),
    refetchInterval: SIX_HOURS,
    staleTime: SIX_HOURS,
  });
}

export function useMarine() {
  const { instance } = useMsal();
  const client = createApiClient(instance);

  return useQuery({
    queryKey: ['marine', 'current'],
    queryFn: () => fetchMarine(client),
    refetchInterval: TEN_MINUTES,
    staleTime: TEN_MINUTES,
  });
}
