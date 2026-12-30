/**
 * Tajweed Pronunciation & Articulation Audio Engine
 *
 * Strategy:
 * 1. If a Quranic ayah example maps to a real Surah:Ayah recording (Mishary Alafasy via EveryAyah CDN),
 *    play authentic Qari MP3 recitation when online.
 * 2. Fallback / word-level articulation: use the browser's Arabic SpeechSynthesis voice (`ar-SA` / `ar`)
 *    at a clear, slow instructional rate (0.78x) so pronunciation works completely offline too.
 * 3. Optional Urdu explanation playback (`ur-PK` / `ur`) for the rule summary & articulation tip.
 */

export interface AyahAudioRef {
  surah: number;
  ayah: number;
}

const AYAH_AUDIO_MAP: Record<string, AyahAudioRef> = {
  'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا': {surah: 73, ayah: 4},
  'قُلْ هُوَ اللَّهُ أَحَدٌ': {surah: 112, ayah: 1},
  'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ': {surah: 108, ayah: 1},
  'الْحَمْدُ لِلَّهِ': {surah: 1, ayah: 2},
  'الْعَالَمِينَ': {surah: 1, ayah: 2},
  'غَيْرِ الْمَغْضُوبِ': {surah: 1, ayah: 7},
  'الْمُسْتَقِيمَ': {surah: 1, ayah: 6},
  'الضَّالِّينَ': {surah: 1, ayah: 7},
  'وَلَا الضَّالِّينَ': {surah: 1, ayah: 7},
  'الشَّمْسِ': {surah: 91, ayah: 1},
  'الصِّرَاطَ': {surah: 1, ayah: 6},
  'الصِّرَاطَ الْمُسْتَقِيمَ': {surah: 1, ayah: 6},
  'تَبَّتْ يَدَا': {surah: 111, ayah: 1},
  'مِنْ خَوْفٍ': {surah: 106, ayah: 4},
  'خَوْفٍ': {surah: 106, ayah: 4},
  'قُرَيْشٍ': {surah: 106, ayah: 1},
  'خَيْرًا يَرَهُ': {surah: 99, ayah: 7},
  'هُدًى لِّلْمُتَّقِينَ': {surah: 2, ayah: 2},
  'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ': {surah: 2, ayah: 2},
  'تَرْمِيهِم بِحِجَارَةٍ': {surah: 105, ayah: 4},
  'أَطْعَمَهُم مِّن جُوعٍ': {surah: 106, ayah: 4},
  'عَمَّ يَتَسَاءَلُونَ': {surah: 78, ayah: 1},
  'مَالِكِ': {surah: 1, ayah: 4},
  'إِذَا جَاءَ': {surah: 110, ayah: 1},
  'الْحَاقَّةُ': {surah: 69, ayah: 1},
  'الم': {surah: 2, ayah: 1},
  'كهيعص': {surah: 19, ayah: 1},
  'طس': {surah: 27, ayah: 1},
  'حم': {surah: 40, ayah: 1},
  'قٓ': {surah: 50, ayah: 1},
  'الرَّحِيمِ': {surah: 1, ayah: 3},
  'لَمْ يَلِدْ وَلَمْ يُولَدْ': {surah: 112, ayah: 3},
  'مِن شَرِّ مَا خَلَقَ': {surah: 113, ayah: 2},
  'غَاسِقٍ إِذَا وَقَبَ': {surah: 113, ayah: 3},
  'رَبِّ الْعَالَمِينَ': {surah: 1, ayah: 2},
  'بِسْمِ اللَّهِ': {surah: 1, ayah: 1},
  'هُوَ اللَّهُ أَحَدٌ': {surah: 112, ayah: 1},
  'نَصْرُ اللَّهِ': {surah: 110, ayah: 1},
  'مَجْرَاهَا': {surah: 11, ayah: 41},
  'مَنْ ۜ رَاقٍ': {surah: 75, ayah: 27},
  'بَلْ ۜ رَانَ': {surah: 83, ayah: 14},
  'قَد تَّبَيَّنَ': {surah: 2, ayah: 256},
  'بَل رَّفَعَهُ اللَّهُ': {surah: 4, ayah: 158},
  'أَلَمْ نَخْلُقكُّم': {surah: 77, ayah: 20},
};

function pad3(n: number): string {
  return String(Math.max(1, n)).padStart(3, '0');
}

export function getEveryAyahMp3Url(ref: AyahAudioRef): string {
  // Authentic Mishary Rashid Alafasy ayah-by-ayah MP3 (EveryAyah CDN)
  return `https://everyayah.com/data/Alafasy_128kbps/${pad3(ref.surah)}${pad3(ref.ayah)}.mp3`;
}

