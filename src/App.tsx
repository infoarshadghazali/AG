import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AlarmClock, VolumeX} from 'lucide-react';
import {AutoMobileHub} from './components/AutoMobileHub';
import {DeenHub} from './components/DeenHub';
import {EncyclopediaPage} from './components/EncyclopediaPage';
import {FoodRecipesHub} from './components/FoodRecipesHub';
import {CustomAlarm, URDU_FONT_OPTIONS} from './components/gadgets/UtilityToolsGadgets';
import {AppMode, Header} from './components/Header';
import {PrayerAlarmKey} from './components/HomeDashboardWidgets';
import {LiveMatchBottomBar} from './components/LiveMatchBottomBar';
import {MTAHub} from './components/MTAHub';
import {OfflineIndicator} from './components/OfflineIndicator';
import {Page1Welcome} from './components/Page1Welcome';
import {Page2PatientInfo} from './components/Page2PatientInfo';
import {Page3DiseaseSearch} from './components/Page3DiseaseSearch';
import {Page6Results} from './components/Page6Results';
import {PersistentQuranPlayer} from './components/PersistentQuranPlayer';
import {SavedCasesDrawer} from './components/SavedCasesDrawer';
import {Step3Symptoms} from './components/Step3Symptoms';
import {StepProgressBar} from './components/StepProgressBar';
import {TravelHub} from './components/TravelHub';
import {PageNavBar} from './components/PageNavBar';
import {UloomHub} from './components/UloomHub';
import {WeatherForecastPage} from './components/WeatherForecastPage';
import {QuranAudioProvider} from './contexts/QuranAudioContext';
import {ALL_DISEASES, getDiseaseById} from './data/diseases';
import {Disease, PatientInfo, SavedCase, SubDisease} from './data/types';
import {calculateHikmatScoring} from './utils/hikmatScoring';
import {calculateAllNewSystems} from './utils/multiSystemScoring';
import {
  calculatePrayerSchedule,
  findNearestPakistanCity,
  PAKISTAN_CITIES,
} from './utils/prayerQibla';
import {calculateHomeoScoring} from './utils/scoring';
import {startOfflineAutoSyncLoop} from './utils/offlineSyncEngine';

const STORAGE_KEY = 'arshad_ghazali_homeo_cases_v1';
const STORAGE_FONT_ID_KEY = 'ag_urdu_font_id_v1';
const STORAGE_FONT_SIZE_KEY = 'ag_urdu_font_size_v1';
const STORAGE_FONT_BOLD_KEY = 'ag_urdu_font_bold_v1';
const STORAGE_CUSTOM_ALARMS_KEY = 'ag_custom_alarms_v1';
const STORAGE_PRAYER_ALARMS_KEY = 'ag_prayer_alarms_v1';
const STORAGE_CITY_KEY = 'ag_selected_city_v1';
const STORAGE_AREA_KEY = 'ag_selected_area_v1';

const DEFAULT_PRAYER_ALARMS: Record<PrayerAlarmKey, boolean> = {
  fajr: false,
  dhuhr: false,
  asr: false,
  maghrib: false,
  isha: false,
};

interface NavEntry {
  mode: AppMode;
  diagStep: number;
}

const INITIAL_PATIENT: PatientInfo = {
  name: '',
  age: '',
  gender: '',
  weight: '',
  duration: '',
  durations: [],
  thermal: '',
  thermals: [],
  thirst: '',
  thirsts: [],
  sensitivity: '',
  sensitivities: [],
  severity: '',
  severities: [],
  mentalTraits: [],
  existingConditions: '',
  currentMedicines: '',
  allergies: [],
  regularMedicines: [],
  existingDiseaseList: [],
  familyHistory: [],
  currentVitals: [],
  redFlags: [],
  notes: '',
};

