import React, { useState } from 'react';
import { Sparkles, Turtle, Volume2, Zap } from 'lucide-react';
import { AppSettings, PhonemeUnit, WordItem } from '../types/phonics';
import { WordIllustration } from './WordIllustration';
import { playSfx, speakPhonemeAndWord, speakText } from '../utils/audioEngine';

interface WordPictureGalleryProps {
  unit: PhonemeUnit;
  settings: AppSettings;
  tappedWords: string[];
  onToggleSpeed: () => void;
  onWordTapped: (wordId: string) => void;
}

export const WordPictureGallery: React.FC<WordPictureGalleryProps> = ({
  unit,
  settings,
  tappedWords,
  onToggleSpeed,
  onWordTapped,
}) => {
  const [activeWord, setActiveWord] = useState<WordItem>(unit.words[0]);
  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [activeChunkIdx, setActiveChunkIdx] = useState<number | null>(null);

  React.useEffect(() => {
    setActiveWord(unit.words[0]);
    setActiveChunkIdx(null);
  }, [unit.id, unit.words]);

  const handleSelectWord = async (item: WordItem) => {
    setActiveWord(item);
    setBouncingId(item.id);
    playSfx('pop', settings.soundEffects);
    onWordTapped(item.id);
    await speakPhonemeAndWord(unit.id, item.word, settings);
    setTimeout(() => setBouncingId((prev) => (prev === item.id ? null : prev)), 500);
  };

  const handleTapChunk = async (chunk: string, idx: number) => {
    setActiveChunkIdx(idx);
    playSfx('ding', settings.soundEffects);
    await speakText(chunk, settings, { rateOverride: 0.72 });
    setTimeout(() => setActiveChunkIdx((prev) => (prev === idx ? null : prev)), 450);
  };

  const renderHighlightedWord = (item: WordItem) => {
    return item.word.split('').map((ch, idx) => {
      const isHighlight = item.highlightIndices.includes(idx);
      return (
        <span
          key={idx}
          className={isHighlight ? 'highlight-letter' : ''}
          style={isHighlight ? { color: unit.colors.primary } : undefined}
        >
          {ch}
        </span>
      );
    });
  };

  const renderHighlightedPhrase = (text: string, targetStr: string) => {
    if (!targetStr) return text;
    const escaped = targetStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, idx) => {
      const match = part.toLowerCase() === targetStr.toLowerCase();
      return (
        <span
          key={idx}
          style={match ? { color: unit.colors.primary, fontWeight: 900 } : undefined}
        >
          {part}
        </span>
      );
    });
  };

  return (
    <div className="word-gallery">
      {/* Header bar */}
      <div className="gallery-header">
        <div>
          <h3>🎨 绘本单词卡 · 认识 {unit.letter} 的好朋友</h3>
          <p>点一点每张图画卡片，听听 <strong>{unit.displaySound}</strong> 在单词里怎么读！</p>
        </div>
        <button className="speed-pill-btn" onClick={onToggleSpeed}>
          {settings.speechRate === 'slow' ? <Turtle size={18} /> : <Zap size={18} />}
          <span>{settings.speechRate === 'slow' ? '🐢 慢速清晰读' : '🐰 正常语速'}</span>
        </button>
      </div>

      {/* Featured Spotlight Card */}
      <div
        className="spotlight-word-card"
        style={{ background: unit.colors.bg, borderColor: unit.colors.border }}
      >
        <button
          className={`spotlight-art-btn ${bouncingId === activeWord.id ? 'anim-jelly' : ''}`}
          onClick={() => handleSelectWord(activeWord)}
          aria-label={`朗读单词 ${activeWord.word}`}
        >
          <WordIllustration id={activeWord.id} size={156} />
          <span className="tap-hint-badge" style={{ background: unit.colors.primary }}>
            <Volume2 size={15} /> 点我读
          </span>
        </button>

        <div className="spotlight-details">
          <div className="spotlight-word-row">
            <span className="spotlight-word">{renderHighlightedWord(activeWord)}</span>
            {settings.showChinese && <span className="spotlight-zh">{activeWord.zh}</span>}
          </div>

          {/* Tappable phonics chunk bubbles */}
          <div className="chunk-row">
            <span className="chunk-label">点泡泡拆音读：</span>
            <div className="chunk-bubbles">
              {activeWord.chunks.map((chunk, idx) => (
                <button
                  key={`${activeWord.id}-${idx}`}
                  className={`chunk-bubble ${activeChunkIdx === idx ? 'active' : ''}`}
                  style={{
                    borderColor: idx === 0 ? unit.colors.primary : unit.colors.border,
                    background: activeChunkIdx === idx ? unit.colors.primary : '#FFFFFF',
                    color: activeChunkIdx === idx ? '#FFFFFF' : '#1E293B',
                  }}
                  onClick={() => handleTapChunk(chunk, idx)}
                >
                  {chunk}
                </button>
              ))}
            </div>
          </div>

          {/* Phrase button */}
          <button
            className="mini-phrase-btn"
            onClick={() => {
              playSfx('pop', settings.soundEffects);
              speakText(activeWord.phrase, settings);
            }}
          >
            <Volume2 size={18} color={unit.colors.primary} />
            <span className="mini-phrase-en">{activeWord.phrase}</span>
            {settings.showChinese && <span className="mini-phrase-zh">（{activeWord.phraseZh}）</span>}
          </button>
        </div>
      </div>

      {/* 5 Word Cards Grid */}
      <div className="word-cards-grid">
        {unit.words.map((item) => {
          const isSelected = activeWord.id === item.id;
          const isLearned = tappedWords.includes(item.id);
          return (
            <button
              key={item.id}
              className={`word-card ${isSelected ? 'selected' : ''} ${bouncingId === item.id ? 'anim-jelly' : ''}`}
              style={
                isSelected
                  ? { borderColor: unit.colors.primary, boxShadow: `0 8px 22px ${unit.colors.border}` }
                  : undefined
              }
              onClick={() => handleSelectWord(item)}
            >
              {isLearned && (
                <span className="learned-star" title="已听过">
                  ⭐
                </span>
              )}
              <div className="word-card-art">
                <WordIllustration id={item.id} size={96} />
              </div>
              <div className="word-card-text">{renderHighlightedWord(item)}</div>
              {settings.showChinese && <div className="word-card-zh">{item.zh}</div>}
            </button>
          );
        })}
      </div>

      {/* Fun Rhythm Phrases Section */}
      <div className="phrases-section">
        <div className="phrases-header">
          <Sparkles size={20} color={unit.colors.primary} />
          <h4>🎵 趣味短语跟读 · 把单词连起来说！</h4>
        </div>
        <div className="phrases-grid">
          {unit.phrases.map((phrase) => (
            <button
              key={phrase.id}
              className="phrase-card"
              style={{ borderColor: unit.colors.border }}
              onClick={() => {
                playSfx('pop', settings.soundEffects);
                speakText(phrase.text, settings);
              }}
            >
              <div className="phrase-scenes">
                {phrase.sceneWords.map((wId, idx) => (
                  <WordIllustration key={`${phrase.id}-${idx}`} id={wId} size={64} />
                ))}
              </div>
              <div className="phrase-body">
                <div className="phrase-en">{renderHighlightedPhrase(phrase.text, phrase.highlightChar)}</div>
                {settings.showChinese && <div className="phrase-zh">{phrase.zh}</div>}
              </div>
              <span className="phrase-play-circle" style={{ background: unit.colors.primary }}>
                <Volume2 size={18} color="#FFF" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
