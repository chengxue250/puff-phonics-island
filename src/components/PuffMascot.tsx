import React from 'react';

interface PuffMascotProps {
  mood?: 'happy' | 'excited' | 'listening' | 'speaking';
  size?: number;
  className?: string;
}

/**
 * Puff 泡泡小龙 — friendly 4-6yo companion mascot that cheers, listens, and blows phonics bubbles.
 */
export const PuffMascot: React.FC<PuffMascotProps> = ({
  mood = 'happy',
  size = 84,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className={`puff-mascot puff-mascot--${mood} ${className}`}
      role="img"
      aria-label="泡泡小龙 Puff"
    >
      {/* Floating magic bubbles */}
      <circle cx="116" cy="24" r="7" fill="#93C5FD" opacity="0.7" className="anim-float-slow" />
      <circle cx="126" cy="40" r="4.5" fill="#FDE68A" opacity="0.85" className="anim-float-fast" />
      <circle cx="24" cy="30" r="5" fill="#FBCFE8" opacity="0.8" className="anim-float-slow" />

      {/* Cute little tail */}
      <path d="M 96 102 Q 124 100 126 84 Q 114 82 104 92 Z" fill="#46C296" />
      {/* Little dragon head fins / ears */}
      <circle cx="42" cy="40" r="15" fill="#5FD3A6" />
      <circle cx="42" cy="40" r="8" fill="#FFD166" />
      <circle cx="98" cy="40" r="15" fill="#5FD3A6" />
      <circle cx="98" cy="40" r="8" fill="#FFD166" />
      {/* Top tuft */}
      <path d="M 62 28 Q 70 12 78 28 Z" fill="#FFB085" />

      {/* Round cuddly body */}
      <ellipse cx="70" cy="82" rx="46" ry="44" fill="#5FD3A6" />
      {/* Soft cream belly */}
      <ellipse cx="70" cy="95" rx="28" ry="24" fill="#E8FFF5" />
      <path d="M 52 92 Q 70 98 88 92" stroke="#B7F4DA" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 54 104 Q 70 110 86 104" stroke="#B7F4DA" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Little arms */}
      <ellipse
        cx="26"
        cy={mood === 'excited' ? 68 : 84}
        rx="11"
        ry="8"
        transform={mood === 'excited' ? 'rotate(-30 26 68)' : 'rotate(15 26 84)'}
        fill="#46C296"
      />
      <ellipse
        cx="114"
        cy={mood === 'excited' ? 68 : 84}
        rx="11"
        ry="8"
        transform={mood === 'excited' ? 'rotate(30 114 68)' : 'rotate(-15 114 84)'}
        fill="#46C296"
      />

      {/* Little feet */}
      <ellipse cx="52" cy="124" rx="13" ry="7" fill="#3BAE84" />
      <ellipse cx="88" cy="124" rx="13" ry="7" fill="#3BAE84" />

      {/* Eyes */}
      {mood === 'excited' ? (
        <>
          <path d="M 46 66 Q 54 56 62 66" stroke="#26283B" strokeWidth="4.2" fill="none" strokeLinecap="round" />
          <path d="M 78 66 Q 86 56 94 66" stroke="#26283B" strokeWidth="4.2" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="54" cy="64" r="8" fill="#26283B" />
          <circle cx="86" cy="64" r="8" fill="#26283B" />
          <circle cx="56.5" cy="61.5" r="2.8" fill="#FFFFFF" />
          <circle cx="88.5" cy="61.5" r="2.8" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="39" cy="76" rx="8" ry="5" fill="#FF92A5" opacity="0.65" />
      <ellipse cx="101" cy="76" rx="8" ry="5" fill="#FF92A5" opacity="0.65" />

      {/* Mouth */}
      {mood === 'speaking' ? (
        <ellipse cx="70" cy="80" rx="10" ry="8" fill="#E65A6D" stroke="#B83B4A" strokeWidth="2" />
      ) : mood === 'listening' ? (
        <circle cx="70" cy="79" r="5" fill="#E65A6D" />
      ) : (
        <path d="M 57 76 Q 70 90 83 76" stroke="#B83B4A" strokeWidth="3.5" fill="#FF7C8A" strokeLinecap="round" />
      )}
    </svg>
  );
};
