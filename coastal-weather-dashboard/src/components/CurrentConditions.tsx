import { useCurrentWeather, useMarine } from '../hooks/useWeatherData';
import { LastUpdated } from './LastUpdated';
import { WindDirectionArrow } from './WindDirection';

export function CurrentConditions() {
  const weather = useCurrentWeather();
  const marine = useMarine();

  return (
    <section className="grid grid-cols-4 gap-4">
      {/* Air Temperature */}
      <div className="bg-slate-800/70 rounded-2xl p-5 flex flex-col justify-between border border-slate-700">
        <div className="flex justify-between items-start">
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wide">Air Temp</span>
          <LastUpdated timestamp={weather.data?.timestamp} />
        </div>
        {weather.isPending ? (
          <div className="animate-pulse h-16 bg-slate-700 rounded mt-2" />
        ) : weather.isError ? (
          <span className="text-red-400 text-sm mt-2">Unavailable</span>
        ) : (
          <>
            <div className="text-6xl font-bold text-white mt-2">
              {Math.round(weather.data!.temperatureFahrenheit)}°
            </div>
            <div className="text-slate-300 text-sm mt-1">{weather.data!.shortForecast}</div>
          </>
        )}
      </div>

      {/* Sea Temperature */}
      <div className="bg-slate-800/70 rounded-2xl p-5 flex flex-col justify-between border border-slate-700">
        <div className="flex justify-between items-start">
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wide">Sea Temp</span>
          <LastUpdated timestamp={marine.data?.timestamp} />
        </div>
        {marine.isPending ? (
          <div className="animate-pulse h-16 bg-slate-700 rounded mt-2" />
        ) : marine.isError ? (
          <span className="text-red-400 text-sm mt-2">Unavailable</span>
        ) : (
          <>
            <div className="text-5xl font-bold text-teal-300 mt-2">
              {Math.round(marine.data!.waterTemperatureFahrenheit)}°
            </div>
            <div className="text-slate-400 text-xs mt-1">
              Level: {marine.data!.waterLevelFeet?.toFixed(2) ?? '—'} ft
            </div>
          </>
        )}
      </div>

      {/* Humidity */}
      <div className="bg-slate-800/70 rounded-2xl p-5 flex flex-col justify-between border border-slate-700">
        <div className="flex justify-between items-start">
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wide">Humidity</span>
          <LastUpdated timestamp={weather.data?.timestamp} />
        </div>
        {weather.isPending ? (
          <div className="animate-pulse h-16 bg-slate-700 rounded mt-2" />
        ) : weather.isError ? (
          <span className="text-red-400 text-sm mt-2">Unavailable</span>
        ) : (
          <>
            <div className="text-5xl font-bold text-sky-300 mt-2">
              {weather.data!.relativeHumidity}%
            </div>
            <div className="text-slate-400 text-sm mt-1">Relative Humidity</div>
            <div className="text-slate-400 text-xs mt-1">
              Pressure: {weather.data!.barometricPressure?.toFixed(2) ?? '—'} inHg
            </div>
          </>
        )}
      </div>

      {/* Wind */}
      <div className="bg-slate-800/70 rounded-2xl p-5 flex flex-col justify-between border border-slate-700">
        <div className="flex justify-between items-start">
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wide">Wind</span>
          <LastUpdated timestamp={weather.data?.timestamp} />
        </div>
        {weather.isPending ? (
          <div className="animate-pulse h-16 bg-slate-700 rounded mt-2" />
        ) : weather.isError ? (
          <span className="text-red-400 text-sm mt-2">Unavailable</span>
        ) : (
          <>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-5xl font-bold text-amber-300">
                {Math.round(weather.data!.windSpeedMph)}
              </span>
              <div className="flex flex-col">
                <span className="text-slate-300 text-sm">mph</span>
                <WindDirectionArrow direction={weather.data!.windDirection} size={22} />
              </div>
            </div>
            <div className="text-slate-400 text-sm mt-1">
              From {weather.data!.windDirection}
            </div>
            {marine.data && (
              <div className="text-slate-400 text-xs mt-1">
                Marine: {Math.round(marine.data.windSpeedKnots)} kts
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
