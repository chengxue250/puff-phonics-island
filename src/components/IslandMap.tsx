import React, { useMemo, useState } from 'react';
import { Gamepad2, Sparkles, Star, TrainFront } from 'lucide-react';
import { ChildProgress, IslandGroupId, PhonemeId } from '../types/phonics';
import { BLENDING_WORDS, ISLAND_GROUPS, PHONEME_UNITS } from '../data/phonicsData';
import { getPhonemeStarCount } from '../utils/storage';
import { WordIllustration } from './WordIllustration';
import { PuffMascot } from './PuffMascot';

interface IslandMapProps {
  progress: ChildProgress;
  onSelectPhoneme: (id: PhonemeId) => void;
  onNavigate: (view: 'blending' | 'games' | 'stickers') => void;
}

export const IslandMap: React.FC<IslandMapProps> = ({
  progress,
  onSelectPhoneme,
  onNavigate,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<IslandGroupId | 'all'>('starter');

  const visibleUnits = useMemo(() => {
    if (selectedGroup === 'all') return PHONEME_UNITS;
    return PHONEME_UNITS.filter((u) => u.group === selectedGroup);
  }, [selectedGroup]);

  const activeGroupMeta = ISLAND_GROUPS.find((g) => g.id === selectedGroup);

  return (
    <div className="island-home">
      {/* Welcome Hero Card */}
      <section className="hero-welcome">
        <div className="hero-mascot-wrap">
          <PuffMascot mood="happy" size={108} />
        </div>
        <div className="hero-content">
          <div className="hero-kicker">✨ 4–6 岁儿童全量 44 音素自然拼读启蒙</div>
          <h1>欢迎来到泡泡自然拼读岛！</h1>
          <p>
            完整覆盖英语 <strong>44 个核心音素</strong>（24 个辅音 + 20 个元音）！跟着<strong>动态口型与舌位透视图</strong>学习怎么用力发声、认 180+ 绘本单词，再到<strong>魔法拼读小火车</strong>拼读真正的英语单词！
          </p>
          <div className="hero-quick-actions">
            <button className="quick-card quick-card--train" onClick={() => onNavigate('blending')}>
              <TrainFront size={22} />
              <div>
                <strong>魔法拼读火车</strong>
                <span>拼出 {BLENDING_WORDS.length} 个自然拼读词</span>
              </div>
            </button>
            <button className="quick-card quick-card--games" onClick={() => onNavigate('games')}>
              <Gamepad2 size={22} />
              <div>
                <strong>趣味闯关游戏</strong>
                <span>戳泡泡 · 口型侦探</span>
              </div>
            </button>
            <button className="quick-card quick-card--stickers" onClick={() => onNavigate('stickers')}>
              <Sparkles size={22} />
              <div>
                <strong>贴纸绘本墙</strong>
                <span>已收集 {progress.unlockedStickers.length} 张</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 5-Island Chapter Filter */}
      <section className="island-section">
        <div className="section-heading">
          <h2>🗺️ 五大发音群岛（完整 44 音素地图）</h2>
          <span className="section-sub">
            已练习 {progress.practicedMouths.length} / {PHONEME_UNITS.length} 个音素口型
          </span>
        </div>

        <div className="chapter-bar" role="tablist" aria-label="发音阶段群岛">
          {ISLAND_GROUPS.map((grp) => {
            const countInGroup = PHONEME_UNITS.filter((u) => u.group === grp.id);
            const doneCount = countInGroup.filter((u) =>
              progress.practicedMouths.includes(u.id)
            ).length;
            const isActive = selectedGroup === grp.id;
            return (
              <button
                key={grp.id}
                role="tab"
                aria-selected={isActive}
                className={`chapter-pill ${isActive ? 'active' : ''}`}
                style={
                  isActive
                    ? { background: grp.accent, borderColor: grp.accent, color: '#FFFFFF' }
                    : { background: grp.bg, borderColor: `${grp.accent}55` }
                }
                onClick={() => setSelectedGroup(grp.id)}
              >
                <span className="chapter-pill-title">{grp.title}</span>
                <span className="chapter-pill-meta">
                  {doneCount}/{countInGroup.length}
                </span>
              </button>
            );
          })}
          <button
            role="tab"
            aria-selected={selectedGroup === 'all'}
            className={`chapter-pill ${selectedGroup === 'all' ? 'active' : ''}`}
            style={
              selectedGroup === 'all'
                ? { background: '#2A2740', borderColor: '#2A2740', color: '#FFFFFF' }
                : undefined
            }
            onClick={() => setSelectedGroup('all')}
          >
            <span className="chapter-pill-title">🌍 全部 44 音素</span>
            <span className="chapter-pill-meta">{PHONEME_UNITS.length}</span>
          </button>
        </div>

        {activeGroupMeta && (
          <div className="chapter-desc-strip" style={{ borderColor: `${activeGroupMeta.accent}66` }}>
            <strong>{activeGroupMeta.title}</strong>
            <span>{activeGroupMeta.subtitle}</span>
          </div>
        )}

        <div className="islands-grid">
          {visibleUnits.map((unit) => {
            const wordIds = unit.words.map((w) => w.id);
            const stars = getPhonemeStarCount(progress, unit.id, wordIds);
            const isLongLabel = unit.letter.length >= 4;

            return (
              <button
                key={unit.id}
                className="island-card"
                style={{
                  background: unit.colors.bg,
                  borderColor: unit.colors.border,
                }}
                onClick={() => onSelectPhoneme(unit.id)}
              >
                <div className="island-card-top">
                  <span
                    className="island-order-badge"
                    style={{ background: unit.colors.primary }}
                  >
                    #{unit.islandOrder}
                  </span>
                  <div className="island-stars" aria-label={`已获得 ${stars} 颗星`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        size={16}
                        fill={n <= stars ? '#F59E0B' : 'none'}
                        color={n <= stars ? '#F59E0B' : '#CBD5E1'}
                      />
                    ))}
                  </div>
                </div>

                <div className="island-main-visual">
                  <div className="island-letter-stack">
                    <span
                      className={`island-big-letter ${isLongLabel ? 'island-big-letter--compact' : ''}`}
                      style={{ color: unit.colors.primary }}
                    >
                      {unit.letter}
                      {unit.letter.length === 1 && <small>{unit.lower}</small>}
                    </span>
                    <span className="island-ipa">{unit.ipa}</span>
                  </div>
                  <div className="island-hero-art">
                    <WordIllustration id={unit.heroWordId} size={80} />
                  </div>
                </div>

                <div className="island-card-footer">
                  <strong>{unit.titleZh}</strong>
                  <span className="island-tag" style={{ background: unit.colors.soft, color: unit.colors.primary }}>
                    {unit.categoryLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
