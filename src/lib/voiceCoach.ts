/**
 * Shared Web Speech API voice coach for My Vitals.
 * Zero dependencies, works offline using browser-native speechSynthesis.
 */

const KEY_ENABLED = 'vitals-voice-enabled';
const KEY_VOICE = 'vitals-voice-name';
const KEY_RATE = 'vitals-voice-rate';

export interface VoiceState {
  supported: boolean;
  enabled: boolean;
  voiceName: string;
  rate: number;
}

const listeners = new Set<(state: VoiceState) => void>();

function isSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function loadEnabled(): boolean {
  try {
    return localStorage.getItem(KEY_ENABLED) === 'true';
  } catch {
    return false;
  }
}

function loadVoiceName(): string {
  try {
    return localStorage.getItem(KEY_VOICE) ?? '';
  } catch {
    return '';
  }
}

function loadRate(): number {
  try {
    const parsed = Number(localStorage.getItem(KEY_RATE));
    if (Number.isFinite(parsed) && parsed >= 0.7 && parsed <= 1.3) return parsed;
  } catch {}
  return 0.94;
}

let enabled = loadEnabled();
let preferredVoiceName = loadVoiceName();
let preferredRate = loadRate();
let activeCueToken: string | null = null;

function notify() {
  const snapshot = getVoiceState();
  listeners.forEach((fn) => fn(snapshot));
}

export function getVoiceState(): VoiceState {
  return {
    supported: isSupported(),
    enabled,
    voiceName: preferredVoiceName,
    rate: preferredRate,
  };
}

export function subscribeVoiceState(fn: (state: VoiceState) => void): () => void {
  listeners.add(fn);
  fn(getVoiceState());
  return () => listeners.delete(fn);
}

export function setVoiceEnabled(next: boolean, announceTest = false): void {
  enabled = next;
  try {
    localStorage.setItem(KEY_ENABLED, String(next));
  } catch {}
  if (!next) {
    stopVoice();
  } else if (announceTest) {
    speakNow('Voice guide on.', { force: true, interrupt: true });
  }
  notify();
}

export function setVoiceName(name: string): void {
  preferredVoiceName = name;
  try {
    localStorage.setItem(KEY_VOICE, name);
  } catch {}
  notify();
}

export function setVoiceRate(rate: number): void {
  const clamped = Math.max(0.7, Math.min(1.3, rate));
  preferredRate = clamped;
  try {
    localStorage.setItem(KEY_RATE, String(clamped));
  } catch {}
  notify();
}

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (!isSupported()) return [];
  const all = window.speechSynthesis.getVoices();
  const english = all.filter((v) => v.lang.toLowerCase().startsWith('en'));
  return english.length > 0 ? english : all;
}

function pickBestVoice(): SpeechSynthesisVoice | null {
  const voices = getEnglishVoices();
  if (!voices.length) return null;

  if (preferredVoiceName) {
    const exact = voices.find((v) => v.name === preferredVoiceName);
    if (exact) return exact;
  }

  // Prefer calm, natural-sounding built-in voices when available
  const priorityTerms = [
    'samantha',
    'karen',
    'moira',
    'daniel',
    'serena',
    'tessa',
    'rishi',
    'aria',
    'jenny',
    'natural',
    'enhanced',
    'google uk english female',
    'google us english',
  ];

  for (const term of priorityTerms) {
    const match = voices.find((v) => v.name.toLowerCase().includes(term));
    if (match) return match;
  }

  return voices.find((v) => v.default) ?? voices[0];
}

/**
 * Clean markdown/symbol notation so speech sounds natural and crisp.
 */
export function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/\*+/g, '')
    .replace(/CO₂/g, 'carbon dioxide')
    .replace(/(\d+)\s*[–-]\s*(\d+)\s*s\b/gi, '$1 to $2 seconds')
    .replace(/(\d+)\s*s\b/gi, '$1 seconds')
    .replace(/(\d+)\s*m\b/gi, '$1 minutes')
    .replace(/×/g, ' by ')
    .replace(/°/g, ' degrees')
    .replace(/→/g, ', then ')
    .replace(/·/g, ', ')
    .replace(/—|–/g, ', ')
    .replace(/\//g, ' or ')
    .replace(/~(\d+)/g, 'about $1')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SpeakOptions {
  interrupt?: boolean;
  force?: boolean;
  rate?: number;
  pitch?: number;
  token?: string | null;
  onEnd?: () => void;
}

export function speakNow(text: string, opts: SpeakOptions = {}): boolean {
  if (!isSupported()) return false;
  if (!enabled && !opts.force) return false;

  const clean = sanitizeForSpeech(text);
  if (!clean) return false;

  try {
    if (opts.interrupt !== false) {
      window.speechSynthesis.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(clean);
    const voice = pickBestVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = opts.rate ?? preferredRate;
    utterance.pitch = opts.pitch ?? 1.0;
    utterance.volume = 1.0;

    const myToken = opts.token ?? null;
    activeCueToken = myToken;

    utterance.onend = () => {
      if (activeCueToken === myToken) activeCueToken = null;
      opts.onEnd?.();
    };
    utterance.onerror = () => {
      if (activeCueToken === myToken) activeCueToken = null;
      opts.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopVoice(): void {
  activeCueToken = null;
  if (!isSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}
}

export function getActiveToken(): string | null {
  return activeCueToken;
}

export function populateVoiceSelect(select: HTMLSelectElement): void {
  const fill = () => {
    const voices = getEnglishVoices();
    const current = preferredVoiceName;
    select.innerHTML = '';

    const autoOpt = document.createElement('option');
    autoOpt.value = '';
    autoOpt.textContent = 'Auto (Best Calm Voice)';
    select.appendChild(autoOpt);

    voices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${v.name.replace(/^Google\s+/i, '').slice(0, 28)} (${v.lang})`;
      if (v.name === current) opt.selected = true;
      select.appendChild(opt);
    });
  };

  fill();
  if (isSupported() && 'onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', fill);
  }
}

// Always stop lingering speech on navigation away
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', stopVoice);
  window.addEventListener('beforeunload', stopVoice);
}