let activeAudioEl: HTMLAudioElement | null = null;
let currentPlayingKey: string | null = null;

function pickBestVoice(langPrefix: string): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  const exact = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
  if (exact) return exact;
  if (langPrefix === 'ur') {
    return voices.find((v) => v.lang.toLowerCase().startsWith('hi') || v.lang.toLowerCase().startsWith('ar'));
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
}

export function stopTajweedAudio(): void {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.removeAttribute('src');
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  currentPlayingKey = null;
}

export function speakArabicOrUrdu(
  text: string,
  lang: 'ar-SA' | 'ur-PK',
  rate: number,
  onDone?: () => void,
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    const voice = pickBestVoice(lang.slice(0, 2));
    if (voice) utter.voice = voice;
    utter.onend = () => onDone?.();
    utter.onerror = () => onDone?.();
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function playTajweedExample(
  key: string,
  arabicText: string,
  onStateChange: (playingKey: string | null) => void,
): void {
  // Toggle off if already playing same key
  if (currentPlayingKey === key) {
    stopTajweedAudio();
    onStateChange(null);
    return;
  }

  stopTajweedAudio();
  currentPlayingKey = key;
  onStateChange(key);

  const ayahRef = AYAH_AUDIO_MAP[arabicText.trim()];
  if (ayahRef && typeof navigator !== 'undefined' && navigator.onLine !== false) {
    const audio = new Audio(getEveryAyahMp3Url(ayahRef));
    activeAudioEl = audio;
    audio.onended = () => {
      if (currentPlayingKey === key) {
        currentPlayingKey = null;
        onStateChange(null);
      }
    };
    audio.onerror = () => {
      // Fallback seamlessly to offline Arabic SpeechSynthesis articulation
      activeAudioEl = null;
      const started = speakArabicOrUrdu(arabicText, 'ar-SA', 0.78, () => {
        if (currentPlayingKey === key) {
          currentPlayingKey = null;
          onStateChange(null);
        }
      });
      if (!started && currentPlayingKey === key) {
        currentPlayingKey = null;
        onStateChange(null);
      }
    };
    audio.play().catch(() => {
      audio.onerror?.(new Event('error'));
    });
    return;
  }

  // Offline / short word articulation via SpeechSynthesis
  const started = speakArabicOrUrdu(arabicText, 'ar-SA', 0.78, () => {
    if (currentPlayingKey === key) {
      currentPlayingKey = null;
      onStateChange(null);
    }
  });
  if (!started) {
    currentPlayingKey = null;
    onStateChange(null);
  }
}

export function playTajweedRuleGuide(
  key: string,
  titleUr: string,
  summaryUr: string,
  examplesAr: string[],
  onStateChange: (playingKey: string | null) => void,
): void {
  if (currentPlayingKey === key) {
    stopTajweedAudio();
    onStateChange(null);
    return;
  }

  stopTajweedAudio();
  currentPlayingKey = key;
  onStateChange(key);

  const exampleText = examplesAr.slice(0, 2).join(' ، ');
  const firstRef = examplesAr.map((e) => AYAH_AUDIO_MAP[e.trim()]).find(Boolean);

  // Play Urdu rule explanation briefly, then articulate the Arabic example (MP3 online or TTS offline)
  const speakExampleNext = () => {
    if (currentPlayingKey !== key) return;
    if (firstRef && typeof navigator !== 'undefined' && navigator.onLine !== false) {
      const audio = new Audio(getEveryAyahMp3Url(firstRef));
      activeAudioEl = audio;
      audio.onended = () => {
        if (currentPlayingKey === key) {
          currentPlayingKey = null;
          onStateChange(null);
        }
      };
      audio.onerror = () => {
        activeAudioEl = null;
        speakArabicOrUrdu(exampleText || titleUr, 'ar-SA', 0.76, () => {
          if (currentPlayingKey === key) {
            currentPlayingKey = null;
            onStateChange(null);
          }
        });
      };
      audio.play().catch(() => {
        audio.onerror?.(new Event('error'));
      });
    } else {
      speakArabicOrUrdu(exampleText || titleUr, 'ar-SA', 0.76, () => {
        if (currentPlayingKey === key) {
          currentPlayingKey = null;
          onStateChange(null);
        }
      });
    }
  };

  const started = speakArabicOrUrdu(`${titleUr}۔ ${summaryUr}`, 'ur-PK', 0.92, speakExampleNext);
  if (!started) {
    speakExampleNext();
  }
}
