import React, { useEffect, useState } from 'react';
import { Lock, RotateCcw, ShieldCheck, Volume2, X } from 'lucide-react';
import { AppSettings, ChildProgress } from '../types/phonics';
import { ALL_WORDS, BLENDING_WORDS, PHONEME_UNITS } from '../data/phonicsData';
import { getEnglishVoices, speakText } from '../utils/audioEngine';

interface ParentCornerModalProps {
  open: boolean;
  progress: ChildProgress;
  settings: AppSettings;
  onClose: () => void;
  onUpdateSettings: (next: AppSettings) => void;
  onResetProgress: () => void;
}

export const ParentCornerModal: React.FC<ParentCornerModalProps> = ({
  open,
  progress,
  settings,
  onClose,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) {
      setUnlocked(false);
      setAnswer('');
      setConfirmReset(false);
      return;
    }
    const refreshVoices = () => setVoices(getEnglishVoices());
    refreshVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }, [open]);

  if (!open) return null;

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === '7') {
      setUnlocked(true);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="parent-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <ShieldCheck size={22} color="#2BB6A3" />
            <h3>家长护眼与学习中心</h3>
          </div>
          <button className="icon-close-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        {!unlocked ? (
          <form className="parent-gate" onSubmit={handleGateSubmit}>
            <div className="gate-icon">
              <Lock size={28} color="#FF8A3D" />
            </div>
            <h4>家长验证（防止小朋友误触）</h4>
            <p>请算出下面这道简单算术题以进入设置：</p>
            <div className="gate-math">3 + 4 = ?</div>
            <div className="gate-input-row">
              <input
                type="number"
                inputMode="numeric"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="输入答案"
                autoFocus
              />
              <button type="submit" className="cta-btn cta-btn--primary">
                进入
              </button>
            </div>
          </form>
        ) : (
          <div className="parent-body">
            {/* Learning Progress Report */}
            <div className="report-grid">
              <div className="report-tile">
                <strong>{progress.stars}</strong>
                <span>获得小星星</span>
              </div>
              <div className="report-tile">
                <strong>{progress.practicedMouths.length} / {PHONEME_UNITS.length}</strong>
                <span>口型练习单元</span>
              </div>
              <div className="report-tile">
                <strong>{progress.tappedWords.length} / {ALL_WORDS.length}</strong>
                <span>认识绘本单词</span>
              </div>
              <div className="report-tile">
                <strong>{progress.blendedWords.length} / {BLENDING_WORDS.length}</strong>
                <span>自然拼读解锁</span>
              </div>
              <div className="report-tile">
                <strong>{progress.recordingsCount}</strong>
                <span>开口跟读录音</span>
              </div>
              <div className="report-tile">
                <strong>{progress.gamesWon}</strong>
                <span>游戏通关次数</span>
              </div>
            </div>

            {/* Settings Controls */}
            <div className="settings-list">
              <div className="setting-row">
                <div>
                  <strong>朗读语速</strong>
                  <p>4–6 岁初学建议先用慢速清晰模式</p>
                </div>
                <div className="setting-pills">
                  <button
                    className={settings.speechRate === 'slow' ? 'active' : ''}
                    onClick={() => onUpdateSettings({ ...settings, speechRate: 'slow' })}
                  >
                    🐢 慢速清晰
                  </button>
                  <button
                    className={settings.speechRate === 'normal' ? 'active' : ''}
                    onClick={() => onUpdateSettings({ ...settings, speechRate: 'normal' })}
                  >
                    🐰 正常语速
                  </button>
                </div>
              </div>

              <div className="setting-row">
                <div>
                  <strong>中文字义提示</strong>
                  <p>关闭后进入纯英文图画沉浸模式</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.showChinese}
                    onChange={(e) => onUpdateSettings({ ...settings, showChinese: e.target.checked })}
                  />
                  <span>{settings.showChinese ? '已开启' : '纯英文'}</span>
                </label>
              </div>

              <div className="setting-row">
                <div>
                  <strong>趣味交互音效</strong>
                  <p>点击泡泡、拼读火车与通关欢呼音效</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.soundEffects}
                    onChange={(e) => onUpdateSettings({ ...settings, soundEffects: e.target.checked })}
                  />
                  <span>{settings.soundEffects ? '已开启' : '已静音'}</span>
                </label>
              </div>

              <div className="setting-row">
                <div>
                  <strong>护眼休息提醒</strong>
                  <p>到达时间后温柔提醒宝贝远眺休息眼睛</p>
                </div>
                <select
                  value={settings.eyeCareMinutes}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, eyeCareMinutes: Number(e.target.value) })
                  }
                >
                  <option value={10}>每 10 分钟提醒</option>
                  <option value={15}>每 15 分钟提醒（推荐）</option>
                  <option value={20}>每 20 分钟提醒</option>
                  <option value={0}>关闭提醒</option>
                </select>
              </div>

              {voices.length > 0 && (
                <div className="setting-row setting-row--stack">
                  <div>
                    <strong>英语发音音色（调用本机系统语音）</strong>
                    <p>推荐选择美式自然女声（如 Samantha / Google US English）</p>
                  </div>
                  <div className="voice-select-row">
                    <select
                      value={settings.preferredVoiceURI}
                      onChange={(e) =>
                        onUpdateSettings({ ...settings, preferredVoiceURI: e.target.value })
                      }
                    >
                      <option value="">自动选择最佳美式英语发音</option>
                      {voices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="test-voice-btn"
                      onClick={() => speakText('Hello! A red apple and a happy cat!', settings)}
                    >
                      <Volume2 size={16} /> 试听
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="parent-footer">
              {!confirmReset ? (
                <button className="danger-link-btn" onClick={() => setConfirmReset(true)}>
                  <RotateCcw size={15} /> 重置学习进度
                </button>
              ) : (
                <div className="confirm-reset-row">
                  <span>确定清空星星和贴纸记录吗？</span>
                  <button
                    className="danger-confirm-btn"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                  >
                    确认重置
                  </button>
                  <button className="cancel-btn" onClick={() => setConfirmReset(false)}>
                    取消
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
