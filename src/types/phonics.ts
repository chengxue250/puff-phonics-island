export type PhonemeId =
  // Island 1: Core Starter (10)
  | 's' | 'a' | 't' | 'p' | 'i' | 'n' | 'c' | 'o' | 'm' | 'f'
  // Island 2: Remaining Single Letters (13)
  | 'e' | 'u' | 'b' | 'd' | 'g' | 'h' | 'j' | 'l' | 'r' | 'v' | 'w' | 'y' | 'z'
  // Island 3: Consonant Digraphs (6)
  | 'sh' | 'ch' | 'th_u' | 'th_v' | 'ng' | 'zh'
  // Island 4: Long Vowels & OO (7)
  | 'ai' | 'ee' | 'ie' | 'oa' | 'oo_l' | 'oo_s' | 'ue'
  // Island 5: Diphthongs, R-Controlled & Schwa (8)
  | 'ou' | 'oi' | 'ar' | 'or' | 'er' | 'ear' | 'air' | 'schwa';

export type IslandGroupId = 'starter' | 'letters' | 'digraphs' | 'long_vowels' | 'advanced';

export interface IslandGroup {
  id: IslandGroupId;
  title: string;
  subtitle: string;
  badge: string;
  accent: string;
  bg: string;
}

export type PhonemeCategory =
  | 'vowel'
  | 'long_vowel'
  | 'diphthong'
  | 'r_controlled'
  | 'fricative'
  | 'plosive'
  | 'affricate'
  | 'nasal'
  | 'approximant';

export type MouthPhase = 'idle' | 'ready' | 'action' | 'release';

export type TonguePose =
  | 'low'
  | 'mid'
  | 'highFront'
  | 'ridge'
  | 'nearRidge'
  | 'backUp'
  | 'interdental'
  | 'retroflex';

export interface MouthPhaseSpec {
  /** Front mouth opening width (0.2 to 1.0) */
  mouthWidth: number;
  /** Front mouth opening height (0.0 to 1.0) */
  mouthOpen: number;
  /** Lip rounding / pucker (0 to 1) */
  lipRound: number;
  /** Smile corners lift (-0.3 to 1.0) */
  smile: number;
  /** Upper teeth visibility (0 to 1) */
  upperTeeth: number;
  /** Lower teeth visibility (0 to 1) */
  lowerTeeth: number;
  /** Upper teeth lightly biting lower lip (for /f/, /v/) */
  biteLowerLip?: boolean;
  /** Tongue tip gently peeking between teeth (for /θ/, /ð/) */
  tongueOut?: boolean;
  /** Cheeks puffing with air (for /p/, /b/) */
  cheekPuff?: number;
  /** Side view tongue pose */
  tonguePose: TonguePose;
  /** Airflow emission strength (0 to 1) */
  airflowLevel: number;
  /** Nasal vibration glow (0 to 1) */
  nasalLevel: number;
  /** Vocal cord bell vibration (0 to 1) */
  voiceLevel: number;
}

export interface WordItem {
  id: string;
  word: string;
  zh: string;
  /** Indices of letters to glow-highlight for this phoneme */
  highlightIndices: number[];
  /** Sound-out chunks shown as tappable bubbles */
  chunks: string[];
  phrase: string;
  phraseZh: string;
  leadSound?: string;
}

export interface PhraseItem {
  id: string;
  text: string;
  zh: string;
  /** Word illustration IDs shown alongside this phrase */
  sceneWords: string[];
  highlightChar: string;
}

export interface PhonemeUnit {
  id: PhonemeId;
  group: IslandGroupId;
  letter: string;
  lower: string;
  ipa: string;
  islandName: string;
  islandOrder: number;
  category: PhonemeCategory;
  categoryLabel: string;
  voiced: boolean;
  nasal: boolean;
  airflowType: 'continuous' | 'burst' | 'gentle' | 'nasal';
  ttsPhoneme: string;
  displaySound: string;
  titleZh: string;
  mascotStory: string;
  actionCue: string;
  effortTip: string;
  featherTestTip: string;
  steps: {
    ready: string;
    action: string;
    release: string;
  };
  mouth: {
    ready: MouthPhaseSpec;
    action: MouthPhaseSpec;
    release: MouthPhaseSpec;
  };
  colors: {
    primary: string;
    secondary: string;
    bg: string;
    border: string;
    soft: string;
  };
  heroWordId: string;
  words: WordItem[];
  phrases: PhraseItem[];
}

export interface BlendingWord {
  word: string;
  letters: PhonemeId[];
  displayLetters?: string[];
  zh: string;
  phrase: string;
  phraseZh: string;
  illustrationId: string;
  family: string;
}

export interface ChildProgress {
  stars: number;
  completedPhonemes: PhonemeId[];
  practicedMouths: PhonemeId[];
  tappedWords: string[];
  blendedWords: string[];
  recordingsCount: number;
  gamesWon: number;
  unlockedStickers: string[];
  placedStickers: Array<{ id: string; x: number; y: number }>;
}

export interface AppSettings {
  speechRate: 'slow' | 'normal';
  showChinese: boolean;
  preferredVoiceURI: string;
  eyeCareMinutes: number;
  soundEffects: boolean;
}
