import React from 'react';
import { renderIllustrationPart1 } from './illustrations/IllustrationsPart1';
import { renderIllustrationPart2 } from './illustrations/IllustrationsPart2';
import { renderIllustrationPart3 } from './illustrations/IllustrationsPart3';
import { renderIllustrationPart4 } from './illustrations/IllustrationsPart4';
import { renderIllustrationPart5 } from './illustrations/IllustrationsPart5';

interface WordIllustrationProps {
  id: string;
  size?: number;
  className?: string;
}

export const WordIllustration: React.FC<WordIllustrationProps> = ({
  id,
  size = 120,
  className = '',
}) => {
  const artwork =
    renderIllustrationPart1(id) ??
    renderIllustrationPart2(id) ??
    renderIllustrationPart3(id) ??
    renderIllustrationPart4(id) ??
    renderIllustrationPart5(id);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className={`word-illustration ${className}`}
      role="img"
      aria-label={id}
    >
      {artwork ?? (
        <>
          <rect width="160" height="160" rx="28" fill="#FEF3C7" />
          <circle cx="80" cy="80" r="42" fill="#FDE047" />
          <text x="80" y="92" textAnchor="middle" fontSize="36" fontWeight="900" fill="#B45309">
            {id.slice(0, 1).toUpperCase()}
          </text>
        </>
      )}
    </svg>
  );
};
