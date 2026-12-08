import { BlendingWord, IslandGroup, PhonemeUnit } from '../types/phonics';
import { STARTER_PHONEMES } from './phonemesStarter';
import { LETTER_PHONEMES } from './phonemesLetters';
import { DIGRAPH_AND_LONG_VOWEL_PHONEMES } from './phonemesDigraphs';
import { ADVANCED_VOWEL_PHONEMES } from './phonemesAdvanced';

export const ISLAND_GROUPS: IslandGroup[] = [
  {
    id: 'starter',
    title: '🌴 第1岛 · 启蒙起步',
    subtitle: '10个高频入门音，马上能拼读单词',
    badge: '10 音素',
    accent: '#FF8A3D',
    bg: '#FFF6E8',
  },
  {
    id: 'letters',
    title: '🦊 第2岛 · 字母全员',
    subtitle: '补齐剩余 13 个单字母核心发音',
    badge: '13 音素',
    accent: '#10B981',
    bg: '#ECFDF5',
  },
  {
    id: 'digraphs',
    title: '🧙 第3岛 · 双字母魔法',
    subtitle: 'sh / ch / th / ng 等 6 个黄金辅音组合',
    badge: '6 音素',
    accent: '#8B5CF6',
    bg: '#F5F3FF',
  },
  {
    id: 'long_vowels',
    title: '🌈 第4岛 · 长元音彩虹',
    subtitle: '长音 A/E/I/O/U 与长短 OO 共 7 音',
    badge: '7 音素',
    accent: '#3B82F6',
    bg: '#EFF6FF',
  },
  {
    id: 'advanced',
    title: '🚀 第5岛 · 双元音与卷舌',
    subtitle: 'ou / oi / ar / or / er / ear / air / ə',
    badge: '8 音素',
    accent: '#EC4899',
    bg: '#FDF2F8',
  },
];

export const PHONEME_UNITS: PhonemeUnit[] = [
  ...STARTER_PHONEMES,
  ...LETTER_PHONEMES,
  ...DIGRAPH_AND_LONG_VOWEL_PHONEMES,
  ...ADVANCED_VOWEL_PHONEMES,
];

export const PHONEME_MAP: Record<string, PhonemeUnit> = Object.fromEntries(
  PHONEME_UNITS.map((u) => [u.id, u])
);

