import { AppSettings, PhonemeId } from '../types/phonics';
import { PHONEME_MAP } from '../data/phonicsData';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Pure acoustic airflow synthesis for voiceless breath & fricative phonemes
 * where browser TTS tends to add an exaggerated extra vowel.
 */
export function playPureConsonantEffect(id: PhonemeId, slow = false): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const now = ctx.currentTime;

  const continuousNoise = (freq: number, q: number, vol: number) => {
    const dur = slow ? 0.92 : 0.6;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, dur);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(q, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.08);
    gain.gain.setValueAtTime(vol * 0.9, now + dur - 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
    src.stop(now + dur);
    return true;
  };

  if (id === 's') return continuousNoise(6400, 3.2, 0.28);
  if (id === 'f') return continuousNoise(2800, 1.1, 0.26);
  if (id === 'sh') return continuousNoise(2600, 2.2, 0.32);
  if (id === 'th_u') return continuousNoise(4400, 0.9, 0.22);
  if (id === 'h') return continuousNoise(1400, 0.7, 0.28);

  if (id === 'p' || id === 't' || id === 'c' || id === 'ch') {
    const dur = id === 'ch' ? (slow ? 0.22 : 0.16) : slow ? 0.14 : 0.095;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, dur);
    const filter = ctx.createBiquadFilter();
    filter.type = id === 'p' ? 'lowpass' : 'bandpass';
    filter.frequency.setValueAtTime(
      id === 'p' ? 950 : id === 't' ? 4200 : id === 'ch' ? 3100 : 1900,
      now
    );
    filter.Q.setValueAtTime(id === 'p' ? 0.8 : 2.1, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(id === 'p' ? 0.55 : 0.42, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
    src.stop(now + dur);
    return true;
  }

  return false;
}

export function playSfx(type: 'pop' | 'sparkle' | 'success' | 'gentle' | 'train' | 'ding', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    vol = 0.18,
    wave: OscillatorType = 'sine',
    endFreq?: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOffset + duration);
    }
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (type === 'pop') {
    playTone(360, 0, 0.09, 0.16, 'sine', 720);
  } else if (type === 'ding') {
    playTone(880, 0, 0.18, 0.14, 'triangle', 1320);
  } else if (type === 'sparkle') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.075, 0.24, 0.15, 'triangle'));
  } else if (type === 'success') {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      playTone(f, i * 0.085, 0.28, 0.17, 'triangle')
    );
  } else if (type === 'gentle') {
    playTone(340, 0, 0.14, 0.12, 'sine', 290);
    playTone(290, 0.13, 0.16, 0.1, 'sine', 260);
  } else if (type === 'train') {
    playTone(440, 0, 0.18, 0.14, 'triangle');
    playTone(554.37, 0.01, 0.18, 0.1, 'triangle');
    playTone(440, 0.22, 0.26, 0.14, 'triangle');
    playTone(554.37, 0.23, 0.26, 0.1, 'triangle');
  }
}

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  return all.filter((v) => v.lang.toLowerCase().startsWith('en'));
}

export function pickBestVoice(preferredURI?: string): SpeechSynthesisVoice | null {
  const voices = getEnglishVoices();
  if (!voices.length) return null;
  if (preferredURI) {
    const exact = voices.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  const priorityNames = ['Samantha', 'Google US English', 'Ava', 'Allison', 'Karen', 'Victoria', 'Alex', 'Daniel'];
  for (const name of priorityNames) {
    const found = voices.find((v) => v.name.includes(name) && v.lang.toLowerCase().startsWith('en-us'));
    if (found) return found;
  }
  const usVoice = voices.find((v) => v.lang.toLowerCase() === 'en-us');
  return usVoice || voices[0];
}

export function speakText(
  text: string,
  settings?: Partial<AppSettings>,
  opts?: { rateOverride?: number; pitchOverride?: number; onEnd?: () => void }
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      opts?.onEnd?.();
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickBestVoice(settings?.preferredVoiceURI);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'en-US';
      }
      const baseRate = settings?.speechRate === 'slow' ? 0.72 : 0.92;
      utter.rate = opts?.rateOverride ?? baseRate;
      utter.pitch = opts?.pitchOverride ?? 1.08;
      utter.onend = () => {
        opts?.onEnd?.();
        resolve();
      };
      utter.onerror = () => {
        opts?.onEnd?.();
        resolve();
      };
      window.speechSynthesis.speak(utter);
    } catch {
      opts?.onEnd?.();
      resolve();
    }
  });
}

/**
 * Speaks any of the 44 English phonics phonemes cleanly for 4-6yo kids.
 */
export async function speakPhoneme(
  id: PhonemeId,
  settings?: Partial<AppSettings>,
  slow = false
): Promise<void> {
  const unit = PHONEME_MAP[id];
  if (!unit) return;

  if (id === 's' || id === 'f' || id === 'sh' || id === 'th_u' || id === 'h') {
    playPureConsonantEffect(id, slow);
    await new Promise((r) => setTimeout(r, slow ? 940 : 620));
    return;
  }

  if (id === 'p' || id === 't' || id === 'c' || id === 'ch') {
    playPureConsonantEffect(id, slow);
    await new Promise((r) => setTimeout(r, slow ? 220 : 155));
    playPureConsonantEffect(id, slow);
    await new Promise((r) => setTimeout(r, slow ? 260 : 180));
    return;
  }

  await speakText(unit.ttsPhoneme, settings, {
    rateOverride: slow ? 0.62 : 0.82,
    pitchOverride: 1.06,
  });
}

export async function speakPhonemeAndWord(
  id: PhonemeId,
  word: string,
  settings?: Partial<AppSettings>
): Promise<void> {
  await speakPhoneme(id, settings, settings?.speechRate === 'slow');
  await new Promise((r) => setTimeout(r, 120));
  await speakText(word, settings);
}