function readSavedCases(): SavedCase[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [navHistory, setNavHistory] = useState<NavEntry[]>([{mode: 'home', diagStep: 1}]);
  const [navIndex, setNavIndex] = useState(0);
  const currentNav = navHistory[navIndex] || {mode: 'home', diagStep: 1};
  const mode = currentNav.mode;
  const diagStep = currentNav.diagStep;

  const subBackRef = useRef<(() => boolean) | null>(null);
  const [hasSubBack, setHasSubBack] = useState(false);

  const registerSubBack = useCallback((fn: (() => boolean) | null, active: boolean) => {
    subBackRef.current = fn;
    setHasSubBack(active);
  }, []);

  const navigateTo = (nextMode: AppMode, nextStep = diagStep) => {
    if (nextMode !== mode) {
      subBackRef.current = null;
      setHasSubBack(false);
    }
    setNavHistory((prev) => {
      const cur = prev[navIndex];
      if (cur && cur.mode === nextMode && cur.diagStep === nextStep) return prev;
      const sliced = prev.slice(0, navIndex + 1);
      const next = [...sliced, {mode: nextMode, diagStep: nextStep}];
      setNavIndex(next.length - 1);
      return next;
    });
  };

  const canGoBack = navIndex > 0 || hasSubBack;
  const canGoForward = navIndex < navHistory.length - 1;

  const handleGoBack = () => {
    if (subBackRef.current && subBackRef.current()) return;
    if (mode === 'diagnose' && diagStep > 1) {
      navigateTo('diagnose', diagStep - 1);
      return;
    }
    if (navIndex > 0) setNavIndex((i) => Math.max(0, i - 1));
  };

  const handleGoForward = () => {
    if (canGoForward) setNavIndex((i) => Math.min(navHistory.length - 1, i + 1));
  };

  const [eyeComfortOn, setEyeComfortOn] = useState(false);

  // Shared Pakistan City / Area / GPS / Battery state for Home, Deen & Gadgets hubs
  const [cityId, setCityId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_CITY_KEY) || 'karachi';
    } catch {
      return 'karachi';
    }
  });
  const [areaName, setAreaName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_AREA_KEY) || '';
    } catch {
      return '';
    }
  });
  const [coordsOverride, setCoordsOverride] = useState<{lat: number; lon: number} | null>(null);
  const [battery, setBattery] = useState<{
    level: number | null;
    charging: boolean | null;
    dischargingMin?: number | null;
  }>({level: null, charging: null});

  const activeCity = useMemo(
    () => PAKISTAN_CITIES.find((c) => c.id === cityId) || PAKISTAN_CITIES[0],
    [cityId],
  );
  const activeLat = coordsOverride?.lat ?? activeCity.lat;
  const activeLon = coordsOverride?.lon ?? activeCity.lon;

  const cityIdRef = useRef(cityId);
  cityIdRef.current = cityId;

  useEffect(() => {
    return startOfflineAutoSyncLoop(() => cityIdRef.current);
  }, []);

  const handleCityChange = useCallback((id: string) => {
    setCityId(id);
    setCoordsOverride(null);
    const c = PAKISTAN_CITIES.find((x) => x.id === id);
    const firstArea = c?.areas[0] || '';
    setAreaName(firstArea);
    try {
      localStorage.setItem(STORAGE_CITY_KEY, id);
      localStorage.setItem(STORAGE_AREA_KEY, firstArea);
    } catch {
      // ignore
    }
  }, []);

  const handleAreaChange = useCallback((area: string) => {
    setAreaName(area);
    try {
      localStorage.setItem(STORAGE_AREA_KEY, area);
    } catch {
      // ignore
    }
  }, []);

  const handleDetectLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const {latitude, longitude} = pos.coords;
        const nearest = findNearestPakistanCity(latitude, longitude);
        setCoordsOverride({lat: latitude, lon: longitude});
        setCityId(nearest.id);
        setAreaName(nearest.areas[0] || '');
        try {
          localStorage.setItem(STORAGE_CITY_KEY, nearest.id);
          localStorage.setItem(STORAGE_AREA_KEY, nearest.areas[0] || '');
        } catch {
          // ignore
        }
      },
      () => {},
      {timeout: 5000, maximumAge: 300000},
    );
  }, []);

  useEffect(() => {
    type NavBattery = {
      level: number;
      charging: boolean;
      dischargingTime?: number;
      addEventListener?: (e: string, cb: () => void) => void;
      removeEventListener?: (e: string, cb: () => void) => void;
    };
    const nav = navigator as Navigator & {getBattery?: () => Promise<NavBattery>};
    let alive = true;
    let batRef: NavBattery | null = null;
    const sync = () => {
      if (batRef && alive) {
        const dm =
          typeof batRef.dischargingTime === 'number' && Number.isFinite(batRef.dischargingTime)
            ? Math.round(batRef.dischargingTime / 60)
            : null;
        setBattery({
          level: Math.round(batRef.level * 100),
          charging: batRef.charging,
          dischargingMin: dm,
        });
      }
    };
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((b) => {
          if (!alive) return;
          batRef = b;
          sync();
          b.addEventListener?.('levelchange', sync);
          b.addEventListener?.('chargingchange', sync);
        })
        .catch(() => {});
    }
    return () => {
      alive = false;
      batRef?.removeEventListener?.('levelchange', sync);
      batRef?.removeEventListener?.('chargingchange', sync);
    };
  }, []);

  const sunTimes = useMemo(() => {
    const sched = calculatePrayerSchedule({...activeCity, lat: activeLat, lon: activeLon}, new Date());
    return {
      sunrise: sched.times.find((t) => t.key === 'sunrise')?.timeText || '06:30 AM',
      sunset: sched.times.find((t) => t.key === 'maghrib')?.timeText || '05:45 PM',
    };
  }, [activeCity, activeLat, activeLon]);

  // Global Urdu font family & size settings
  const [fontId, setFontId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_FONT_ID_KEY) || 'vazirmatn';
    } catch {
      return 'vazirmatn';
    }
  });
  const [fontSizePx, setFontSizePx] = useState<number>(() => {
    try {
      const n = Number.parseFloat(localStorage.getItem(STORAGE_FONT_SIZE_KEY) || '15.5');
      return Number.isFinite(n) ? Math.min(22, Math.max(13, n)) : 15.5;
    } catch {
      return 15.5;
    }
  });

  useEffect(() => {
    const opt = URDU_FONT_OPTIONS.find((f) => f.id === fontId) || URDU_FONT_OPTIONS[0];
    document.documentElement.style.setProperty('--active-urdu-font', opt.cssFamily);
    try {
      localStorage.setItem(STORAGE_FONT_ID_KEY, fontId);
    } catch {
      // ignore
    }
  }, [fontId]);

  const [isFontBold, setIsFontBold] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_FONT_BOLD_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--app-font-size', `${fontSizePx}px`);
    try {
      localStorage.setItem(STORAGE_FONT_SIZE_KEY, String(fontSizePx));
    } catch {
      // ignore
    }
  }, [fontSizePx]);

  useEffect(() => {
    document.documentElement.style.setProperty('--app-font-weight', isFontBold ? '700' : '400');
    document.documentElement.classList.toggle('urdu-bold-active', isFontBold);
    try {
      localStorage.setItem(STORAGE_FONT_BOLD_KEY, isFontBold ? '1' : '0');
    } catch {
      // ignore
    }
  }, [isFontBold]);

  // Global Custom & Prayer Alarms
  const [prayerAlarms, setPrayerAlarms] = useState<Record<PrayerAlarmKey, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PRAYER_ALARMS_KEY);
      if (raw) return {...DEFAULT_PRAYER_ALARMS, ...JSON.parse(raw)};
    } catch {
      // ignore
    }
    return DEFAULT_PRAYER_ALARMS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRAYER_ALARMS_KEY, JSON.stringify(prayerAlarms));
    } catch {
      // ignore
    }
  }, [prayerAlarms]);

  const togglePrayerAlarm = useCallback((key: PrayerAlarmKey) => {
    setPrayerAlarms((prev) => ({...prev, [key]: !prev[key]}));
  }, []);

  const toggleAllPrayerAlarms = useCallback((enableAll: boolean) => {
    setPrayerAlarms({
      fajr: enableAll,
      dhuhr: enableAll,
      asr: enableAll,
      maghrib: enableAll,
      isha: enableAll,
    });
  }, []);

  const [customAlarms, setCustomAlarms] = useState<CustomAlarm[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_ALARMS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [ringingCustomAlarm, setRingingCustomAlarm] = useState<{label: string; time: string} | null>(null);
  const customFiredRef = useRef<string>('');
  const customChimeTimerRef = useRef<number | null>(null);
  const customAudioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_ALARMS_KEY, JSON.stringify(customAlarms));
    } catch {
      // ignore
    }
  }, [customAlarms]);

  const playCustomChime = useCallback(() => {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AC) return;
      if (!customAudioCtxRef.current || customAudioCtxRef.current.state === 'closed') {
        customAudioCtxRef.current = new AC();
      }
      const ctx = customAudioCtxRef.current;
      [587, 784, 987].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.22);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.22);
        osc.stop(ctx.currentTime + i * 0.22 + 0.45);
      });
    } catch {
      // optional audio
    }
  }, []);

  const stopCustomAlarm = useCallback(() => {
    if (customChimeTimerRef.current !== null) {
      window.clearInterval(customChimeTimerRef.current);
      customChimeTimerRef.current = null;
    }
    setRingingCustomAlarm(null);
  }, []);

  const triggerCustomAlarm = useCallback(
    (label: string, time: string) => {
      stopCustomAlarm();
      setRingingCustomAlarm({label, time});
      playCustomChime();
      customChimeTimerRef.current = window.setInterval(playCustomChime, 2600);
      try {
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification(label, {
            body: `الارم کا وقت: ${time} — ارشد غزالی انسائیکلوپیڈیا`,
            icon: '/favicon.ico',
          });
        }
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate([500, 250, 500, 250, 500]);
        }
      } catch {
        // ignore
      }
    },
    [playCustomChime, stopCustomAlarm],
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const cur = `${hh}:${mm}`;
      const dayKey = now.toISOString().slice(0, 10);
      const hit = customAlarms.find((a) => a.enabled && a.timeHHMM === cur);
      if (hit) {
        const fireKey = `${dayKey}:${hit.id}:${cur}`;
        if (customFiredRef.current !== fireKey) {
          customFiredRef.current = fireKey;
          triggerCustomAlarm(hit.label, hit.timeHHMM);
          return;
        }
      }
      const nowMins = now.getHours() * 60 + now.getMinutes();
      const sched = calculatePrayerSchedule({...activeCity, lat: activeLat, lon: activeLon}, now);
      const prayerHit = sched.times.find(
        (t) =>
          t.key !== 'sunrise' &&
          prayerAlarms[t.key as PrayerAlarmKey] &&
          t.minutesFromMidnight === nowMins,
      );
      if (prayerHit) {
        const pKey = `${dayKey}:prayer:${prayerHit.key}:${nowMins}`;
        if (customFiredRef.current !== pKey) {
          customFiredRef.current = pKey;
          triggerCustomAlarm(`نمازِ ${prayerHit.labelUr} کا وقت ہو گیا`, prayerHit.timeText);
        }
      }
    }, 15000);
    return () => {
      window.clearInterval(id);
      if (customChimeTimerRef.current !== null) {
        window.clearInterval(customChimeTimerRef.current);
      }
    };
  }, [customAlarms, prayerAlarms, activeCity, activeLat, activeLon, triggerCustomAlarm]);

  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT);
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('');
  const [selectedSubDiseaseIds, setSelectedSubDiseaseIds] = useState<string[]>([]);
  const [coOccurringDiseaseIds, setCoOccurringDiseaseIds] = useState<string[]>([]);
  const [selectedQuestionOptions, setSelectedQuestionOptions] = useState<
    Record<string, string[]>
  >({});
  const [selectedSymptomIds, setSelectedSymptomIds] = useState<string[]>([]);

  const [casesOpen, setCasesOpen] = useState(false);
  const [savedCases, setSavedCases] = useState<SavedCase[]>(() => readSavedCases());
  const [caseSavedBanner, setCaseSavedBanner] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCases));
    } catch {
      // ignore quota errors
    }
  }, [savedCases]);

  useLayoutEffect(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
  }, [mode, diagStep]);

  const primaryDisease: Disease | undefined = useMemo(() => {
    if (selectedDiseaseId) return getDiseaseById(selectedDiseaseId);
    if (coOccurringDiseaseIds.length > 0) return getDiseaseById(coOccurringDiseaseIds[0]);
    return undefined;
  }, [selectedDiseaseId, coOccurringDiseaseIds]);

  const selectedSubDiseases: SubDisease[] = useMemo(() => {
    if (selectedSubDiseaseIds.length === 0) return [];
    const list: SubDisease[] = [];
    ALL_DISEASES.forEach((d) => {
      d.subDiseases.forEach((s) => {
        if (selectedSubDiseaseIds.includes(s.id)) list.push(s);
      });
    });
    return list;
  }, [selectedSubDiseaseIds]);

  const selectedSubDisease: SubDisease | undefined = useMemo(() => {
    if (!primaryDisease) return undefined;
    return primaryDisease.subDiseases.find((s) => selectedSubDiseaseIds.includes(s.id));
  }, [primaryDisease, selectedSubDiseaseIds]);

  // 1. Homeopathy Scoring (silent 250 background books)
  const homeoResult = useMemo(
    () =>
      calculateHomeoScoring({
        patient,
        primaryDisease,
        selectedSubDisease,
        selectedSubDiseaseIds,
        coOccurringDiseaseIds,
        selectedQuestionOptions,
        selectedSymptomIds,
      }),
    [
      patient,
      primaryDisease,
      selectedSubDisease,
      selectedSubDiseaseIds,
      coOccurringDiseaseIds,
      selectedQuestionOptions,
      selectedSymptomIds,
    ],
  );

  // 2. Hikmat / Tibb-e-Unani Scoring (silent 250 background books)
  const hikmatResult = useMemo(
    () =>
      calculateHikmatScoring({
        patient,
        primaryDisease,
        selectedSubDiseaseIds,
        coOccurringDiseaseIds,
        selectedQuestionOptions,
        selectedSymptomIds,
      }),
    [
      patient,
      primaryDisease,
      selectedSubDiseaseIds,
      coOccurringDiseaseIds,
      selectedQuestionOptions,
      selectedSymptomIds,
    ],
  );

  // 3 & 4. Allopathy + Naturopathy Scoring (250 background books each)
  const newSystemResults = useMemo(() => {
    const coOccurringDiseases = coOccurringDiseaseIds
      .map((id) => getDiseaseById(id))
      .filter((d): d is Disease => Boolean(d));
    return calculateAllNewSystems({
      patient,
      primaryDisease,
      selectedSubDiseases,
      coOccurringDiseases,
      selectedQuestionOptions,
      selectedSymptomIds,
    });
  }, [
    patient,
    primaryDisease,
    selectedSubDiseases,
    coOccurringDiseaseIds,
    selectedQuestionOptions,
    selectedSymptomIds,
  ]);

  const allopathyResult =
    newSystemResults.find((r) => r.meta.id === 'allopathy') || newSystemResults[0];
  const naturopathyResult =
    newSystemResults.find((r) => r.meta.id === 'naturopathy') || newSystemResults[1] || newSystemResults[0];

  const resolveNextPrimary = (
    removedDiseaseId: string,
    nextSubIds: string[],
    nextCoIds: string[],
  ) => {
    const filteredCo = nextCoIds.filter((id) => id !== removedDiseaseId);
    const withSub = ALL_DISEASES.find(
      (d) => d.id !== removedDiseaseId && d.subDiseases.some((s) => nextSubIds.includes(s.id)),
    );
    if (withSub) {
      return {nextPrimaryId: withSub.id, nextCoIds: filteredCo.filter((id) => id !== withSub.id)};
    }
    if (filteredCo.length > 0) {
      return {nextPrimaryId: filteredCo[0], nextCoIds: filteredCo.slice(1)};
    }
    return {nextPrimaryId: '', nextCoIds: []};
  };

  const handleToggleMainDisease = (disease: Disease) => {
    const isPrimary = selectedDiseaseId === disease.id;
    const isCo = coOccurringDiseaseIds.includes(disease.id);
    if (!isPrimary && !isCo) {
      if (!selectedDiseaseId) setSelectedDiseaseId(disease.id);
      else setCoOccurringDiseaseIds((prev) => (prev.includes(disease.id) ? prev : [...prev, disease.id]));
    } else {
      const subSet = new Set(disease.subDiseases.map((s) => s.id));
      const nextSubIds = selectedSubDiseaseIds.filter((id) => !subSet.has(id));
      setSelectedSubDiseaseIds(nextSubIds);
      if (isPrimary) {
        const res = resolveNextPrimary(disease.id, nextSubIds, coOccurringDiseaseIds);
        setSelectedDiseaseId(res.nextPrimaryId);
        setCoOccurringDiseaseIds(res.nextCoIds);
      } else {
        setCoOccurringDiseaseIds((prev) => prev.filter((id) => id !== disease.id));
      }
    }
    setCaseSavedBanner(false);
  };

  const handleToggleSubDisease = (disease: Disease, sub: SubDisease) => {
    const exists = selectedSubDiseaseIds.includes(sub.id);
    if (exists) {
      const nextSubIds = selectedSubDiseaseIds.filter((id) => id !== sub.id);
      setSelectedSubDiseaseIds(nextSubIds);
      const stillHas = disease.subDiseases.some((s) => nextSubIds.includes(s.id));
      if (!stillHas) {
        if (selectedDiseaseId === disease.id) {
          const res = resolveNextPrimary(disease.id, nextSubIds, coOccurringDiseaseIds);
          setSelectedDiseaseId(res.nextPrimaryId);
          setCoOccurringDiseaseIds(res.nextCoIds);
        } else {
          setCoOccurringDiseaseIds((prev) => prev.filter((id) => id !== disease.id));
        }
      }
    } else {
      setSelectedSubDiseaseIds((prev) => [...prev, sub.id]);
      if (!selectedDiseaseId) {
        setSelectedDiseaseId(disease.id);
        setCoOccurringDiseaseIds((prev) => prev.filter((id) => id !== disease.id));
      } else if (disease.id !== selectedDiseaseId) {
        setCoOccurringDiseaseIds((prev) => (prev.includes(disease.id) ? prev : [...prev, disease.id]));
      }
    }
    setCaseSavedBanner(false);
  };

  const handleToggleCoOccurring = (diseaseId: string) => {
    const disease = getDiseaseById(diseaseId);
    if (disease) {
      handleToggleMainDisease(disease);
      return;
    }
    setCoOccurringDiseaseIds((prev) =>
      prev.includes(diseaseId) ? prev.filter((id) => id !== diseaseId) : [...prev, diseaseId],
    );
    setCaseSavedBanner(false);
  };

  const handleToggleQuestionOption = (questionId: string, optionId: string, multi: boolean) => {
    setSelectedQuestionOptions((prev) => {
      const cur = prev[questionId] ?? [];
      if (!multi) {
        return {...prev, [questionId]: cur.includes(optionId) ? [] : [optionId]};
      }
      return {
        ...prev,
        [questionId]: cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId],
      };
    });
    setCaseSavedBanner(false);
  };

  const handleToggleSymptom = (symptomId: string) => {
    setSelectedSymptomIds((prev) =>
      prev.includes(symptomId) ? prev.filter((id) => id !== symptomId) : [...prev, symptomId],
    );
    setCaseSavedBanner(false);
  };

  const handleSaveCase = () => {
    if (!primaryDisease) return;
    const newCase: SavedCase = {
      id: `case_${Date.now()}`,
      createdAt: new Date().toISOString(),
      patient: {...patient},
      primaryDiseaseName: primaryDisease.name,
      primarySubDiseaseName: selectedSubDisease?.name,
      selectedSymptomCount: homeoResult.totalSignalsCount,
      resultMode: homeoResult.mode,
      topRemedyNames: homeoResult.topRemedies.map((t) => t.remedy.urduName),
      topScore: homeoResult.pureMatch,
      stateSnapshot: {
        selectedDiseaseId: primaryDisease.id,
        selectedSubDiseaseId: selectedSubDiseaseIds[0] ?? '',
        selectedSubDiseaseIds,
        coOccurringDiseaseIds,
        selectedQuestionOptions,
        selectedSymptomIds,
      },
    };
    setSavedCases((prev) => [newCase, ...prev]);
    setCaseSavedBanner(true);
  };

  const handleLoadCase = (saved: SavedCase) => {
    setPatient({...INITIAL_PATIENT, ...saved.patient});
    setSelectedDiseaseId(saved.stateSnapshot.selectedDiseaseId);
    const loadedSubs =
      saved.stateSnapshot.selectedSubDiseaseIds && saved.stateSnapshot.selectedSubDiseaseIds.length > 0
        ? saved.stateSnapshot.selectedSubDiseaseIds
        : saved.stateSnapshot.selectedSubDiseaseId
          ? [saved.stateSnapshot.selectedSubDiseaseId]
          : [];
    setSelectedSubDiseaseIds(loadedSubs);
    setCoOccurringDiseaseIds(saved.stateSnapshot.coOccurringDiseaseIds);
    setSelectedQuestionOptions(saved.stateSnapshot.selectedQuestionOptions);
    setSelectedSymptomIds(saved.stateSnapshot.selectedSymptomIds);
    setCasesOpen(false);
    setCaseSavedBanner(true);
    navigateTo('diagnose', 4);
  };

  const handleDeleteCase = (id: string) => {
    setSavedCases((prev) => prev.filter((c) => c.id !== id));
  };

  const handleNewCase = () => {
    setPatient(INITIAL_PATIENT);
    setSelectedDiseaseId('');
    setSelectedSubDiseaseIds([]);
    setCoOccurringDiseaseIds([]);
    setSelectedQuestionOptions({});
    setSelectedSymptomIds([]);
    setCaseSavedBanner(false);
    navigateTo('diagnose', 1);
  };

  const canAccessStep = (s: number) => {
    if (s <= 2) return true;
    return Boolean(primaryDisease);
  };

  const handleStartDiagnoseForDisease = (diseaseId: string) => {
    setSelectedDiseaseId(diseaseId);
    setSelectedSubDiseaseIds([]);
    setCoOccurringDiseaseIds([]);
    setSelectedQuestionOptions({});
    setSelectedSymptomIds([]);
    navigateTo('diagnose', 3);
  };

  return (
    <QuranAudioProvider>
      <div dir="rtl" className="min-h-dvh bg-[#F3F6F4] text-[#172824]">
        <OfflineIndicator />

        {/* Warm Eye Comfort Filter Overlay */}
        {eyeComfortOn && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[90] pointer-events-none bg-[#FF9E2C]/14 mix-blend-multiply"
          />
        )}

        {/* Minimal Global Header (Brand Title + Back/Forward Arrows ONLY) */}
        <Header
          mode={mode}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          onGoBack={handleGoBack}
          onGoForward={handleGoForward}
          onGoHome={() => navigateTo('home', diagStep)}
        />

        {/* 4-Step Progress Bar inside Diagnosis Flow */}
        {mode === 'diagnose' && (
          <StepProgressBar
            currentStep={diagStep}
            onGoToStep={(s) => navigateTo('diagnose', s)}
            canAccessStep={canAccessStep}
            savedCount={savedCases.length}
            onOpenSaved={() => setCasesOpen(true)}
          />
        )}

      {/* Custom Alarm On-Screen Overlay */}
      {ringingCustomAlarm && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label="ذاتی الارم"
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#134E3F] to-[#0B2E26] border-2 border-[#FDE047] text-white p-6 text-center shadow-2xl space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F59E0B]/25 border border-[#FDE047] flex items-center justify-center animate-pulse">
              <AlarmClock className="w-8 h-8 text-[#FDE047]" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#FDE68A]">ذاتی یاددہانی الارم</div>
              <h3 className="text-2xl font-black mt-1">{ringingCustomAlarm.label}</h3>
              <p dir="ltr" className="text-lg font-extrabold text-[#A7F3D0] tabular-nums mt-0.5">
                {ringingCustomAlarm.time}
              </p>
            </div>
            <button
              type="button"
              onClick={stopCustomAlarm}
              className="w-full min-h-[48px] rounded-2xl bg-[#EF4444] hover:bg-[#DC2626] text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <VolumeX className="w-4 h-4" />
              <span>الارم بند کریں</span>
            </button>
          </div>
        </div>
      )}

      <main className="pb-24">
        {mode === 'home' && (
          <Page1Welcome
            cityId={cityId}
            areaName={areaName}
            coordsOverride={coordsOverride}
            onCityChange={handleCityChange}
            onAreaChange={handleAreaChange}
            sunriseText={sunTimes.sunrise}
            sunsetText={sunTimes.sunset}
            battery={battery}
            eyeComfortOn={eyeComfortOn}
            onToggleEyeComfort={() => setEyeComfortOn((v) => !v)}
            fontId={fontId}
            fontSizePx={fontSizePx}
            isFontBold={isFontBold}
            onChangeFont={setFontId}
            onChangeSize={setFontSizePx}
            onToggleBold={() => setIsFontBold((v) => !v)}
            customAlarms={customAlarms}
            onChangeCustomAlarms={setCustomAlarms}
            onTestCustomAlarm={(lbl) => triggerCustomAlarm(lbl, new Date().toTimeString().slice(0, 5))}
            onDetectLocation={handleDetectLocation}
            prayerAlarms={prayerAlarms}
            onTogglePrayerAlarm={togglePrayerAlarm}
            onTestPrayerAlarm={() =>
              triggerCustomAlarm('نماز الارم ٹیسٹ', new Date().toTimeString().slice(0, 5))
            }
            onOpenWeather={() => navigateTo('weather', diagStep)}
            onOpenDeen={() => navigateTo('deen', diagStep)}
            onOpenFood={() => navigateTo('food', diagStep)}
            onStartDiagnose={() => navigateTo('diagnose', 1)}
            onOpenEncyclopedia={() => navigateTo('encyclopedia', diagStep)}
            onOpenTravel={() => navigateTo('travel', diagStep)}
            onOpenUloom={() => navigateTo('uloom', diagStep)}
            onOpenTech={() => navigateTo('tech', diagStep)}
            onOpenMta={() => navigateTo('mta', diagStep)}
            savedCasesCount={savedCases.length}
            onOpenSavedCases={() => setCasesOpen(true)}
          />
        )}

        <PageNavBar
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          onGoBack={handleGoBack}
          onGoForward={handleGoForward}
        />

        {mode === 'weather' && (
          <WeatherForecastPage
            cityId={cityId}
            areaName={areaName}
            coordsOverride={coordsOverride}
            sunriseText={sunTimes.sunrise}
            sunsetText={sunTimes.sunset}
            onCityChange={handleCityChange}
            onAreaChange={handleAreaChange}
            onDetectLocation={handleDetectLocation}
          />
        )}

        {mode === 'uloom' && <UloomHub onRegisterBack={registerSubBack} />}

        {mode === 'tech' && <AutoMobileHub onRegisterBack={registerSubBack} />}

        {mode === 'mta' && <MTAHub onRegisterBack={registerSubBack} />}

        {mode === 'encyclopedia' && (
          <EncyclopediaPage
            onStartDiagnoseForDisease={handleStartDiagnoseForDisease}
            onRegisterBack={registerSubBack}
          />
        )}

        {mode === 'deen' && (
          <DeenHub
            city={activeCity}
            activeLat={activeLat}
            activeLon={activeLon}
            prayerAlarms={prayerAlarms}
            onTogglePrayerAlarm={togglePrayerAlarm}
            onToggleAllPrayerAlarms={toggleAllPrayerAlarms}
            onTestPrayerAlarm={() =>
              triggerCustomAlarm('نماز الارم ٹیسٹ', new Date().toTimeString().slice(0, 5))
            }
            onRegisterBack={registerSubBack}
          />
        )}

        {mode === 'food' && <FoodRecipesHub onRegisterBack={registerSubBack} />}

        {mode === 'travel' && <TravelHub onRegisterBack={registerSubBack} />}

        {mode === 'diagnose' && (
          <>
            {diagStep === 1 && (
              <Page2PatientInfo
                patient={patient}
                onChange={setPatient}
                onClear={() => {
                  setPatient(INITIAL_PATIENT);
                  setCaseSavedBanner(false);
                }}
              />
            )}

            {diagStep === 2 && (
              <div className="pb-28">
                <Page3DiseaseSearch
                  selectedDiseaseId={selectedDiseaseId}
                  selectedSubDiseaseIds={selectedSubDiseaseIds}
                  coOccurringDiseaseIds={coOccurringDiseaseIds}
                  onToggleMainDisease={handleToggleMainDisease}
                  onToggleSubDisease={handleToggleSubDisease}
                  onToggleCoOccurring={handleToggleCoOccurring}
                  onClear={() => {
                    setSelectedDiseaseId('');
                    setSelectedSubDiseaseIds([]);
                    setCoOccurringDiseaseIds([]);
                    setSelectedQuestionOptions({});
                    setSelectedSymptomIds([]);
                    setCaseSavedBanner(false);
                  }}
                />
              </div>
            )}

            {diagStep === 3 && (
              <Step3Symptoms
                patient={patient}
                onChangePatient={setPatient}
                primaryDisease={primaryDisease}
                selectedSubDiseases={selectedSubDiseases}
                selectedQuestionOptions={selectedQuestionOptions}
                onToggleQuestionOption={handleToggleQuestionOption}
                selectedSymptomIds={selectedSymptomIds}
                onToggleSymptom={handleToggleSymptom}
                onClear={() => {
                  setSelectedQuestionOptions({});
                  setSelectedSymptomIds([]);
                  setPatient((prev) => ({
                    ...prev,
                    duration: '',
                    durations: [],
                    severity: '',
                    severities: [],
                    redFlags: [],
                  }));
                  setCaseSavedBanner(false);
                }}
              />
            )}

            {diagStep === 4 && (
              <Page6Results
                patient={patient}
                primaryDisease={primaryDisease}
                selectedSubDiseases={selectedSubDiseases}
                homeoResult={homeoResult}
                hikmatResult={hikmatResult}
                allopathyResult={allopathyResult}
                naturopathyResult={naturopathyResult}
                onSaveCase={handleSaveCase}
                onNewCase={handleNewCase}
                caseSavedBanner={caseSavedBanner}
              />
            )}
          </>
        )}
      </main>

      {/* Sticky 4-System Live Matched Remedy Names + % Bar */}
      {mode === 'diagnose' && diagStep < 4 && (
        <LiveMatchBottomBar
          currentStep={diagStep}
          homeoNames={homeoResult.topRemedies.slice(0, 2).map((t) => t.remedy.urduName)}
          hikmatNames={hikmatResult.topHerbs.slice(0, 2).map((t) => t.herb.urduName)}
          allopathyNames={allopathyResult.topRemedies.slice(0, 2).map((t) => t.remedy.urduName)}
          naturopathyNames={naturopathyResult.topRemedies.slice(0, 2).map((t) => t.remedy.urduName)}
          homeoPct={homeoResult.pureMatch}
          hikmatPct={hikmatResult.pureMatch}
          allopathyPct={allopathyResult.pureMatch}
          naturopathyPct={naturopathyResult.pureMatch}
          hasDisease={Boolean(primaryDisease)}
          onPrev={() => {
            if (diagStep === 1) navigateTo('home', 1);
            else navigateTo('diagnose', diagStep - 1);
          }}
          onNext={() => navigateTo('diagnose', diagStep + 1)}
          nextLabel={diagStep === 1 ? 'بیماری' : diagStep === 2 ? 'علامات' : 'نتیجہ'}
          nextDisabled={diagStep === 2 && !primaryDisease}
        />
      )}

      {/* Saved Cases Drawer */}
      <SavedCasesDrawer
        open={casesOpen}
        cases={savedCases}
        onClose={() => setCasesOpen(false)}
        onLoadCase={handleLoadCase}
        onDeleteCase={handleDeleteCase}
      />

      {/* Persistent Global Quran Recitation Player */}
      <PersistentQuranPlayer />
    </div>
    </QuranAudioProvider>
  );
}
