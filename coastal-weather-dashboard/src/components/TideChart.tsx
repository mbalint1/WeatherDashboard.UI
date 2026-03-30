import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTides } from '../hooks/useWeatherData';
import { LastUpdated } from './LastUpdated';
import type { TidePrediction } from '../types/weather';

function formatHour(timeStr: string) {
  const date = new Date(timeStr);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
}

function interpolateLevel(predictions: TidePrediction[], now: Date): number | null {
  const nowMs = now.getTime();
  for (let i = 0; i < predictions.length - 1; i++) {
    const t1 = new Date(predictions[i].time).getTime();
    const t2 = new Date(predictions[i + 1].time).getTime();
    if (nowMs >= t1 && nowMs <= t2) {
      const ratio = (nowMs - t1) / (t2 - t1);
      return predictions[i].waterLevelFeet + ratio * (predictions[i + 1].waterLevelFeet - predictions[i].waterLevelFeet);
    }
  }
  return null;
}

interface ChartPoint {
  time: string;
  level: number;
  isNow?: boolean;
}

interface TooltipPayloadEntry {
  value: number;
  payload: ChartPoint;
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const isNow = payload[0].payload.isNow;
  return (
    <div className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm">
      <p className="text-slate-300">{isNow ? 'Now' : label}</p>
      <p className="text-teal-300 font-semibold">{payload[0].value.toFixed(2)} ft</p>
    </div>
  );
}

interface DotProps {
  cx?: number;
  cy?: number;
  payload?: ChartPoint;
}

function CustomDot({ cx, cy, payload }: DotProps) {
  if (!payload?.isNow || cx == null || cy == null) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={10} fill="#f59e0b" fillOpacity={0.2} />
      <circle cx={cx} cy={cy} r={5} fill="#f59e0b" stroke="#fff" strokeWidth={1.5} />
    </g>
  );
}

export function TideChart() {
  const { data, isPending, isError } = useTides();

  const now = new Date();

  const tidesChronological = [...(data?.predictions ?? [])].sort(
    (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()
  );

  const chartData: ChartPoint[] = [];
  if (data?.predictions) {
    const nowMs = now.getTime();
    let nowInserted = false;

    for (let i = 0; i < data.predictions.length; i++) {
      const p = data.predictions[i];
      const pMs = new Date(p.time).getTime();

      // Insert the "Now" point before the first prediction that is in the future
      if (!nowInserted && pMs > nowMs) {
        const level = interpolateLevel(data.predictions, now);
        if (level !== null) {
          chartData.push({ time: 'Now', level, isNow: true });
        }
        nowInserted = true;
      }

      chartData.push({ time: formatHour(p.time), level: p.waterLevelFeet });
    }

    // If now is after all predictions, append at the end
    if (!nowInserted) {
      const level = interpolateLevel(data.predictions, now);
      if (level !== null) {
        chartData.push({ time: 'Now', level, isNow: true });
      }
    }
  }

  return (
    <section className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-white font-semibold text-lg">Tides — Pine Point / Scarborough</h2>
          {data && (
            <p className="text-slate-400 text-xs mt-0.5">{data.stationName}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          <LastUpdated timestamp={data?.requestTime} />
          {!isPending && !isError && data && (
            <div className="flex gap-4 text-xs">
              {tidesChronological.map((p, i) => (
                <span key={i} className={p.type === 'H' ? 'text-teal-300' : 'text-slate-400'}>
                  {p.type === 'H' ? 'High' : 'Low'} tide {formatHour(p.time)} &mdash; {p.waterLevelFeet.toFixed(1)} ft
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {isPending ? (
        <div className="animate-pulse h-40 bg-slate-700 rounded-xl" />
      ) : isError ? (
        <div className="h-40 flex items-center justify-center text-red-400 text-sm">
          Tide data unavailable
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="tideGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}ft`}
              width={38}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="level"
              stroke="#14b8a6"
              strokeWidth={2.5}
              fill="url(#tideGradient)"
              dot={<CustomDot />}
              activeDot={{ r: 4, fill: '#14b8a6' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
