import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Gamepad2,
  Home,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
} from 'lucide-react';
import { AppSettings, ChildProgress, PhonemeId } from './types/phonics';
import { ISLAND_GROUPS, PHONEME_MAP, PHONEME_UNITS } from './data/phonicsData';
import {
  addUnique,
  DEFAULT_PROGRESS,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
} from './utils/storage';
import { playSfx } from './utils/audioEngine';
import { IslandMap } from './components/IslandMap';
import { MouthLab } from './components/MouthLab';
import { WordPictureGallery } from './components/WordPictureGallery';
import { BlendingTrain } from './components/BlendingTrain';
import { MiniGames } from './components/MiniGames';
import { StickerAlbum } from './components/StickerAlbum';
import { ParentCornerModal } from './components/ParentCornerModal';
import { PuffMascot } from './components/PuffMascot';

type AppView = 'home' | 'unit' | 'blending' | 'games' | 'stickers';
type UnitTab = 'mouth' | 'words';

export const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [activePhonemeId, setActivePhonemeId] = useState<PhonemeId>('s');
  const [unitTab, setUnitTab] = useState<UnitTab>('mouth');
  const [progress, setProgress] = useState<ChildProgress>(() => loadProgress());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [parentOpen, setParentOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [eyeCareAlert, setEyeCareAlert] = useState(false);

  const activeUnit = PHONEME_MAP[activePhonemeId] || PHONEME_UNITS[0];

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Eye-care gentle reminder timer
  useEffect(() => {
    if (!settings.eyeCareMinutes || settings.eyeCareMinutes <= 0) return;
    const ms = settings.eyeCareMinutes * 60 * 1000;
    const timer = window.setInterval(() => {
      setEyeCareAlert(true);
    }, ms);
    return () => window.clearInterval(timer);
  }, [settings.eyeCareMinutes]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleOpenPhoneme = (id: PhonemeId) => {
    playSfx('pop', settings.soundEffects);
    setActivePhonemeId(id);
    setUnitTab('mouth');
    setView('unit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeMouthComplete = (id: PhonemeId) => {
    const unit = PHONEME_MAP[id];
    setProgress((prev) => {
      const already = prev.practicedMouths.includes(id);
      const nextPracticed = addUnique(prev.practicedMouths, id);
      const nextStickers = unit ? addUnique(prev.unlockedStickers, unit.heroWordId) : prev.unlockedStickers;
      if (!already) {
        showToast(`⭐ 真棒！学会了 ${unit.letter} 的口型，解锁新贴纸！`);
      }
      return {
        ...prev,
        stars: already ? prev.stars : prev.stars + 1,
        practicedMouths: nextPracticed,
        unlockedStickers: nextStickers,
      };
    });
  };

  const handleWordTapped = (wordId: string) => {
    setProgress((prev) => {
      const isNew = !prev.tappedWords.includes(wordId);
      const nextWords = addUnique(prev.tappedWords, wordId);
      const nextStickers = addUnique(prev.unlockedStickers, wordId);
      const unitWords = activeUnit.words.map((w) => w.id);
      const learnedCountInUnit = unitWords.filter((w) => nextWords.includes(w)).length;
      const unitCompleted =
        learnedCountInUnit >= 3 && prev.practicedMouths.includes(activeUnit.id);
      const nextCompleted = unitCompleted
        ? addUnique(prev.completedPhonemes, activeUnit.id)
        : prev.completedPhonemes;

      if (isNew) {
        showToast(`🌟 认识新单词 ${wordId}！获得 1 颗小星星`);
      }

      return {
        ...prev,
        stars: isNew ? prev.stars + 1 : prev.stars,
        tappedWords: nextWords,
        unlockedStickers: nextStickers,
        completedPhonemes: nextCompleted,
      };
    });
  };

  const handleRecordedVoice = () => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + 1,
      recordingsCount: prev.recordingsCount + 1,
    }));
    showToast('🎤 勇敢开口大声读！奖励 1 颗小星星 ⭐');
  };

  const handleWordBlended = (word: string) => {
    setProgress((prev) => {
      const isNew = !prev.blendedWords.includes(word);
      if (isNew) {
        showToast(`🚂 太厉害了！自己拼出了单词 ${word}！+2 星星`);
      }
      return {
        ...prev,
        stars: isNew ? prev.stars + 2 : prev.stars,
        blendedWords: addUnique(prev.blendedWords, word),
      };
    });
  };

  const handleGameWin = (stickerId?: string) => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + 3,
      gamesWon: prev.gamesWon + 1,
      unlockedStickers: stickerId
        ? addUnique(prev.unlockedStickers, stickerId)
        : prev.unlockedStickers,
    }));
    showToast('🏆 闯关大成功！奖励 3 颗闪亮星星与新贴纸！');
  };

  const handlePlaceSticker = (stickerId: string) => {
    setProgress((prev) => {
      const nextX = 12 + Math.floor(Math.random() * 72);
      const nextY = 16 + Math.floor(Math.random() * 58);
      return {
        ...prev,
        placedStickers: [...prev.placedStickers.slice(-14), { id: stickerId, x: nextX, y: nextY }],
      };
    });
  };

  const handleClearBoard = () => {
    setProgress((prev) => ({ ...prev, placedStickers: [] }));
  };

  return (
    <div className="app-shell">
      {/* Top Kid-Friendly Navigation Bar */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <button
            className="brand-btn"
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              setView('home');
            }}
          >
            <span className="brand-logo-dot">🫧</span>
            <span className="brand-title">泡泡自然拼读岛</span>
          </button>

          <nav className="main-nav-pills" aria-label="主导航">
            <button
              className={`nav-pill ${view === 'home' ? 'active' : ''}`}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                setView('home');
              }}
            >
              <Home size={18} />
              <span>小岛地图</span>
            </button>
            <button
              className={`nav-pill ${view === 'unit' ? 'active' : ''}`}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                setView('unit');
              }}
            >
              <BookOpen size={18} />
              <span>口型与词卡</span>
            </button>
            <button
              className={`nav-pill ${view === 'blending' ? 'active' : ''}`}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                setView('blending');
              }}
            >
              <TrainFront size={18} />
              <span>拼读火车</span>
            </button>
            <button
              className={`nav-pill ${view === 'games' ? 'active' : ''}`}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                setView('games');
              }}
            >
              <Gamepad2 size={18} />
              <span>趣味游戏</span>
            </button>
            <button
              className={`nav-pill ${view === 'stickers' ? 'active' : ''}`}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                setView('stickers');
              }}
            >
              <Sparkles size={18} />
              <span>贴纸墙</span>
            </button>
          </nav>

          <div className="top-right-tools">
            <button
              className="star-counter-pill"
              onClick={() => {
                playSfx('sparkle', settings.soundEffects);
                setView('stickers');
              }}
              title="查看我的贴纸墙"
            >
              <Star size={18} fill="#F59E0B" color="#F59E0B" />
              <span>{progress.stars}</span>
            </button>
            <button
              className="parent-btn"
              onClick={() => setParentOpen(true)}
              title="家长护眼设置"
            >
              <ShieldCheck size={18} />
              <span>家长</span>
            </button>
          </div>
        </div>
      </header>

      {/* Reward Toast */}
      {toast && (
        <div className="reward-toast" role="status">
          {toast}
        </div>
      )}

      {/* Gentle Eye-Care Reminder Overlay */}
      {eyeCareAlert && (
        <div className="modal-backdrop">
          <div className="eyecare-modal">
            <PuffMascot mood="happy" size={110} />
            <h3>👀 小眼睛休息时间到啦！</h3>
            <p>
              已经认真学习 {settings.eyeCareMinutes} 分钟啦！和泡泡龙一起看看窗外绿绿的树、眨眨眼睛休息 1 分钟吧！
            </p>
            <button
              className="cta-btn cta-btn--primary"
              onClick={() => setEyeCareAlert(false)}
            >
              休息好啦，继续出发！
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="main-stage">
        {view === 'home' && (
          <IslandMap
            progress={progress}
            onSelectPhoneme={handleOpenPhoneme}
            onNavigate={(next) => {
              playSfx('pop', settings.soundEffects);
              setView(next);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'unit' && (
          <div className="unit-studio">
            {/* Chapter + Phoneme Switcher Ribbon (clean for all 44 phonemes) */}
            <div className="unit-chapter-switcher">
              <button
                className="back-map-btn"
                onClick={() => {
                  playSfx('pop', settings.soundEffects);
                  setView('home');
                }}
              >
                <ArrowLeft size={18} />
                <span>回地图</span>
              </button>

              <div className="mini-chapter-pills">
                {ISLAND_GROUPS.map((grp) => {
                  const isCurrentGroup = activeUnit.group === grp.id;
                  const firstInGroup = PHONEME_UNITS.find((u) => u.group === grp.id);
                  return (
                    <button
                      key={grp.id}
                      className={`mini-chapter-pill ${isCurrentGroup ? 'active' : ''}`}
                      style={
                        isCurrentGroup
                          ? { background: grp.accent, borderColor: grp.accent, color: '#FFFFFF' }
                          : undefined
                      }
                      onClick={() => {
                        playSfx('pop', settings.soundEffects);
                        if (firstInGroup) setActivePhonemeId(firstInGroup.id);
                      }}
                    >
                      {grp.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="unit-ribbon">
              <div className="phoneme-switcher" role="tablist" aria-label="选择本岛发音音素">
                {PHONEME_UNITS.filter((u) => u.group === activeUnit.group).map((u) => {
                  const isActive = u.id === activeUnit.id;
                  return (
                    <button
                      key={u.id}
                      role="tab"
                      aria-selected={isActive}
                      className={`phoneme-chip ${isActive ? 'active' : ''}`}
                      style={
                        isActive
                          ? {
                              background: u.colors.primary,
                              borderColor: u.colors.primary,
                              color: '#FFFFFF',
                            }
                          : { background: u.colors.bg, borderColor: u.colors.border, color: u.colors.primary }
                      }
                      onClick={() => {
                        playSfx('pop', settings.soundEffects);
                        setActivePhonemeId(u.id);
                      }}
                    >
                      <span>{u.letter}</span>
                      <small className="chip-ipa">{u.ipa}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2 Big Learning Mode Tabs inside the Phoneme Unit */}
            <div className="unit-mode-tabs">
              <button
                className={`unit-mode-tab ${unitTab === 'mouth' ? 'active' : ''}`}
                style={
                  unitTab === 'mouth'
                    ? { background: activeUnit.colors.primary, color: '#FFFFFF' }
                    : undefined
                }
                onClick={() => {
                  playSfx('pop', settings.soundEffects);
                  setUnitTab('mouth');
                }}
              >
                👄 第一步：看口型 · 练发力
              </button>
              <button
                className={`unit-mode-tab ${unitTab === 'words' ? 'active' : ''}`}
                style={
                  unitTab === 'words'
                    ? { background: activeUnit.colors.primary, color: '#FFFFFF' }
                    : undefined
                }
                onClick={() => {
                  playSfx('pop', settings.soundEffects);
                  setUnitTab('words');
                }}
              >
                🎨 第二步：绘本单词与短语（{activeUnit.words.length}词 + {activeUnit.phrases.length}短语）
              </button>
            </div>

            {unitTab === 'mouth' ? (
              <MouthLab
                unit={activeUnit}
                settings={settings}
                onPracticeComplete={() => handlePracticeMouthComplete(activeUnit.id)}
                onRecordedVoice={handleRecordedVoice}
              />
            ) : (
              <WordPictureGallery
                unit={activeUnit}
                settings={settings}
                tappedWords={progress.tappedWords}
                onToggleSpeed={() => {
                  playSfx('pop', settings.soundEffects);
                  setSettings((prev) => ({
                    ...prev,
                    speechRate: prev.speechRate === 'slow' ? 'normal' : 'slow',
                  }));
                }}
                onWordTapped={handleWordTapped}
              />
            )}

            {/* Next Step Encouragement Bar */}
            <div className="unit-next-bar">
              {unitTab === 'mouth' ? (
                <button
                  className="cta-btn cta-btn--next"
                  onClick={() => {
                    playSfx('sparkle', settings.soundEffects);
                    setUnitTab('words');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  去认识 {activeUnit.letter} 的 {activeUnit.words.length} 张绘本单词卡 →
                </button>
              ) : (
                <button
                  className="cta-btn cta-btn--next"
                  onClick={() => {
                    playSfx('train', settings.soundEffects);
                    setView('blending');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  🚂 去魔法拼读火车，把字母拼成单词！ →
                </button>
              )}
            </div>
          </div>
        )}

        {view === 'blending' && (
          <BlendingTrain
            settings={settings}
            blendedWords={progress.blendedWords}
            onWordBlended={handleWordBlended}
          />
        )}

        {view === 'games' && (
          <MiniGames settings={settings} onGameWin={handleGameWin} />
        )}

        {view === 'stickers' && (
          <StickerAlbum
            progress={progress}
            settings={settings}
            onPlaceSticker={handlePlaceSticker}
            onClearBoard={handleClearBoard}
          />
        )}
      </main>

      {/* Parent Corner Modal */}
      <ParentCornerModal
        open={parentOpen}
        progress={progress}
        settings={settings}
        onClose={() => setParentOpen(false)}
        onUpdateSettings={setSettings}
        onResetProgress={() => {
          setProgress(DEFAULT_PROGRESS);
          showToast('学习记录已重置，可以重新开始探险啦！');
        }}
      />
    </div>
  );
};

export default App;
