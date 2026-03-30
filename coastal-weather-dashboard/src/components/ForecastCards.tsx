import { useForecast } from '../hooks/useWeatherData';
import { LastUpdated } from './LastUpdated';
import type { ForecastPeriod } from '../types/weather';

function PeriodCard({ period }: { period: ForecastPeriod }) {
  return (
    <div className={`rounded-xl p-4 flex flex-col gap-1 border ${
      period.isDaytime
        ? 'bg-sky-500/20 border-sky-400/40'
        : 'bg-slate-900/60 border-slate-700/50'
    }`}>
      <div className="flex justify-between items-center">
        <span className="text-slate-300 text-sm font-medium">{period.name}</span>
        {period.isDaytime ? (
          <span className="text-yellow-300 text-xs">Day</span>
        ) : (
          <span className="text-slate-400 text-xs">Night</span>
        )}
      </div>
      <div className="text-3xl font-bold text-white">
        {Math.round(period.temperatureFahrenheit)}°
      </div>
      <div className="text-slate-300 text-xs leading-snug">{period.shortForecast}</div>
      <div className="text-slate-400 text-xs mt-1">
        Wind {period.windSpeed} {period.windDirection}
      </div>
    </div>
  );
}

export function ForecastCards() {
  const { data, isPending, isError } = useForecast();

  const periods = data?.periods.slice(0, 6) ?? [];

  return (
    <section className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-semibold text-lg">3-Day Forecast</h2>
        <LastUpdated timestamp={data?.generatedAt} />
      </div>

      {isPending ? (
        <div className="grid grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse h-32 bg-slate-700 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="h-32 flex items-center justify-center text-red-400 text-sm">
          Forecast unavailable
        </div>
      ) : (
        <div className="grid grid-cols-6 gap-3">
          {periods.map((period, i) => (
            <PeriodCard key={i} period={period} />
          ))}
        </div>
      )}
    </section>
  );
}
