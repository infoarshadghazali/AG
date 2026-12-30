import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Moon, Plane, Radar, RefreshCw, Sparkles, Sun, Satellite, X} from 'lucide-react';
import {
  ProjectedSkyBody,
  getUpcomingEclipses,
  projectSkyDome,
} from '../../data/astronomyData';
import {PakistanCity} from '../../utils/prayerQibla';

/* ======================== SKY DOME ======================== */
export const SkyDomeGadget: React.FC<{city: PakistanCity; now: Date}> = ({city, now}) => {
  const [selected, setSelected] = useState<ProjectedSkyBody | null>(null);
  const bodies = useMemo(() => projectSkyDome(city.lat, city.lon, now), [city.lat, city.lon, now]);

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Sparkles className="h-4 w-4 text-sky-300" />
          لائیو اسکائی کیم و ستارہ گنبد ({city.nameUr})
        </span>
        <span className="text-[10px] text-white/65">کسی ستارے پر کلک کریں</span>
      </div>

      <div className="relative mx-auto w-full max-w-[260px]">
        <svg viewBox="0 0 200 200" className="h-auto w-full rounded-full border border-sky-300/35 bg-[#071A26] shadow-inner">
          <defs>
            <radialGradient id="skyDomeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#123952" />
              <stop offset="70%" stopColor="#082030" />
              <stop offset="100%" stopColor="#04121B" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="95" fill="url(#skyDomeGrad)" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="#38BDF8" strokeOpacity="0.16" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="34" fill="none" stroke="#38BDF8" strokeOpacity="0.16" strokeDasharray="3 3" />
          <line x1="100" y1="8" x2="100" y2="192" stroke="#38BDF8" strokeOpacity="0.12" />
          <line x1="8" y1="100" x2="192" y2="100" stroke="#38BDF8" strokeOpacity="0.12" />
          <text x="100" y="14" textAnchor="middle" fill="#BAE6FD" fontSize="8">ش</text>
          <text x="100" y="193" textAnchor="middle" fill="#BAE6FD" fontSize="8">ج</text>
          <text x="12" y="103" textAnchor="middle" fill="#BAE6FD" fontSize="8">ق</text>
          <text x="188" y="103" textAnchor="middle" fill="#BAE6FD" fontSize="8">غ</text>

          {bodies.map((p) => {
            const isSel = selected?.body.id === p.body.id;
            const r = p.body.type === 'planet' ? 5.2 : p.body.type === 'nebula' ? 4.6 : Math.max(2.6, 4.6 - Math.max(-1, p.body.magnitude) * 0.6);
            return (
              <g
                key={p.body.id}
                onClick={() => setSelected(p)}
                className="cursor-pointer"
                role="button"
                aria-label={p.body.nameUr}
              >
                <circle cx={p.x} cy={p.y} r={isSel ? r + 4.5 : r + 2.5} fill={p.body.color} fillOpacity={isSel ? 0.35 : 0.14} />
                <circle cx={p.x} cy={p.y} r={r} fill={p.body.color} stroke={isSel ? '#FFFFFF' : 'none'} strokeWidth="1.2" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clickable quick buttons below for easy mobile tap */}
      <div className="flex flex-wrap gap-1.5">
        {bodies.slice(0, 10).map((p) => (
          <button
            key={p.body.id}
            type="button"
            onClick={() => setSelected(p)}
            className={`rounded-lg border px-2 py-1 text-[10px] transition ${
              selected?.body.id === p.body.id
                ? 'border-sky-300 bg-sky-400/25 text-white'
                : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
            }`}
          >
            {p.body.nameUr.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {selected && (
        <div className="relative rounded-xl border border-sky-300/40 bg-[#0A2533] p-3 text-xs text-white">
          <button
            type="button"
            aria-label="بند کریں"
            onClick={() => setSelected(null)}
            className="absolute left-2 top-2 rounded-md p-1 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="font-bold text-sky-200">{selected.body.nameUr}</div>
          <div className="mt-0.5 text-[10px] text-white/70">
            <span dir="ltr">{selected.body.nameEn}</span> · برج: {selected.body.constellationUr}
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-white/90">{selected.body.detailUr}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-sky-100/85">
            <span>فاصلہ: {selected.body.distanceUr}</span>
            <span>چمک (Mag): <span dir="ltr" className="font-mono">{selected.body.magnitude}</span></span>
            <span>بلندی: <span dir="ltr" className="font-mono">{selected.altitudeDeg}°</span></span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ======================== ISS LIVE TRACKER ======================== */
interface IssPos {
  lat: number;
  lon: number;
  altKm: number;
  velKmh: number;
  visibility: string;
  updatedAt: string;
}

const ISS_KEY = 'ag_iss_cache_v1';

export const IssTrackerGadget: React.FC = () => {
  const [pos, setPos] = useState<IssPos | null>(() => {
    try {
      const r = window.localStorage.getItem(ISS_KEY);
      return r ? (JSON.parse(r) as IssPos) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const fetchIss = useCallback(async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544', {
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok) throw new Error('HTTP');
      const d = await res.json();
      const next: IssPos = {
        lat: Number(d.latitude.toFixed(2)),
        lon: Number(d.longitude.toFixed(2)),
        altKm: Math.round(d.altitude),
        velKmh: Math.round(d.velocity),
        visibility: d.visibility === 'daylight' ? 'دن کی روشنی میں' : 'زمین کے سائے میں',
        updatedAt: new Date().toLocaleTimeString('en-PK', {hour: '2-digit', minute: '2-digit', second: '2-digit'}),
      };
      setPos(next);
      window.localStorage.setItem(ISS_KEY, JSON.stringify(next));
    } catch {
      setMsg('انٹرنیٹ یا لائیو سگنل دستیاب نہیں — آخری محفوظ مقام دکھایا گیا ہے۔');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchIss();
  }, [fetchIss]);

  const mapX = pos ? ((pos.lon + 180) / 360) * 360 : 180;
  const mapY = pos ? ((90 - pos.lat) / 180) * 160 : 80;

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Satellite className="h-4 w-4 text-amber-300" />
          انٹرنیشنل اسپیس اسٹیشن (ISS) لائیو
        </span>
        <button
          type="button"
          onClick={() => void fetchIss()}
          disabled={loading}
          className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] text-white hover:bg-white/20"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          اپڈیٹ
        </button>
      </div>

      <svg viewBox="0 0 360 160" className="h-auto w-full rounded-xl border border-white/20 bg-[#0A2531]">
        {/* Equator & grid */}
        <line x1="0" y1="80" x2="360" y2="80" stroke="#38BDF8" strokeOpacity="0.22" strokeDasharray="3 3" />
        <line x1="180" y1="0" x2="180" y2="160" stroke="#38BDF8" strokeOpacity="0.16" strokeDasharray="3 3" />
        {/* Simplified landmass silhouettes */}
        <ellipse cx="75" cy="55" rx="45" ry="26" fill="#1B5548" fillOpacity="0.55" />
        <ellipse cx="105" cy="112" rx="22" ry="30" fill="#1B5548" fillOpacity="0.55" />
        <ellipse cx="205" cy="60" rx="68" ry="30" fill="#1B5548" fillOpacity="0.55" />
        <ellipse cx="195" cy="106" rx="28" ry="28" fill="#1B5548" fillOpacity="0.55" />
        <ellipse cx="295" cy="118" rx="24" ry="15" fill="#1B5548" fillOpacity="0.55" />
        {/* Pakistan pin */}
        <circle cx={((69 + 180) / 360) * 360} cy={((90 - 30) / 180) * 160} r="3" fill="#34D399" />
        <text x={((69 + 180) / 360) * 360 + 5} y={((90 - 30) / 180) * 160 + 2} fill="#A7F3D0" fontSize="8">PK</text>
        {pos && (
          <g>
            <circle cx={mapX} cy={mapY} r="10" fill="#FDE047" fillOpacity="0.22" />
            <circle cx={mapX} cy={mapY} r="4.5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      {msg && <div className="text-[10px] text-amber-200">{msg}</div>}
      {pos ? (
        <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
          <div className="rounded-lg bg-black/20 p-2">
            <div className="font-mono font-bold text-white tabular-nums" dir="ltr">{pos.lat}, {pos.lon}</div>
            <div className="text-[10px] text-white/65">مقام</div>
          </div>
          <div className="rounded-lg bg-black/20 p-2">
            <div className="font-mono font-bold text-amber-200 tabular-nums" dir="ltr">{pos.altKm} km</div>
            <div className="text-[10px] text-white/65">بلندی</div>
          </div>
          <div className="rounded-lg bg-black/20 p-2">
            <div className="font-mono font-bold text-emerald-200 tabular-nums" dir="ltr">{pos.velKmh.toLocaleString()} km/h</div>
            <div className="text-[10px] text-white/65">رفتار</div>
          </div>
        </div>
      ) : (
        <div className="text-[11px] text-white/70">لائیو مقام لوڈ ہو رہا ہے…</div>
      )}
    </div>
  );
};

/* ======================== FLIGHT RADAR MINI ======================== */
interface FlightItem {
  callsign: string;
  country: string;
  lat: number;
  lon: number;
  altM: number;
  velMs: number;
}

const RADAR_KEY = 'ag_flight_radar_v1';

export const FlightRadarGadget: React.FC<{city: PakistanCity}> = ({city}) => {
  const [flights, setFlights] = useState<FlightItem[]>(() => {
    try {
      const r = window.localStorage.getItem(RADAR_KEY);
      return r ? (JSON.parse(r) as FlightItem[]) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const fetchFlights = useCallback(async () => {
    setLoading(true);
    setNote(null);
    const pad = 2.5;
    const url = `https://opensky-network.org/api/states/all?lamin=${(city.lat - pad).toFixed(2)}&lomin=${(city.lon - pad).toFixed(2)}&lamax=${(city.lat + pad).toFixed(2)}&lomax=${(city.lon + pad).toFixed(2)}`;
    try {
      const res = await fetch(url, {signal: AbortSignal.timeout(7000)});
      if (!res.ok) throw new Error('HTTP');
      const data = await res.json();
      const rows: FlightItem[] = Array.isArray(data?.states)
        ? data.states
            .filter((s: unknown[]) => typeof s[5] === 'number' && typeof s[6] === 'number')
            .slice(0, 12)
            .map((s: unknown[]) => ({
              callsign: String(s[1] || 'FLIGHT').trim(),
              country: String(s[2] || '—'),
              lon: Number(s[5]),
              lat: Number(s[6]),
              altM: Math.round(Number(s[7] || s[13] || 0)),
              velMs: Math.round(Number(s[9] || 0)),
            }))
        : [];
      setFlights(rows);
      window.localStorage.setItem(RADAR_KEY, JSON.stringify(rows));
      if (rows.length === 0) setNote('اس وقت اس فضائی دائرے میں کوئی پرواز رپورٹ نہیں ہوئی۔');
    } catch {
      setNote('فلائٹ ریڈار سرور مصروف یا انٹرنیٹ بند ہے — نیٹ آن ہونے پر دوبارہ کوشش کریں۔');
    }
    setLoading(false);
  }, [city.lat, city.lon]);

  useEffect(() => {
    void fetchFlights();
  }, [fetchFlights]);

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Radar className="h-4 w-4 text-emerald-300" />
          فلائٹ ریڈار منی ({city.nameUr})
        </span>
        <button
          type="button"
          onClick={() => void fetchFlights()}
          disabled={loading}
          className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] text-white hover:bg-white/20"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          اسکین
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[200px]">
        <svg viewBox="0 0 180 180" className="h-auto w-full rounded-full border border-emerald-300/35 bg-[#061F18]">
          <circle cx="90" cy="90" r="82" fill="none" stroke="#34D399" strokeOpacity="0.22" />
          <circle cx="90" cy="90" r="54" fill="none" stroke="#34D399" strokeOpacity="0.22" strokeDasharray="3 3" />
          <circle cx="90" cy="90" r="27" fill="none" stroke="#34D399" strokeOpacity="0.22" />
          <line x1="90" y1="8" x2="90" y2="172" stroke="#34D399" strokeOpacity="0.16" />
          <line x1="8" y1="90" x2="172" y2="90" stroke="#34D399" strokeOpacity="0.16" />
          <circle cx="90" cy="90" r="3" fill="#34D399" />
          {flights.map((f, i) => {
            const dx = ((f.lon - city.lon) / 2.5) * 76;
            const dy = ((city.lat - f.lat) / 2.5) * 76;
            return (
              <g key={`${f.callsign}-${i}`}>
                <circle cx={90 + dx} cy={90 + dy} r="3.5" fill="#FDE047" />
                <text x={94 + dx} y={92 + dy} fill="#FEF9C3" fontSize="6.5" fontFamily="monospace">
                  {f.callsign}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {note && <div className="text-[11px] text-amber-200">{note}</div>}

      {flights.length > 0 && (
        <div className="max-h-28 space-y-1 overflow-y-auto">
          {flights.slice(0, 6).map((f, idx) => (
            <div key={`${f.callsign}-${idx}`} className="flex items-center justify-between rounded-lg bg-black/20 px-2.5 py-1.5 text-[11px]">
              <span className="flex items-center gap-1.5 font-mono text-white" dir="ltr">
                <Plane className="h-3 w-3 text-emerald-300" />
                {f.callsign}
              </span>
              <span className="text-white/70">{f.country}</span>
              <span className="font-mono text-[10px] text-emerald-200 tabular-nums" dir="ltr">
                {f.altM}m · {Math.round(f.velMs * 3.6)}km/h
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ======================== ECLIPSES CALENDAR ======================== */
export const EclipsesGadget: React.FC<{now: Date}> = ({now}) => {
  const {upcoming, recent} = useMemo(() => getUpcomingEclipses(now), [now]);
  const list = upcoming.length > 0 ? upcoming : recent;

  return (
    <div className="space-y-2.5 text-right">
      <div className="flex items-center justify-between text-xs font-bold text-white">
        <span className="flex items-center gap-1.5">
          <Moon className="h-4 w-4 text-amber-200" />
          آنے والے چاند اور سورج گرہن
        </span>
        <span className="text-[10px] text-emerald-200">پاکستان کے وقت کے مطابق</span>
      </div>

      <div className="max-h-56 space-y-2 overflow-y-auto pr-0.5">
        {list.map((ev) => (
          <div
            key={ev.id}
            className="rounded-xl border border-white/15 bg-black/20 p-2.5 text-[11px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-white">
                {ev.kind === 'solar' ? (
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-sky-200" />
                )}
                {ev.typeUr}
              </span>
              <span className="font-mono text-[10px] text-amber-200 tabular-nums">{ev.displayDateUr}</span>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-white/80">
              <span className={ev.visibleInPakistan ? 'font-semibold text-emerald-300' : 'text-white/60'}>
                {ev.pakistanVisibilityUr}
              </span>
              <span>عروج: <span dir="ltr" className="font-mono">{ev.peakTimePkt}</span></span>
              <span>دورانیہ: {ev.durationTextUr}</span>
            </div>
            <p className="mt-1 text-[10px] leading-relaxed text-white/75">{ev.detailUr}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
