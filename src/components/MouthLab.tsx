import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Mic, Play, RotateCcw, Square, Turtle, Volume2 } from 'lucide-react';
import { AppSettings, MouthPhase, PhonemeUnit } from '../types/phonics';
import { FrontMouthSvg, SideXRaySvg } from './MouthDiagrams';
import { playSfx, speakPhoneme } from '../utils/audioEngine';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';

interface MouthLabProps {
  unit: PhonemeUnit;
  settings: AppSettings;
  onPracticeComplete: () => void;
  onRecordedVoice: () => void;
}

export const MouthLab: React.FC<MouthLabProps> = ({
  unit,
  settings,
  onPracticeComplete,
  onRecordedVoice,
}) => {
  const [viewMode, setViewMode] = useState<'both' | 'front' | 'side'>('both');
  const [phase, setPhase] = useState<MouthPhase>('action');
  const [isAnimating, setIsAnimating] = useState(false);
  const [mirrorOn, setMirrorOn] = useState(false);
  const [mirrorError, setMirrorError] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mirrorStreamRef = useRef<MediaStream | null>(null);
  const timersRef = useRef<number[]>([]);

  const recorder = useVoiceRecorder(() => {
    playSfx('sparkle', settings.soundEffects);
    onRecordedVoice();
  });

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    setPhase('action');
    setIsAnimating(false);
    clearTimers();
    recorder.clearRecording();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit.id]);

  // Manage optional Magic Mirror camera
  useEffect(() => {
    let cancelled = false;
    const stopMirror = () => {
      if (mirrorStreamRef.current) {
        mirrorStreamRef.current.getTracks().forEach((t) => t.stop());
        mirrorStreamRef.current = null;
      }
    };

    if (!mirrorOn) {
      stopMirror();
      setMirrorError(null);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMirrorError('当前设备不支持前置摄像头小镜子哦');
      setMirrorOn(false);
      return;
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        mirrorStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMirrorError('需要摄像头权限才能打开魔法小镜子哦');
          setMirrorOn(false);
        }
      });

    return () => {
      cancelled = true;
      stopMirror();
    };
  }, [mirrorOn]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const runMouthAnimation = async (slow: boolean) => {
    clearTimers();
    setIsAnimating(true);
    setPhase('ready');

    const t1 = slow ? 900 : 340;
    const t2 = slow ? 1900 : 820;
    const t3 = slow ? 3000 : 1450;

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('action');
        if (!slow) {
          speakPhoneme(unit.id, settings, false);
        }
      }, t1)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('release');
        if (slow) {
          speakPhoneme(unit.id, settings, true);
        }
      }, t2)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setIsAnimating(false);
        onPracticeComplete();
      }, t3)
    );
  };

  const handleCompare = async () => {
    if (!recorder.audioUrl || isComparing) return;
    setIsComparing(true);
    await runMouthAnimation(false);
    await new Promise((r) => setTimeout(r, 950));
    await recorder.playRecording();
    setIsComparing(false);
  };

  const stepList: Array<{ key: MouthPhase; label: string; desc: string }> = [
    { key: 'ready', label: '① 准备', desc: unit.steps.ready },
    { key: 'action', label: '② 用力', desc: unit.steps.action },
    { key: 'release', label: '③ 发声', desc: unit.steps.release },
  ];

  return (
    <div className="mouth-lab">
      {/* Top Story Hook Banner */}
      <div
        className="story-banner"
        style={{ background: unit.colors.bg, borderColor: unit.colors.border }}
      >
        <div className="story-badge" style={{ background: unit.colors.primary }}>
          <span className={`story-letter ${unit.letter.length >= 4 ? 'story-letter--compact' : ''}`}>
            {unit.letter}
            {unit.letter.length === 1 ? unit.lower : ''}
          </span>
          <span className="story-ipa">{unit.ipa}</span>
        </div>
        <div className="story-text">
          <div className="story-title-row">
            <h3>{unit.titleZh}</h3>
            <span className="pill-tag" style={{ background: unit.colors.soft, color: unit.colors.primary }}>
              {unit.categoryLabel}
            </span>
          </div>
          <p className="story-desc">{unit.mascotStory}</p>
        </div>
        <button
          className="big-sound-btn"
          style={{ background: unit.colors.primary }}
          onClick={() => {
            playSfx('pop', settings.soundEffects);
            runMouthAnimation(false);
          }}
        >
          <Volume2 size={24} />
          <span>{unit.displaySound}</span>
        </button>
      </div>

      {/* View Switcher & Mirror Control */}
      <div className="lab-toolbar">
        <div className="segmented-tabs">
          <button
            className={viewMode === 'both' ? 'active' : ''}
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              setViewMode('both');
            }}
          >
            👀 双视角同屏
          </button>
          <button
            className={viewMode === 'front' ? 'active' : ''}
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              setViewMode('front');
            }}
          >
            👄 正面口型
          </button>
          <button
            className={viewMode === 'side' ? 'active' : ''}
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              setViewMode('side');
            }}
          >
            🔬 侧面舌位
          </button>
        </div>

        <button
          className={`mirror-toggle-btn ${mirrorOn ? 'active' : ''}`}
          onClick={() => {
            playSfx('pop', settings.soundEffects);
            setMirrorOn((v) => !v);
          }}
        >
          {mirrorOn ? <CameraOff size={18} /> : <Camera size={18} />}
          <span>{mirrorOn ? '关闭小镜子' : '🪞 魔法小镜子'}</span>
        </button>
      </div>

      {mirrorError && <div className="soft-alert">{mirrorError}</div>}

      {/* Dual Animated Mouth Stage */}
      <div className={`mouth-stage ${viewMode === 'both' || mirrorOn ? 'mouth-stage--grid' : 'mouth-stage--single'}`}>
        {(viewMode === 'both' || viewMode === 'front') && (
          <div
            className="mouth-card"
            onClick={() => runMouthAnimation(false)}
            role="button"
            tabIndex={0}
          >
            <div className="mouth-card-label">👄 正面口型动图（点我播放）</div>
            <FrontMouthSvg unit={unit} phase={phase} />
          </div>
        )}

        {(viewMode === 'both' || viewMode === 'side') && (
          <div
            className="mouth-card"
            onClick={() => runMouthAnimation(true)}
            role="button"
            tabIndex={0}
          >
            <div className="mouth-card-label">🔬 侧面舌位与气流剖面（点我慢放）</div>
            <SideXRaySvg unit={unit} phase={phase} />
          </div>
        )}

        {mirrorOn && (
          <div className="mouth-card mirror-card">
            <div className="mouth-card-label">🪞 我的魔法小镜子 · 对照口型</div>
            <div className="mirror-video-wrap">
              <video ref={videoRef} autoPlay playsInline muted className="mirror-video" />
              <div className="mirror-guide-ring" />
            </div>
          </div>
        )}
      </div>

      {/* Primary Action Buttons: Play Normal & Slow Motion 3-Step */}
      <div className="lab-action-row">
        <button
          className="cta-btn cta-btn--primary"
          style={{ background: unit.colors.primary }}
          onClick={() => runMouthAnimation(false)}
          disabled={isAnimating}
        >
          <Play size={22} fill="currentColor" />
          <span>{isAnimating ? '正在演示口型...' : '播放发音动图'}</span>
        </button>
        <button
          className="cta-btn cta-btn--secondary"
          onClick={() => runMouthAnimation(true)}
          disabled={isAnimating}
        >
          <Turtle size={22} />
          <span>慢动作 3 步拆解</span>
        </button>
      </div>

      {/* Interactive 3-Step Force Breakdown (tap any step to freeze & inspect mouth!) */}
      <div className="step-breakdown">
        <div className="step-pills">
          {stepList.map((s) => (
            <button
              key={s.key}
              className={`step-pill ${phase === s.key ? 'active' : ''}`}
              style={
                phase === s.key
                  ? { borderColor: unit.colors.primary, background: unit.colors.bg, color: unit.colors.primary }
                  : undefined
              }
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                clearTimers();
                setIsAnimating(false);
                setPhase(s.key);
              }}
            >
              <span className="step-pill-title">{s.label}</span>
              <span className="step-pill-desc">{s.desc}</span>
            </button>
          ))}
        </div>

        {/* How to exert force & body action cues */}
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">💪</span>
            <div>
              <strong>发力小秘诀</strong>
              <p>{unit.effortTip}</p>
            </div>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🖐️</span>
            <div>
              <strong>亲子体感动作</strong>
              <p>{unit.actionCue}</p>
            </div>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🪶</span>
            <div>
              <strong>小手感知测试</strong>
              <p>{unit.featherTestTip}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Record & Compare Studio */}
      <div className="recorder-panel">
        <div className="recorder-header">
          <div>
            <h4>🎤 轮到宝贝啦！跟我大声读一读</h4>
            <p>按下麦克风发出 <strong>{unit.displaySound}</strong>，录完可以回放和标准音对比哦！</p>
          </div>
          <div className="wave-bars" aria-hidden="true">
            {recorder.volumeLevels.map((lvl, idx) => (
              <span
                key={idx}
                className={`wave-bar ${recorder.isRecording ? 'recording' : ''}`}
                style={{
                  height: `${Math.round(lvl * 38)}px`,
                  background: recorder.isRecording ? unit.colors.primary : '#CBD5E1',
                }}
              />
            ))}
          </div>
        </div>

        <div className="recorder-actions">
          {!recorder.isRecording ? (
            <button
              className="rec-btn rec-btn--record"
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                recorder.startRecording();
              }}
            >
              <Mic size={22} />
              <span>{recorder.audioUrl ? '重新录音' : '按这里开始跟读'}</span>
            </button>
          ) : (
            <button className="rec-btn rec-btn--stop" onClick={recorder.stopRecording}>
              <Square size={20} fill="currentColor" />
              <span>正在录音中... 点我完成</span>
            </button>
          )}

          {recorder.audioUrl && !recorder.isRecording && (
            <>
              <button
                className="rec-btn rec-btn--play"
                onClick={() => recorder.playRecording()}
                disabled={recorder.isPlayingBack}
              >
                <Volume2 size={20} />
                <span>{recorder.isPlayingBack ? '正在播放我的声音...' : '🎧 听听我的声音'}</span>
              </button>
              <button
                className="rec-btn rec-btn--compare"
                onClick={handleCompare}
                disabled={isComparing}
              >
                <RotateCcw size={18} />
                <span>{isComparing ? '对比播放中...' : '✨ 标准音 → 我的音'}</span>
              </button>
            </>
          )}
        </div>
        {recorder.error && <div className="soft-alert">{recorder.error}</div>}
      </div>
    </div>
  );
};
