import React, { useState } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { AppSettings, ChildProgress } from '../types/phonics';
import { STICKER_CATALOG } from '../data/phonicsData';
import { WordIllustration } from './WordIllustration';
import { playSfx, speakText } from '../utils/audioEngine';

interface StickerAlbumProps {
  progress: ChildProgress;
  settings: AppSettings;
  onPlaceSticker: (stickerId: string) => void;
  onClearBoard: () => void;
}

export const StickerAlbum: React.FC<StickerAlbumProps> = ({
  progress,
  settings,
  onPlaceSticker,
  onClearBoard,
}) => {
  const [poppingIdx, setPoppingIdx] = useState<number | null>(null);

  return (
    <div className="sticker-album">
      <div className="sticker-header">
        <div>
          <h2>⭐ 我的魔法贴纸绘本墙</h2>
          <p>学习新口型、点读单词和玩闯关游戏都能解锁可爱贴纸！点一点贴纸放到草地上，点画板里的贴纸还能开口说英语哦！</p>
        </div>
        <div className="sticker-stats-pill">
          <Sparkles size={18} color="#F59E0B" />
          <span>已拥有 {progress.unlockedStickers.length} / {STICKER_CATALOG.length} 张贴纸</span>
        </div>
      </div>

      {/* Scenic Storybook Canvas */}
      <div className="sticker-board">
        <div className="board-sun" />
        <div className="board-cloud board-cloud--1" />
        <div className="board-cloud board-cloud--2" />
        <div className="board-hill board-hill--1" />
        <div className="board-hill board-hill--2" />

        {progress.placedStickers.length === 0 && (
          <div className="board-empty-hint">点下方亮起来的贴纸，把它们贴到魔法草地上吧！</div>
        )}

        {progress.placedStickers.map((item, idx) => (
          <button
            key={`${item.id}-${idx}`}
            className={`placed-sticker ${poppingIdx === idx ? 'anim-jelly' : ''}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            onClick={() => {
              setPoppingIdx(idx);
              playSfx('pop', settings.soundEffects);
              speakText(item.id, settings);
              setTimeout(() => setPoppingIdx(null), 500);
            }}
            title={`点我听 ${item.id}`}
          >
            <WordIllustration id={item.id} size={74} />
            <span className="placed-sticker-label">{item.id}</span>
          </button>
        ))}

        {progress.placedStickers.length > 0 && (
          <button
            className="board-clear-btn"
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              onClearBoard();
            }}
          >
            <Trash2 size={15} /> 清空画板
          </button>
        )}
      </div>

      {/* Sticker Tray */}
      <div className="sticker-tray">
        <h4>🎁 贴纸收藏盒（点击已解锁贴纸放上画板）</h4>
        <div className="sticker-tray-grid">
          {STICKER_CATALOG.map((item) => {
            const unlocked = progress.unlockedStickers.includes(item.id);
            return (
              <button
                key={item.id}
                className={`tray-sticker ${unlocked ? 'unlocked' : 'locked'}`}
                disabled={!unlocked}
                onClick={() => {
                  playSfx('sparkle', settings.soundEffects);
                  speakText(item.id, settings);
                  onPlaceSticker(item.id);
                }}
              >
                <div className="tray-art">
                  <WordIllustration id={item.id} size={64} />
                </div>
                <span className="tray-label">{unlocked ? item.label : '未解锁 🔒'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
