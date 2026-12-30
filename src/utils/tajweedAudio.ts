/**
 * Tajweed Pronunciation & Articulation Audio Engine (Qari-Only / Arabic-Only)
 *
 * Strategy:
 * 1. Always prioritize authentic Qari MP3 recitation (Mishary Rashid Alafasy via EveryAyah CDN)
 *    when online and mapped to a real Surah:Ayah recording.
 * 2. For standalone letter sets or offline playback, articulate ONLY the target Arabic letters/examples
 *    via `ar-SA` speech synthesis at a slow, clear rate (0.72x).
 * 3. Never reads Urdu explanation paragraphs aloud — strictly authentic recitation/pronunciation only.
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

// Direct Arabic articulation cues for rule-level letter drills (never Urdu prose!)
export const RULE_ARABIC_DRILL_MAP: Record<string, string> = {
  tw_3: 'ءَ هَ عَ حَ غَ خَ',
  tw_4: 'قَالَ يَقُولُ قِيلَ',
  tw_5: 'قَ كَ جَ شَ يَ ضَ',
  tw_6: 'طَ دَ تَ صَ زَ سَ ظَ ذَ ثَ',
  tw_7: 'فَ بَ مَ وَ إِنَّ ثُمَّ',
  tw_8: 'مِنْ خَوْفٍ عَلِيمٌ حَكِيمٌ سَمِيعٌ عَلِيمٌ',
  tw_9: 'مَن يَعْمَلْ مِن مَّاءٍ خَيْرًا يَرَهُ',
  tw_10: 'مِن رَّبِّهِمْ هُدًى لِّلْمُتَّقِينَ',
  tw_11: 'مِن بَعْدِ سَمِيعٌ بَصِيرٌ',
  tw_12: 'مِن تَحْتِهَا كُنتُمْ أَنفُسَهُمْ مِن قَبْلُ',
  tw_13: 'تَرْمِيهِم بِحِجَارَةٍ',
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

function pickBestArabicVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'ar-sa') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ar-')) ||
    voices.find((v) => v.lang.toLowerCase() === 'ar')
  );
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

export function speakArabicOnly(
  text: string,
  rate = 0.74,
  onDone?: () => void,
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = rate;
    const voice = pickBestArabicVoice();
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
      activeAudioEl = null;
      const started = speakArabicOnly(arabicText, 0.74, () => {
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

  // Arabic-only fallback pronunciation
  const started = speakArabicOnly(arabicText, 0.74, () => {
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

/**
 * Plays ONLY the authentic Qari recitation of the rule's Arabic example(s)
 * (or Arabic-only letter drill when offline / unmapped). Zero Urdu TTS speech.
 */
export function playTajweedRuleGuide(
  key: string,
  ruleId: string,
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

  const drillText = RULE_ARABIC_DRILL_MAP[ruleId] || examplesAr.slice(0, 2).join(' ، ');
  const firstRef = examplesAr.map((e) => AYAH_AUDIO_MAP[e.trim()]).find(Boolean);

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
      const started = speakArabicOnly(drillText, 0.72, () => {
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

  const started = speakArabicOnly(drillText, 0.72, () => {
    if (currentPlayingKey === key) {
      currentPlayingKey = null;
      onStateChange(null);
    }
  });
  if (!started && currentPlayingKey === key) {
    currentPlayingKey = null;
    onStateChange(null);
  }
}
