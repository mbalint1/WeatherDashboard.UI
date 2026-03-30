import { useState } from 'react';
import { CurrentConditions } from './components/CurrentConditions';
import { TideChart } from './components/TideChart';
import { ForecastCards } from './components/ForecastCards';
import { RadarMap } from './components/RadarMap';
import { GardenPage } from './pages/GardenPage';

type Tab = 'weather' | 'garden';

function TabBar({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  const base = 'flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors';
  const on = 'bg-slate-700 text-white';
  const off = 'text-slate-400 hover:text-slate-200';

  return (
    <div className="flex gap-2 bg-slate-900/60 border border-slate-700 rounded-full p-1">
      <button className={`${base} ${active === 'weather' ? on : off}`} onClick={() => onChange('weather')}>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
        Weather
      </button>
      <button className={`${base} ${active === 'garden' ? on : off}`} onClick={() => onChange('garden')}>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.707.707M18.364 18.364l.707.707M3 12h1m16 0h1M4.927 19.073l.707-.707M18.364 5.636l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
        Balint Farm
      </button>
    </div>
  );
}

function WeatherDashboard() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 flex flex-col gap-4">
      <header className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Pine Point · Scarborough, ME
          </h1>
          <p className="text-slate-400 text-sm">{dateStr}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-light text-teal-300 tabular-nums">{timeStr}</p>
        </div>
      </header>
      <CurrentConditions />
      <TideChart />
      <ForecastCards />
      <RadarMap />
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>('weather');

  // TODO: re-enable auth gate when API auth is restored
  // const isAuthenticated = useIsAuthenticated();
  // if (!isAuthenticated) return <LoginScreen />;

  return (
    <div className="relative">
      {/* Floating tab bar */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <TabBar active={tab} onChange={setTab} />
      </div>

      {tab === 'weather' ? <WeatherDashboard /> : <GardenPage />}
    </div>
  );
}
