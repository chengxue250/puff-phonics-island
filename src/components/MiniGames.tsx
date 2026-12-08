import React, { useCallback, useEffect, useState } from 'react';
import { Award, RotateCcw, Volume2 } from 'lucide-react';
import { AppSettings, PhonemeUnit } from '../types/phonics';
import { ALL_WORDS, PHONEME_UNITS } from '../data/phonicsData';
import { WordIllustration } from './WordIllustration';
import { FrontMouthSvg } from './MouthDiagrams';
import { PuffMascot } from './PuffMascot';
import { playSfx, speakPhoneme, speakText } from '../utils/audioEngine';

interface MiniGamesProps {
  settings: AppSettings;
  onGameWin: (unlockedStickerId?: string) => void;
}

type GameMode = 'bubbles' | 'mouth' | 'match';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MiniGames: React.FC<MiniGamesProps> = ({ settings, onGameWin }) => {
  const [mode, setMode] = useState<GameMode>('bubbles');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'try'>('idle');
  const [finished, setFinished] = useState(false);

  // Game 1: Bubbles (word options)
  const [bubbleOptions, setBubbleOptions] = useState<typeof ALL_WORDS>([]);
  const [bubbleTarget, setBubbleTarget] = useState<(typeof ALL_WORDS)[number] | null>(null);

  // Game 2: Mouth Detective (phoneme options)
  const [mouthOptions, setMouthOptions] = useState<PhonemeUnit[]>([]);
  const [mouthTarget, setMouthTarget] = useState<PhonemeUnit>(PHONEME_UNITS[0]);

  // Game 3: Sound Match (phoneme -> word picture)
  const [matchTargetUnit, setMatchTargetUnit] = useState<PhonemeUnit>(PHONEME_UNITS[0]);
  const [matchOptions, setMatchOptions] = useState<typeof ALL_WORDS>([]);

  const TOTAL_ROUNDS = 5;

  const setupRound = useCallback(
    (gameMode: GameMode, autoSpeak = true) => {
      setFeedback('idle');
      if (gameMode === 'bubbles') {
        const picked = shuffle(ALL_WORDS).slice(0, 4);
        const target = picked[Math.floor(Math.random() * picked.length)];
        setBubbleOptions(picked);
        setBubbleTarget(target);
        if (autoSpeak && target) {
          setTimeout(() => speakText(target.word, settings), 220);
        }
      } else if (gameMode === 'mouth') {
        // Pick 4 phonemes with very distinct visual mouth shapes!
        const picked = shuffle(PHONEME_UNITS).slice(0, 4);
        const target = picked[Math.floor(Math.random() * picked.length)];
        setMouthOptions(picked);
        setMouthTarget(target);
      } else {
        const targetUnit = PHONEME_UNITS[Math.floor(Math.random() * PHONEME_UNITS.length)];
        const rightWord = {
          ...targetUnit.words[Math.floor(Math.random() * targetUnit.words.length)],
          phonemeId: targetUnit.id,
          colors: targetUnit.colors,
        };
        const distractors = shuffle(
          ALL_WORDS.filter((w) => w.phonemeId !== targetUnit.id)
        ).slice(0, 3);
        setMatchTargetUnit(targetUnit);
        setMatchOptions(shuffle([rightWord, ...distractors]));
        if (autoSpeak) {
          setTimeout(() => speakPhoneme(targetUnit.id, settings, false), 220);
        }
      }
    },
    [settings]
  );

  useEffect(() => {
    setRound(1);
    setScore(0);
    setFinished(false);
    setupRound(mode, false);
  }, [mode, setupRound]);

  const handleCorrect = (stickerId?: string) => {
    setFeedback('correct');
    playSfx('sparkle', settings.soundEffects);
    const nextScore = score + 1;
    setScore(nextScore);

    setTimeout(() => {
      if (round >= TOTAL_ROUNDS) {
        setFinished(true);
        playSfx('success', settings.soundEffects);
        onGameWin(stickerId);
      } else {
        setRound((r) => r + 1);
        setupRound(mode, true);
      }
    }, 900);
  };

  const handleWrong = () => {
    setFeedback('try');
    playSfx('gentle', settings.soundEffects);
    setTimeout(() => setFeedback('idle'), 700);
  };

  const restartGame = () => {
    playSfx('pop', settings.soundEffects);
    setRound(1);
    setScore(0);
    setFinished(false);
    setupRound(mode, true);
  };

  return (
    <div className="games-arena">
      {/* Game Selector Tabs */}
      <div className="game-tabs">
        <button
          className={`game-tab ${mode === 'bubbles' ? 'active' : ''}`}
          onClick={() => {
            playSfx('pop', settings.soundEffects);
            setMode('bubbles');
          }}
        >
          🫧 听音戳泡泡
        </button>
        <button
          className={`game-tab ${mode === 'mouth' ? 'active' : ''}`}
          onClick={() => {
            playSfx('pop', settings.soundEffects);
            setMode('mouth');
          }}
        >
          👄 口型大侦探
        </button>
        <button
          className={`game-tab ${mode === 'match' ? 'active' : ''}`}
          onClick={() => {
            playSfx('pop', settings.soundEffects);
            setMode('match');
          }}
        >
          🎯 找声音好朋友
        </button>
      </div>

      {/* Progress Bar */}
      <div className="game-hud">
        <div className="game-progress-dots">
          {Array.from({ length: TOTAL_ROUNDS }, (_, i) => (
            <span
              key={i}
              className={`progress-dot ${i < score ? 'won' : i === round - 1 && !finished ? 'current' : ''}`}
            >
              {i < score ? '⭐' : i + 1}
            </span>
          ))}
        </div>
        <div className="game-feedback-banner">
          {feedback === 'correct' && <span className="fb-good">🎉 太棒啦！答对了！</span>}
          {feedback === 'try' && <span className="fb-try">💛 差一点点，再听听看哦！</span>}
        </div>
      </div>

      {/* Win Screen */}
      {finished ? (
        <div className="game-victory-card">
          <PuffMascot mood="excited" size={120} />
          <h3>🏆 闯关大成功！</h3>
          <p>你收集了 5 颗闪亮小星星，泡泡龙为你欢呼，快去贴纸墙看看新奖励吧！</p>
          <div className="victory-actions">
            <button className="cta-btn cta-btn--primary" onClick={restartGame}>
              <RotateCcw size={20} /> 再玩一局
            </button>
            <button
              className="cta-btn cta-btn--secondary"
              onClick={() => {
                const nextMode: GameMode =
                  mode === 'bubbles' ? 'mouth' : mode === 'mouth' ? 'match' : 'bubbles';
                setMode(nextMode);
              }}
            >
              <Award size={20} /> 玩下一个游戏
            </button>
          </div>
        </div>
      ) : (
        <div className="game-stage">
          {/* GAME 1: Listen & Pop Bubbles */}
          {mode === 'bubbles' && bubbleTarget && (
            <div className="bubble-game">
              <div className="game-prompt-row">
                <PuffMascot mood={feedback === 'correct' ? 'excited' : 'speaking'} size={76} />
                <div className="prompt-bubble">
                  <p>听听泡泡龙说了哪个单词？戳破对应的魔法泡泡！</p>
                  <button
                    className="prompt-speak-btn"
                    onClick={() => speakText(bubbleTarget.word, settings)}
                  >
                    <Volume2 size={22} />
                    <span>点我再听一遍</span>
                  </button>
                </div>
              </div>

              <div className="bubbles-grid">
                {bubbleOptions.map((item, idx) => (
                  <button
                    key={`${round}-${item.id}`}
                    className={`magic-bubble anim-bubble-${idx % 4}`}
                    onClick={() => {
                      if (item.id === bubbleTarget.id) {
                        handleCorrect(item.id);
                      } else {
                        handleWrong();
                      }
                    }}
                  >
                    <WordIllustration id={item.id} size={104} />
                    <span className="bubble-word">{item.word}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 2: Mouth Shape Detective */}
          {mode === 'mouth' && (
            <div className="mouth-detective-game">
              <div className="game-prompt-row">
                <div className="detective-mouth-box">
                  <FrontMouthSvg unit={mouthTarget} phase="action" compact showLabels={false} />
                </div>
                <div className="prompt-bubble">
                  <h4>🔍 仔细看看这个嘴巴形状！</h4>
                  <p>提示：{mouthTarget.effortTip}</p>
                  <button
                    className="prompt-speak-btn"
                    onClick={() => speakPhoneme(mouthTarget.id, settings, false)}
                  >
                    <Volume2 size={20} />
                    <span>听一听声音提示</span>
                  </button>
                </div>
              </div>

              <div className="detective-choices">
                {mouthOptions.map((unit) => (
                  <button
                    key={unit.id}
                    className="detective-letter-btn"
                    style={{
                      background: unit.colors.bg,
                      borderColor: unit.colors.primary,
                      color: unit.colors.primary,
                    }}
                    onClick={() => {
                      if (unit.id === mouthTarget.id) {
                        speakPhoneme(unit.id, settings, false);
                        handleCorrect(unit.heroWordId);
                      } else {
                        handleWrong();
                      }
                    }}
                  >
                    <span className={`det-big-letter ${unit.letter.length >= 4 ? 'det-big-letter--compact' : ''}`}>
                      {unit.letter}
                      {unit.letter.length === 1 ? unit.lower : ''}
                    </span>
                    <span className="det-title">{unit.titleZh}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 3: Sound to Picture Match */}
          {mode === 'match' && (
            <div className="match-game">
              <div className="game-prompt-row">
                <button
                  className="giant-sound-orb"
                  style={{
                    background: matchTargetUnit.colors.primary,
                    boxShadow: `0 12px 28px ${matchTargetUnit.colors.border}`,
                  }}
                  onClick={() => speakPhoneme(matchTargetUnit.id, settings, false)}
                >
                  <span className={`orb-letter ${matchTargetUnit.letter.length >= 4 ? 'orb-letter--compact' : ''}`}>
                    {matchTargetUnit.letter}
                    {matchTargetUnit.letter.length === 1 ? matchTargetUnit.lower : ''}
                  </span>
                  <span className="orb-sound">
                    <Volume2 size={18} /> {matchTargetUnit.displaySound}
                  </span>
                </button>
                <div className="prompt-bubble">
                  <h4>🎯 哪张图画是 <strong>{matchTargetUnit.letter}</strong> 的好朋友？</h4>
                  <p>点击下面以 <strong>{matchTargetUnit.displaySound}</strong> 发音的图画卡片！</p>
                </div>
              </div>

              <div className="match-cards-grid">
                {matchOptions.map((item) => (
                  <button
                    key={`${round}-${item.id}`}
                    className="match-card"
                    onClick={() => {
                      if (item.phonemeId === matchTargetUnit.id) {
                        speakText(item.word, settings);
                        handleCorrect(item.id);
                      } else {
                        handleWrong();
                      }
                    }}
                  >
                    <WordIllustration id={item.id} size={108} />
                    <span className="match-card-word">{item.word}</span>
                    {settings.showChinese && <span className="match-card-zh">{item.zh}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
