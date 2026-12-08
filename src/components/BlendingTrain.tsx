import React, { useMemo, useState } from 'react';
import { Sparkles, TrainFront, Volume2 } from 'lucide-react';
import { AppSettings, BlendingWord, PhonemeId } from '../types/phonics';
import { BLENDING_WORDS, PHONEME_MAP } from '../data/phonicsData';
import { WordIllustration } from './WordIllustration';
import { PuffMascot } from './PuffMascot';
import { playSfx, speakPhoneme, speakText } from '../utils/audioEngine';

interface BlendingTrainProps {
  settings: AppSettings;
  blendedWords: string[];
  onWordBlended: (word: string) => void;
}

const FAMILIES = ['短元音 a', '短元音 e/i', '短元音 o/u', '双字母组合', '长元音/卷舌', '全部'];

export const BlendingTrain: React.FC<BlendingTrainProps> = ({
  settings,
  blendedWords,
  onWordBlended,
}) => {
  const [selectedFamily, setSelectedFamily] = useState<string>('短元音 a');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [stage, setStage] = useState<'separate' | 'blending' | 'merged'>('separate');
  const [litCarriage, setLitCarriage] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const familyWords = useMemo(() => {
    if (selectedFamily === '全部') return BLENDING_WORDS;
    return BLENDING_WORDS.filter((w) => w.family === selectedFamily);
  }, [selectedFamily]);

  const currentWord: BlendingWord = familyWords[activeIndex % familyWords.length] || BLENDING_WORDS[0];

  const handleSelectWord = (idx: number) => {
    playSfx('pop', settings.soundEffects);
    setActiveIndex(idx);
    setStage('separate');
    setLitCarriage(null);
    setIsRunning(false);
  };

  const handleTapCarriage = async (letterId: PhonemeId, idx: number) => {
    if (isRunning) return;
    setLitCarriage(idx);
    playSfx('ding', settings.soundEffects);
    await speakPhoneme(letterId, settings, settings.speechRate === 'slow');
    setTimeout(() => setLitCarriage((prev) => (prev === idx ? null : prev)), 380);
  };

  const handleBlendTrain = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setStage('separate');
    playSfx('train', settings.soundEffects);

    // Sound out each letter carriage one by one
    for (let i = 0; i < currentWord.letters.length; i++) {
      setLitCarriage(i);
      await speakPhoneme(currentWord.letters[i], settings, false);
      await new Promise((r) => setTimeout(r, 240));
    }

    // Magnetize carriages together!
    setLitCarriage(null);
    setStage('blending');
    await new Promise((r) => setTimeout(r, 450));

    // Merge + Reveal Picture!
    setStage('merged');
    playSfx('success', settings.soundEffects);
    onWordBlended(currentWord.word);
    await speakText(currentWord.word, settings, { rateOverride: 0.8 });
    await new Promise((r) => setTimeout(r, 320));
    await speakText(currentWord.phrase, settings);
    setIsRunning(false);
  };

  return (
    <div className="blending-workshop">
      <div className="workshop-header">
        <PuffMascot mood={stage === 'merged' ? 'excited' : isRunning ? 'speaking' : 'happy'} size={78} />
        <div>
          <h2>🚂 魔法拼读小火车 · 学会自然拼读！</h2>
          <p>先点一节节车厢听每个字母的发音，再按下<strong>“开动拼读”</strong>，把 3 个音连成一个真正的英语单词！</p>
        </div>
      </div>

      {/* Word Family Tabs */}
      <div className="family-tabs">
        {FAMILIES.map((fam) => (
          <button
            key={fam}
            className={`family-tab ${selectedFamily === fam ? 'active' : ''}`}
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              setSelectedFamily(fam);
              setActiveIndex(0);
              setStage('separate');
            }}
          >
            {fam === '全部' ? `🌟 全部 ${BLENDING_WORDS.length} 词` : fam}
          </button>
        ))}
      </div>

      {/* Word Switcher Pills (Word-family magic!) */}
      <div className="word-swap-strip">
        {familyWords.map((item, idx) => {
          const isCurrent = item.word === currentWord.word;
          const isDone = blendedWords.includes(item.word);
          return (
            <button
              key={item.word}
              className={`swap-pill ${isCurrent ? 'active' : ''}`}
              onClick={() => handleSelectWord(idx)}
            >
              <span>{item.word}</span>
              {isDone && <span className="swap-star">⭐</span>}
            </button>
          );
        })}
      </div>

      {/* Interactive Train Stage */}
      <div className={`train-stage train-stage--${stage}`}>
        <div className="train-track" />

        <div className={`train-composition train-composition--${stage}`}>
          {/* Cute Locomotive Engine */}
          <div className="train-engine">
            <div className="engine-chimney">
              <span className="smoke-puff" />
            </div>
            <div className="engine-body">🚂</div>
          </div>

          {/* 3 Letter Carriages */}
          {currentWord.letters.map((letterId, idx) => {
            const unit = PHONEME_MAP[letterId];
            const isLit = litCarriage === idx || stage === 'merged';
            return (
              <React.Fragment key={`${currentWord.word}-${idx}`}>
                <div className={`train-coupler ${stage !== 'separate' ? 'tight' : ''}`} />
                <button
                  className={`train-carriage ${isLit ? 'lit' : ''}`}
                  style={{
                    background: unit?.colors.bg || '#FFF',
                    borderColor: unit?.colors.primary || '#FF8A3D',
                  }}
                  onClick={() => handleTapCarriage(letterId, idx)}
                >
                  <span className="carriage-letter" style={{ color: unit?.colors.primary }}>
                    {currentWord.displayLetters?.[idx] ?? letterId}
                  </span>
                  <span className="carriage-ipa">{unit?.ipa}</span>
                  <div className="carriage-wheels">
                    <span />
                    <span />
                  </div>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="train-controls">
          <button
            className="cta-btn cta-btn--train"
            onClick={handleBlendTrain}
            disabled={isRunning}
          >
            <TrainFront size={24} />
            <span>{isRunning ? '呜呜——正在魔法拼读...' : '✨ 开动小火车 · 拼读单词！'}</span>
          </button>
        </div>

        {/* Revealed Storybook Picture Card! */}
        <div className={`blend-reveal-card ${stage === 'merged' ? 'revealed' : ''}`}>
          {stage === 'merged' ? (
            <>
              <div className="reveal-confetti" aria-hidden="true">🎉 ✨ 🌟 🎈</div>
              <button
                className="reveal-art"
                onClick={() => {
                  playSfx('pop', settings.soundEffects);
                  speakText(currentWord.word, settings);
                }}
              >
                <WordIllustration id={currentWord.illustrationId} size={136} />
              </button>
              <div className="reveal-info">
                <div className="reveal-word-line">
                  <span className="reveal-word">{currentWord.word}</span>
                  {settings.showChinese && <span className="reveal-zh">{currentWord.zh}</span>}
                </div>
                <button
                  className="mini-phrase-btn"
                  onClick={() => speakText(currentWord.phrase, settings)}
                >
                  <Volume2 size={18} color="#FF8A3D" />
                  <span>{currentWord.phrase}</span>
                  {settings.showChinese && <span className="mini-phrase-zh">（{currentWord.phraseZh}）</span>}
                </button>
                <button
                  className="next-blend-btn"
                  onClick={() => handleSelectWord((activeIndex + 1) % familyWords.length)}
                >
                  <Sparkles size={16} /> 换下一个单词变魔术 →
                </button>
              </div>
            </>
          ) : (
            <div className="reveal-mystery">
              <div className="mystery-box">🎁</div>
              <div>
                <strong>猜猜这列小火车拼出了什么词？</strong>
                <p>点点车厢上的字母听发音，然后按“开动小火车”揭晓图画惊喜！</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