export const BLENDING_WORDS: BlendingWord[] = [
  // Short A family (-at, -an, -ap)
  { word: 'cat', letters: ['c', 'a', 't'], zh: '小猫', phrase: 'A fat cat', phraseZh: '一只胖小猫', illustrationId: 'cat', family: '短元音 a' },
  { word: 'mat', letters: ['m', 'a', 't'], zh: '小地垫', phrase: 'Sit on a mat', phraseZh: '坐在地垫上', illustrationId: 'mat', family: '短元音 a' },
  { word: 'hat', letters: ['h', 'a', 't'], zh: '帽子', phrase: 'A red hat', phraseZh: '一顶红帽子', illustrationId: 'hat', family: '短元音 a' },
  { word: 'fan', letters: ['f', 'a', 'n'], zh: '小扇子', phrase: 'A cool fan', phraseZh: '凉爽的小扇子', illustrationId: 'fan', family: '短元音 a' },
  { word: 'pan', letters: ['p', 'a', 'n'], zh: '平底锅', phrase: 'A hot pan', phraseZh: '热热的小煎锅', illustrationId: 'pan', family: '短元音 a' },
  { word: 'van', letters: ['v', 'a', 'n'], zh: '小货车', phrase: 'A violet van', phraseZh: '紫色小货车', illustrationId: 'van', family: '短元音 a' },
  { word: 'cap', letters: ['c', 'a', 'p'], zh: '鸭舌帽', phrase: 'A red cap', phraseZh: '一顶红帽子', illustrationId: 'cap', family: '短元音 a' },
  { word: 'map', letters: ['m', 'a', 'p'], zh: '藏宝图', phrase: 'A fun map', phraseZh: '有趣的藏宝图', illustrationId: 'map', family: '短元音 a' },

  // Short E / I / O / U CVC
  { word: 'bed', letters: ['b', 'e', 'd'], zh: '小床', phrase: 'A soft bed', phraseZh: '软软的小床', illustrationId: 'bed', family: '短元音 e/i' },
  { word: 'pen', letters: ['p', 'e', 'n'], zh: '钢笔', phrase: 'A red pen', phraseZh: '一支红钢笔', illustrationId: 'pen', family: '短元音 e/i' },
  { word: 'net', letters: ['n', 'e', 't'], zh: '小渔网', phrase: 'A blue net', phraseZh: '蓝色小渔网', illustrationId: 'net', family: '短元音 e/i' },
  { word: 'pig', letters: ['p', 'i', 'g'], zh: '小猪', phrase: 'A pink pig', phraseZh: '粉红小猪', illustrationId: 'pig', family: '短元音 e/i' },
  { word: 'pin', letters: ['p', 'i', 'n'], zh: '小别针', phrase: 'A shiny pin', phraseZh: '闪亮的小别针', illustrationId: 'pin', family: '短元音 e/i' },
  { word: 'fin', letters: ['f', 'i', 'n'], zh: '鱼鳍', phrase: 'A fish fin', phraseZh: '小鱼的背鳍', illustrationId: 'fin', family: '短元音 e/i' },

  { word: 'dog', letters: ['d', 'o', 'g'], zh: '小狗', phrase: 'A happy dog', phraseZh: '开心的小狗', illustrationId: 'dog', family: '短元音 o/u' },
  { word: 'pot', letters: ['p', 'o', 't'], zh: '小汤锅', phrase: 'A warm pot', phraseZh: '暖暖的小汤锅', illustrationId: 'pot', family: '短元音 o/u' },
  { word: 'top', letters: ['t', 'o', 'p'], zh: '小陀螺', phrase: 'Spin the top', phraseZh: '转起小陀螺', illustrationId: 'top', family: '短元音 o/u' },
  { word: 'mop', letters: ['m', 'o', 'p'], zh: '小拖把', phrase: 'A clean mop', phraseZh: '干净的小拖把', illustrationId: 'mop', family: '短元音 o/u' },
  { word: 'sun', letters: ['s', 'u', 'n'], zh: '太阳', phrase: 'A warm sun', phraseZh: '暖暖的太阳', illustrationId: 'sun', family: '短元音 o/u' },
  { word: 'bus', letters: ['b', 'u', 's'], zh: '公交车', phrase: 'A big bus', phraseZh: '大公交车', illustrationId: 'bus', family: '短元音 o/u' },
  { word: 'bug', letters: ['b', 'u', 'g'], zh: '小瓢虫', phrase: 'A cute bug', phraseZh: '可爱小瓢虫', illustrationId: 'bug', family: '短元音 o/u' },
  { word: 'cup', letters: ['c', 'u', 'p'], zh: '杯子', phrase: 'A warm cup', phraseZh: '暖暖的小杯子', illustrationId: 'cup', family: '短元音 o/u' },

  // Digraph Blending (sh, ch, th, ng)
  { word: 'ship', letters: ['sh', 'i', 'p'], displayLetters: ['sh', 'i', 'p'], zh: '大轮船', phrase: 'A big ship', phraseZh: '一艘大轮船', illustrationId: 'ship', family: '双字母组合' },
  { word: 'fish', letters: ['f', 'i', 'sh'], displayLetters: ['f', 'i', 'sh'], zh: '小鱼', phrase: 'A funny fish', phraseZh: '好玩的小鱼', illustrationId: 'fish', family: '双字母组合' },
  { word: 'bath', letters: ['b', 'a', 'th_u'], displayLetters: ['b', 'a', 'th'], zh: '泡泡浴', phrase: 'A bubble bath', phraseZh: '香香泡泡浴', illustrationId: 'bath', family: '双字母组合' },
  { word: 'king', letters: ['c', 'i', 'ng'], displayLetters: ['k', 'i', 'ng'], zh: '小国王', phrase: 'A kind king', phraseZh: '善良的小国王', illustrationId: 'king', family: '双字母组合' },
  { word: 'ring', letters: ['r', 'i', 'ng'], displayLetters: ['r', 'i', 'ng'], zh: '小戒指', phrase: 'A gold ring', phraseZh: '金色小戒指', illustrationId: 'ring', family: '双字母组合' },
  { word: 'chick', letters: ['ch', 'i', 'c'], displayLetters: ['ch', 'i', 'ck'], zh: '小鸡', phrase: 'A tiny chick', phraseZh: '毛绒绒的小鸡', illustrationId: 'chick', family: '双字母组合' },

  // Long Vowel & R-Controlled Blending
  { word: 'rain', letters: ['r', 'ai', 'n'], displayLetters: ['r', 'ai', 'n'], zh: '小雨滴', phrase: 'Soft rain', phraseZh: '沙沙小雨', illustrationId: 'rain', family: '长元音/卷舌' },
  { word: 'feet', letters: ['f', 'ee', 't'], displayLetters: ['f', 'ee', 't'], zh: '小脚丫', phrase: 'Two little feet', phraseZh: '两只小小脚丫', illustrationId: 'feet', family: '长元音/卷舌' },
  { word: 'boat', letters: ['b', 'oa', 't'], displayLetters: ['b', 'oa', 't'], zh: '小帆船', phrase: 'A sail boat', phraseZh: '大海小帆船', illustrationId: 'boat', family: '长元音/卷舌' },
  { word: 'moon', letters: ['m', 'oo_l', 'n'], displayLetters: ['m', 'oo', 'n'], zh: '月亮', phrase: 'A bright moon', phraseZh: '弯弯亮月亮', illustrationId: 'moon', family: '长元音/卷舌' },
  { word: 'book', letters: ['b', 'oo_s', 'c'], displayLetters: ['b', 'oo', 'k'], zh: '故事书', phrase: 'Read a book', phraseZh: '读一本绘本', illustrationId: 'book', family: '长元音/卷舌' },
  { word: 'coin', letters: ['c', 'oi', 'n'], displayLetters: ['c', 'oi', 'n'], zh: '小金币', phrase: 'A shiny coin', phraseZh: '闪亮小金币', illustrationId: 'coin', family: '长元音/卷舌' },
  { word: 'corn', letters: ['c', 'or', 'n'], displayLetters: ['c', 'or', 'n'], zh: '甜玉米', phrase: 'Sweet corn', phraseZh: '香甜黄玉米', illustrationId: 'corn', family: '长元音/卷舌' },
  { word: 'bird', letters: ['b', 'er', 'd'], displayLetters: ['b', 'ir', 'd'], zh: '小鸟', phrase: 'A blue bird', phraseZh: '蓝色小鸟', illustrationId: 'bird', family: '长元音/卷舌' },
];

export const ALL_WORDS = PHONEME_UNITS.flatMap((u) =>
  u.words.map((w) => ({ ...w, phonemeId: u.id, colors: u.colors }))
);

export const STICKER_CATALOG = PHONEME_UNITS.map((u) => ({
  id: u.heroWordId,
  label: u.heroWordId,
  phonemeId: u.id,
})).filter((item, idx, arr) => arr.findIndex((x) => x.id === item.id) === idx);
