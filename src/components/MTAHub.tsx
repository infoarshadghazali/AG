import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Hls from 'hls.js';
import {
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Globe2,
  Languages,
  Play,
  Radio,
  RefreshCw,
  Search,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import mtaStudioPoster from '../assets/images/mta_broadcast_studio_1798657306020.jpg';
import {
  findCurrentAndNextProgramme,
  getMtaScheduleForChannel,
  MTA_CHANNELS,
  MTA_KEY_HIGHLIGHTS,
  type MtaChannelInfo,
  translateMtaCategoryUr,
} from '../data/mtaData';
import {LoadMoreBar} from './LoadMoreBar';

interface MTAHubProps {
  onRegisterBack?: (handler: (() => boolean) | null, active: boolean) => void;
}

interface AudioTrackOption {
  id: number;
  name: string;
  lang: string;
}

export const MTAHub: React.FC<MTAHubProps> = ({onRegisterBack}) => {
  const [activeChannelId, setActiveChannelId] = useState<number>(1);
  const [scheduleChannelId, setScheduleChannelId] = useState<number>(1);
  const [scheduleQuery, setScheduleQuery] = useState('');
  const [scheduleVisible, setScheduleVisible] = useState(50);
  const [expandedScheduleOpen, setExpandedScheduleOpen] = useState(true);
  const [focusedView, setFocusedView] = useState<'main' | 'full_schedule'>('main');

  const [audioTracks, setAudioTracks] = useState<AudioTrackOption[]>([]);
  const [activeAudioTrack, setActiveAudioTrack] = useState<number>(-1);
  const [streamStatus, setStreamStatus] = useState<'loading' | 'ready' | 'playing' | 'error'>('loading');
  const [streamErrorMsg, setStreamErrorMsg] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [nowTick, setNowTick] = useState(() => new Date());

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const activeChannel: MtaChannelInfo = useMemo(
    () => MTA_CHANNELS.find((c) => c.id === activeChannelId) || MTA_CHANNELS[0],
    [activeChannelId],
  );

  const scheduleChannel: MtaChannelInfo = useMemo(
    () => MTA_CHANNELS.find((c) => c.id === scheduleChannelId) || activeChannel,
    [scheduleChannelId, activeChannel],
  );

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setScheduleChannelId(activeChannelId);
    setScheduleVisible(50);
  }, [activeChannelId]);

  const stepBack = useCallback((): boolean => {
    if (focusedView === 'full_schedule') {
      setFocusedView('main');
      return true;
    }
    return false;
  }, [focusedView]);

  useEffect(() => {
    if (!onRegisterBack) return;
    onRegisterBack(stepBack, focusedView === 'full_schedule');
    return () => onRegisterBack(null, false);
  }, [onRegisterBack, stepBack, focusedView]);

  // Wire hls.js / native HLS stream cleanly per selected channel
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    setStreamStatus('loading');
    setStreamErrorMsg('');
    setAudioTracks([]);
    setActiveAudioTrack(-1);

    const url = activeChannel.streamUrl;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 60,
      });
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setStreamStatus('ready');
        const tracks = (hls.audioTracks || []).map((t, idx) => ({
          id: idx,
          name: t.name || t.lang || `آڈیو ${idx + 1}`,
          lang: t.lang || '',
        }));
        setAudioTracks(tracks);
        // Prefer Urdu audio track automatically if available
        const urduIdx = tracks.findIndex(
          (t) =>
            t.name.toLowerCase().includes('urdu') ||
            t.lang.toLowerCase() === 'ur' ||
            t.lang.toLowerCase() === 'urd',
        );
        if (urduIdx >= 0) {
          hls.audioTrack = urduIdx;
          setActiveAudioTrack(urduIdx);
        } else {
          setActiveAudioTrack(hls.audioTrack);
        }
      });

      hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, (_evt, data) => {
        const tracks = (data.audioTracks || []).map((t, idx) => ({
          id: idx,
          name: t.name || t.lang || `آڈیو ${idx + 1}`,
          lang: t.lang || '',
        }));
        setAudioTracks(tracks);
      });

      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (data.fatal) {
          setStreamStatus('error');
          setStreamErrorMsg('لائیو اسٹریم لوڈ کرنے میں عارضی رکاوٹ آئی ہے۔ دوبارہ کوشش کریں۔');
        }
      });

      return () => {
        hls.destroy();
        if (hlsRef.current === hls) hlsRef.current = null;
      };
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      setStreamStatus('ready');
    } else {
      setStreamStatus('error');
      setStreamErrorMsg('اس براؤزر میں HLS براہِ راست اسٹریم سپورٹ دستیاب نہیں۔');
    }
    return undefined;
  }, [activeChannel.streamUrl, reloadNonce]);

  const handleSelectAudioTrack = (trackIndex: number) => {
    setActiveAudioTrack(trackIndex);
    if (hlsRef.current) {
      hlsRef.current.audioTrack = trackIndex;
    }
  };

  const handlePlayStream = () => {
    const v = videoRef.current;
    if (!v) return;
    void v
      .play()
      .then(() => setStreamStatus('playing'))
      .catch(() => {
        // Browsers require user gesture with muted fallback if blocked
        v.muted = true;
        setIsMuted(true);
        void v.play().then(() => setStreamStatus('playing')).catch(() => {});
      });
  };

  const handleToggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const rawSchedule = useMemo(
    () => getMtaScheduleForChannel(scheduleChannelId),
    [scheduleChannelId],
  );

  const liveTiming = useMemo(
    () => findCurrentAndNextProgramme(rawSchedule, nowTick),
    [rawSchedule, nowTick],
  );

  const filteredSchedule = useMemo(() => {
    const q = scheduleQuery.trim().toLowerCase();
    return rawSchedule
      .map((item, idx) => ({item, idx}))
      .filter(({item}) => {
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.languages.toLowerCase().includes(q) ||
          item.start.includes(q)
        );
      });
  }, [rawSchedule, scheduleQuery]);

  const currentProg =
    liveTiming.currentIndex >= 0 ? rawSchedule[liveTiming.currentIndex] : undefined;
  const nextProg =
    liveTiming.nextIndex >= 0 ? rawSchedule[liveTiming.nextIndex] : undefined;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-24 space-y-4 text-right">
      {/* Top Broadcast Hero Header */}
      <section className="rounded-3xl bg-gradient-to-l from-[#0B352C] via-[#124D3F] to-[#1B5548] text-white p-4 sm:p-5 shadow-md overflow-hidden relative">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-red-600 text-white text-[10px] font-black">
                <Radio className="w-3 h-3 animate-pulse" />
                <span>LIVE MTA INTERNATIONAL</span>
              </span>
              <span className="text-[11px] font-bold text-[#FDE047]">
                مسلم ٹیلی ویژن احمدیہ انٹرنیشنل
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">
              ایم ٹی اے لائیو نشریات و 24 گھنٹے شیڈول
            </h2>
            <p className="text-xs text-[#D8F3E5] leading-relaxed">
              سیدنا حضرت خلیفۃ المسیح الخامس ایدہ اللہ تعالیٰ بنصرہ العزیز کے خطباتِ جمعہ، خطابات اور MTA کے تمام 9 عالمی چینلز براہِ راست ایپ کے اندر دیکھیں۔
            </p>
          </div>
          <span className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <Tv className="w-5 h-5 text-[#FDE047]" />
          </span>
        </div>
      </section>

      {/* Live Video Player Card */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-sm overflow-hidden">
        <div className="relative bg-[#071A15] aspect-video w-full overflow-hidden">
          {!posterFailed ? (
            <video
              ref={videoRef}
              controls
              playsInline
              poster={mtaStudioPoster}
              onPlaying={() => setStreamStatus('playing')}
              onCanPlay={() => setStreamStatus((prev) => (prev === 'playing' ? 'playing' : 'ready'))}
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <video
              ref={videoRef}
              controls
              playsInline
              onPlaying={() => setStreamStatus('playing')}
              onCanPlay={() => setStreamStatus((prev) => (prev === 'playing' ? 'playing' : 'ready'))}
              className="w-full h-full object-contain bg-black"
            />
          )}

          {/* Hidden pre-loader guard for poster */}
          <img
            src={mtaStudioPoster}
            alt="ایم ٹی اے انٹرنیشنل اسٹوڈیو"
            referrerPolicy="no-referrer"
            onError={() => setPosterFailed(true)}
            className="hidden"
          />

          {/* Overlay Play Trigger when paused / initial load */}
          {streamStatus !== 'playing' && (
            <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent text-white">
              <div className="min-w-0">
                <div className="text-xs font-black truncate">{activeChannel.nameUr}</div>
                <div className="text-[10px] text-white/80 truncate">{activeChannel.regionUr}</div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-600/90 text-[10px] font-black">
                {streamStatus === 'loading'
                  ? 'لوڈ ہو رہا ہے...'
                  : streamStatus === 'error'
                    ? 'کنکشن چیک کریں'
                    : 'لائیو تیار'}
              </span>
            </div>
          )}
        </div>

        {/* Player Controls & Multi-Language Audio Track Switcher */}
        <div className="p-3.5 sm:p-4 space-y-3 border-t border-[#E6EEEA]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePlayStream}
                className="min-h-[38px] px-4 rounded-xl bg-[#1B5548] hover:bg-[#144439] text-white text-xs font-black inline-flex items-center gap-1.5 shadow-xs"
              >
                <Play className="w-3.5 h-3.5" />
                <span>لائیو چلائیں ({activeChannel.nameEn})</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                className="min-h-[38px] px-3 rounded-xl bg-[#F3F6F4] hover:bg-[#E2EBE7] border border-[#DCE6E1] text-[#123D33] text-xs font-bold inline-flex items-center gap-1.5"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'آواز کھولیں' : 'میوٹ'}</span>
              </button>

              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="min-h-[38px] px-3 rounded-xl bg-[#F3F6F4] hover:bg-[#E2EBE7] border border-[#DCE6E1] text-[#123D33] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>تازہ کریں</span>
              </button>
            </div>

            <a
              href={activeChannel.webLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-[#1B5548] hover:underline inline-flex items-center gap-1"
            >
              <span>MTA.tv پر کھولیں</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {streamStatus === 'error' && streamErrorMsg && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-xs font-bold text-amber-900 flex items-center justify-between gap-2">
              <span>{streamErrorMsg}</span>
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-black shrink-0"
              >
                دوبارہ کوشش
              </button>
            </div>
          )}

          {/* Audio Language Switcher (e.g., Original / Urdu / English / Arabic on MTA 1) */}
          {audioTracks.length > 1 && (
            <div className="rounded-2xl bg-[#F4FAF7] border border-[#CFE4DA] p-3 space-y-2">
              <div className="text-[11px] font-black text-[#123D33] flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[#1B5548]" />
                <span>ترجمہ / آڈیو زبان منتخب کریں ({activeChannel.nameUr}):</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {audioTracks.map((trk) => {
                  const selected = activeAudioTrack === trk.id;
                  return (
                    <button
                      key={trk.id}
                      type="button"
                      onClick={() => handleSelectAudioTrack(trk.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black border transition-colors ${
                        selected
                          ? 'bg-[#1B5548] border-[#1B5548] text-white'
                          : 'bg-white border-[#DCE6E1] text-[#123D33] hover:bg-[#EAF6F1]'
                      }`}
                    >
                      {trk.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Current On-Air & Next Programme Banner */}
          {currentProg && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 space-y-1">
                <div className="text-[10px] font-black text-[#065F46] flex items-center justify-between">
                  <span>ابھی نشر ہو رہا ہے (ON AIR)</span>
                  <span dir="ltr" className="tabular-nums">
                    {currentProg.start} – {currentProg.end}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-black text-[#064E3B] leading-snug">
                  {currentProg.title}
                </div>
                <div className="text-[10px] text-[#047857] line-clamp-2">
                  {currentProg.description}
                </div>
              </div>
              {nextProg && (
                <div className="rounded-2xl bg-[#F8FAFC] border border-[#DCE6E1] p-3 space-y-1">
                  <div className="text-[10px] font-black text-[#52635D] flex items-center justify-between">
                    <span>اگلا پروگرام (UP NEXT)</span>
                    <span dir="ltr" className="tabular-nums">
                      {nextProg.start} – {nextProg.end}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-black text-[#123D33] leading-snug">
                    {nextProg.title}
                  </div>
                  <div className="text-[10px] text-[#5E736B] line-clamp-2">
                    {nextProg.description}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Channel Switcher Grid (All 9 MTA Channels) */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-black text-[#123D33] flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-[#1B5548]" />
            <span>ایم ٹی اے کے تمام {MTA_CHANNELS.length} عالمی چینلز منتخب کریں</span>
          </h3>
          <span className="text-[10px] font-black text-[#1B5548] bg-[#EAF6F1] px-2 py-0.5 rounded-lg">
            24/7 لائیو
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {MTA_CHANNELS.map((ch) => {
            const active = ch.id === activeChannelId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveChannelId(ch.id);
                  setScheduleChannelId(ch.id);
                }}
                className={`p-3 rounded-2xl border text-right transition-all flex items-start justify-between gap-2 ${
                  active
                    ? 'bg-[#1B5548] border-[#1B5548] text-white shadow-sm'
                    : 'bg-[#F7FBF9] hover:bg-[#EAF6F1] border-[#DCE6E1] text-[#123D33]'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-xs sm:text-sm font-black truncate">{ch.nameUr}</div>
                  <div className={`text-[10px] font-bold truncate ${active ? 'text-[#A7F3D0]' : 'text-[#52635D]'}`}>
                    {ch.regionUr} · {ch.languagesUr}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-black shrink-0 ${
                    active ? 'bg-red-500 text-white' : 'bg-white border border-[#DCE6E1] text-[#1B5548]'
                  }`}
                >
                  {active ? 'چل رہا ہے' : `MTA ${ch.id}`}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Highlights: Khalifa Friday Sermons & Key Programs */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] p-4 space-y-2.5 shadow-xs">
        <h3 className="text-sm sm:text-base font-black text-[#123D33] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#B45309]" />
          <span>خصوصی نشریات: خطباتِ حضورِ انورؒ و نمایاں پروگرام</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {MTA_KEY_HIGHLIGHTS.map((hl) => (
            <button
              key={hl.id}
              type="button"
              onClick={() => setActiveChannelId(hl.channelId)}
              className="rounded-2xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] p-3 text-right space-y-1 transition-colors"
            >
              <div className="text-xs font-black text-[#78350F]">{hl.titleUr}</div>
              <p className="text-[11px] text-[#92400E] leading-relaxed">{hl.subtitleUr}</p>
              <div className="text-[10px] font-bold text-[#B45309]">{hl.timingUr}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Complete 24-Hour Program Schedule */}
      <section className="rounded-3xl bg-white border border-[#DCE6E1] shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setExpandedScheduleOpen((v) => !v)}
          className="w-full p-4 bg-[#F4FAF7] border-b border-[#DCE6E1] flex items-center justify-between gap-2 text-right"
        >
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-black text-[#123D33] flex items-center gap-1.5">
              <CalendarClock className="w-4 h-4 text-[#1B5548]" />
              <span>چوبیس گھنٹے کا مکمل پروگرام شیڈول ({scheduleChannel.nameUr})</span>
            </div>
            <div className="text-[11px] font-bold text-[#52635D] mt-0.5 tabular-nums">
              {rawSchedule.length} پروگرامز · خطباتِ جمعہ، درسِ قرآن، بچوں و علمی نشریات کے مکمل اوقات
            </div>
          </div>
          {expandedScheduleOpen ? (
            <ChevronUp className="w-4 h-4 text-[#1B5548] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#1B5548] shrink-0" />
          )}
        </button>

        {expandedScheduleOpen && (
          <div className="p-4 space-y-3">
            {/* Schedule Channel Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {MTA_CHANNELS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setScheduleChannelId(ch.id);
                    setScheduleVisible(50);
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-black transition-colors ${
                    scheduleChannelId === ch.id
                      ? 'bg-[#1B5548] border-[#1B5548] text-white'
                      : 'bg-[#F7FBF9] border-[#DCE6E1] text-[#123D33]'
                  }`}
                >
                  MTA {ch.id}
                </button>
              ))}
            </div>

            {/* Search Schedule */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#5E736B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={scheduleQuery}
                onChange={(e) => setScheduleQuery(e.target.value)}
                placeholder="پروگرام تلاش کریں (مثلاً: Friday Sermon، Tilawat، Dars، Urdu، Huzoor)..."
                className="w-full min-h-[42px] pr-9 pl-9 rounded-xl border border-[#CBD9D2] bg-[#FBFCFC] text-xs sm:text-sm font-semibold text-[#172824] focus:outline-none focus:border-[#1B5548]"
              />
              {scheduleQuery && (
                <button
                  type="button"
                  onClick={() => setScheduleQuery('')}
                  aria-label="تلاش صاف کریں"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5E736B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-[11px] font-bold text-[#52635D] tabular-nums">
              کل پروگرامز: {filteredSchedule.length}
            </div>

            <div className="space-y-2">
              {filteredSchedule.slice(0, scheduleVisible).map(({item, idx}) => {
                const isLiveNow = idx === liveTiming.currentIndex;
                return (
                  <div
                    key={`${item.start}_${idx}`}
                    className={`rounded-2xl border p-3.5 space-y-1.5 transition-colors ${
                      isLiveNow
                        ? 'bg-[#ECFDF5] border-[#1B5548] shadow-xs'
                        : 'bg-[#FBFCFC] border-[#E2EEE8]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          dir="ltr"
                          className={`px-2 py-0.5 rounded-lg text-[11px] font-black tabular-nums inline-flex items-center gap-1 ${
                            isLiveNow ? 'bg-[#1B5548] text-white' : 'bg-[#EAF6F1] text-[#123D33]'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {item.start} – {item.end}
                        </span>
                        <span className="text-[10px] font-bold text-[#52635D] tabular-nums">
                          ({item.durationMin} منٹ)
                        </span>
                        {isLiveNow && (
                          <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black">
                            جاری ہے
                          </span>
                        )}
                        {item.live && !isLiveNow && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black">
                            LIVE ریکارڈڈ/براہِ راست
                          </span>
                        )}
                      </div>
                      <span className="px-2 py-0.5 rounded-lg bg-white border border-[#DCE6E1] text-[10px] font-black text-[#1B5548]">
                        {translateMtaCategoryUr(item.category)}
                      </span>
                    </div>

                    <div className="text-sm font-black text-[#123D33] leading-snug">
                      {item.title}
                    </div>
                    {item.description && (
                      <p className="text-xs text-[#35554A] leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    <div className="text-[10px] font-bold text-[#5E736B] flex flex-wrap items-center gap-2 pt-0.5">
                      {item.languages && <span>زبان: {item.languages}</span>}
                      {item.studio && <span>· اسٹوڈیو: {item.studio}</span>}
                    </div>
                  </div>
                );
              })}

              {filteredSchedule.length === 0 && (
                <div className="rounded-2xl bg-[#F6FAF8] border border-[#DCE6E1] p-6 text-center text-xs font-bold text-[#52635D]">
                  اس تلاش کے مطابق کوئی پروگرام نہیں ملا۔
                </div>
              )}

              <LoadMoreBar
                shown={Math.min(scheduleVisible, filteredSchedule.length)}
                total={filteredSchedule.length}
                step={50}
                unitUr="پروگرامز"
                onLoadMore={() => setScheduleVisible((v) => v + 50)}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
