import React from 'react';
import { MouthPhase, MouthPhaseSpec, PhonemeUnit } from '../types/phonics';

interface MouthDiagramProps {
  unit: PhonemeUnit;
  phase: MouthPhase;
  compact?: boolean;
  showLabels?: boolean;
}

const IDLE_SPEC: MouthPhaseSpec = {
  mouthWidth: 0.62,
  mouthOpen: 0.14,
  lipRound: 0,
  smile: 0.35,
  upperTeeth: 0.45,
  lowerTeeth: 0.15,
  tonguePose: 'low',
  airflowLevel: 0,
  nasalLevel: 0,
  voiceLevel: 0,
};

export function getActiveSpec(unit: PhonemeUnit, phase: MouthPhase): MouthPhaseSpec {
  if (phase === 'idle') return IDLE_SPEC;
  return unit.mouth[phase];
}

/**
 * Front-facing cute animated mouth & lip shape diagram with airflow feather,
 * nasal resonance rings, cheek puffing, teeth-on-lip (/f/,/v/), interdental tongue (/θ/,/ð/),
 * rounded pucker (/w/,/ʃ/,/uː/), and vocal bell cue.
 */
export const FrontMouthSvg: React.FC<MouthDiagramProps> = ({
  unit,
  phase,
  compact = false,
  showLabels = true,
}) => {
  const spec = getActiveSpec(unit, phase);
  const cx = 140;
  const cy = 128;

  const halfW = 22 + spec.mouthWidth * 38 * (1 - spec.lipRound * 0.42);
  const halfH = Math.max(2, spec.mouthOpen * 34);
  const cornerLift = spec.smile * 10;
  const upperLipArch = 8 + spec.lipRound * 7;
  const lowerLipDip = halfH + 8 + spec.lipRound * 5;
  const cheekScale = 1 + (spec.cheekPuff ?? 0) * 0.32;
  const isClosed = spec.mouthOpen <= 0.03;

  const cavityPath = isClosed
    ? `M ${cx - halfW} ${cy - cornerLift} Q ${cx} ${cy + 2} ${cx + halfW} ${cy - cornerLift} Q ${cx} ${cy + 2} ${cx - halfW} ${cy - cornerLift} Z`
    : `M ${cx - halfW} ${cy - cornerLift} Q ${cx} ${cy - halfH * 0.65} ${cx + halfW} ${cy - cornerLift} Q ${cx} ${cy + halfH * 1.15} ${cx - halfW} ${cy - cornerLift} Z`;

  const upperLipPath = `M ${cx - halfW - 6} ${cy - cornerLift + 1}
    Q ${cx - halfW * 0.45} ${cy - halfH * 0.65 - upperLipArch} ${cx} ${cy - halfH * 0.55 - upperLipArch * 0.45}
    Q ${cx + halfW * 0.45} ${cy - halfH * 0.65 - upperLipArch} ${cx + halfW + 6} ${cy - cornerLift + 1}
    Q ${cx} ${cy - halfH * 0.55} ${cx - halfW - 6} ${cy - cornerLift + 1} Z`;

  const lowerLipYOffset = spec.biteLowerLip ? -4 : 0;
  const lowerLipPath = `M ${cx - halfW - 5} ${cy - cornerLift + 1}
    Q ${cx} ${cy + halfH * 1.05 + lowerLipYOffset} ${cx + halfW + 5} ${cy - cornerLift + 1}
    Q ${cx} ${cy + lowerLipDip + lowerLipYOffset + 6} ${cx - halfW - 5} ${cy - cornerLift + 1} Z`;

  const airflowActive = spec.airflowLevel > 0.2;
  const nasalActive = spec.nasalLevel > 0.25;
  const voiceActive = spec.voiceLevel > 0.3;

  return (
    <svg
      viewBox="0 0 280 220"
      className={`mouth-svg ${compact ? 'mouth-svg--compact' : ''}`}
      role="img"
      aria-label={`音素 ${unit.letter} 正面口型示意图`}
    >
      <defs>
        <radialGradient id={`face-${unit.id}`} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#FFE9D6" />
          <stop offset="100%" stopColor="#FFD2B0" />
        </radialGradient>
        <linearGradient id={`cavity-${unit.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A1F2B" />
          <stop offset="100%" stopColor="#B83B4A" />
        </linearGradient>
        <clipPath id={`mouth-clip-${unit.id}-${compact ? 'c' : 'f'}`}>
          <path d={cavityPath} />
        </clipPath>
      </defs>

      <rect x="6" y="6" width="268" height="208" rx="28" fill={unit.colors.bg} stroke={unit.colors.border} strokeWidth="2.5" />
      <ellipse cx={cx} cy="116" rx="94" ry="84" fill={`url(#face-${unit.id})`} />
      <path d="M 112 184 Q 140 194 168 184" stroke="#E9B28D" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.6" />

      {/* Cheeks */}
      <g
        style={{
          transformOrigin: '78px 118px',
          transform: `scale(${cheekScale})`,
          transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <ellipse cx="74" cy="118" rx="20" ry="14" fill="#FF92A5" opacity={0.45 + (spec.cheekPuff ?? 0) * 0.4} />
        {(spec.cheekPuff ?? 0) > 0.4 && (
          <path d="M 60 112 Q 54 118 60 126" stroke="#E87A90" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}
      </g>
      <g
        style={{
          transformOrigin: '202px 118px',
          transform: `scale(${cheekScale})`,
          transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <ellipse cx="206" cy="118" rx="20" ry="14" fill="#FF92A5" opacity={0.45 + (spec.cheekPuff ?? 0) * 0.4} />
        {(spec.cheekPuff ?? 0) > 0.4 && (
          <path d="M 220 112 Q 226 118 220 126" stroke="#E87A90" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}
      </g>

      {/* Friendly Eyes */}
      <g opacity="0.92">
        <path d="M 90 54 Q 100 44 110 54" stroke="#3D314A" strokeWidth="4.2" fill="none" strokeLinecap="round" />
        <path d="M 170 54 Q 180 44 190 54" stroke="#3D314A" strokeWidth="4.2" fill="none" strokeLinecap="round" />
      </g>

      {/* Nose + Nasal resonance rings */}
      <g className={nasalActive ? 'anim-nasal-buzz' : ''}>
        {nasalActive && (
          <>
            <circle cx={cx} cy="80" r="18" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.75" className="anim-ripple" />
            <circle cx={cx} cy="80" r="28" fill="none" stroke="#FBBF24" strokeWidth="2.2" opacity="0.55" className="anim-ripple-delay" />
            <text x={cx + 26} y="74" fontSize="13" fontWeight="800" fill="#D97706">嗡~</text>
          </>
        )}
        <path
          d={`M ${cx - 9} 82 Q ${cx} 92 ${cx + 9} 82`}
          stroke="#D68E68"
          strokeWidth="3.5"
          fill={nasalActive ? '#FDE68A' : '#FFCCA8'}
          strokeLinecap="round"
        />
      </g>

      {/* Mouth Cavity */}
      <path d={cavityPath} fill={`url(#cavity-${unit.id})`} style={{ transition: 'd 260ms ease' }} />

      {!isClosed && (
        <g clipPath={`url(#mouth-clip-${unit.id}-${compact ? 'c' : 'f'})`}>
          <ellipse
            cx={cx}
            cy={
              spec.tonguePose === 'ridge' || spec.tonguePose === 'retroflex'
                ? cy - halfH * 0.1
                : spec.tonguePose === 'nearRidge' || spec.tonguePose === 'mid' || spec.tonguePose === 'highFront'
                ? cy + halfH * 0.4
                : cy + halfH * 0.85
            }
            rx={halfW * 0.72}
            ry={16}
            fill="#FF7B89"
            style={{ transition: 'cy 260ms ease' }}
          />
          {spec.upperTeeth > 0.1 && !spec.biteLowerLip && (
            <rect
              x={cx - halfW * 0.68}
              y={cy - halfH * 0.72}
              width={halfW * 1.36}
              height={8 + spec.upperTeeth * 7}
              rx="5"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.2"
            />
          )}
          {spec.lowerTeeth > 0.1 && !spec.biteLowerLip && (
            <rect
              x={cx - halfW * 0.62}
              y={cy + halfH * 0.52}
              width={halfW * 1.24}
              height={7 + spec.lowerTeeth * 6}
              rx="4"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.2"
            />
          )}
        </g>
      )}

      {/* Lower lip */}
      <path d={lowerLipPath} fill="#F26B7A" stroke="#D1495B" strokeWidth="1.8" style={{ transition: 'd 260ms ease' }} />
      <ellipse cx={cx} cy={cy + lowerLipDip + lowerLipYOffset - 1} rx={halfW * 0.35} ry="2.8" fill="#FFAEB7" opacity="0.65" />

      {/* Bunny Upper Teeth resting on lower lip (/f/, /v/) */}
      {spec.biteLowerLip && (
        <g className="anim-soft-pop">
          <rect x={cx - 17} y={cy - 4} width="16" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x={cx + 1} y={cy - 4} width="16" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        </g>
      )}

      {/* Interdental Tongue Tip peeking between upper & lower teeth (/θ/, /ð/) */}
      {spec.tongueOut && (
        <g>
          <rect x={cx - 22} y={cy - 10} width="44" height="11" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <path
            d={`M ${cx - 18} ${cy + 1} Q ${cx} ${cy + 18} ${cx + 18} ${cy + 1} Z`}
            fill="#FF7B89"
            stroke="#D1495B"
            strokeWidth="1.8"
          />
          <line x1={cx} y1={cy + 2} x2={cx} y2={cy + 11} stroke="#E04F5F" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {/* Upper lip */}
      <path d={upperLipPath} fill="#F77B89" stroke="#D1495B" strokeWidth="1.8" style={{ transition: 'd 260ms ease' }} />

      {/* Closed seam */}
      {isClosed && (
        <path
          d={`M ${cx - halfW} ${cy - cornerLift + 1} Q ${cx} ${cy + 3} ${cx + halfW} ${cy - cornerLift + 1}`}
          stroke="#B53848"
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Lip rounding sparkle hint */}
      {spec.lipRound > 0.65 && phase !== 'idle' && (
        <circle cx={cx} cy={cy} r={halfW + 10} fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 5" opacity="0.65" />
      )}

      {/* Airflow Puffs */}
      {airflowActive && (
        <g className={unit.airflowType === 'burst' ? 'anim-air-burst' : 'anim-air-stream'}>
          <path
            d={`M ${cx - 12} ${cy + 28} Q ${cx - 20} ${cy + 44} ${cx - 32} ${cy + 50}`}
            stroke={voiceActive ? '#F59E0B' : '#38BDF8'}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="6 5"
          />
          <path
            d={`M ${cx} ${cy + 30} Q ${cx} ${cy + 48} ${cx} ${cy + 58}`}
            stroke={voiceActive ? '#D97706' : '#0EA5E9'}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="7 5"
          />
          <path
            d={`M ${cx + 12} ${cy + 28} Q ${cx + 22} ${cy + 44} ${cx + 34} ${cy + 50}`}
            stroke={voiceActive ? '#F59E0B' : '#38BDF8'}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="6 5"
          />
          {unit.airflowType === 'burst' && (
            <>
              <circle cx={cx - 22} cy={cy + 46} r="5.5" fill="#BAE6FD" opacity="0.9" />
              <circle cx={cx + 24} cy={cy + 44} r="6.5" fill="#7DD3FC" opacity="0.85" />
            </>
          )}
        </g>
      )}

      {showLabels && (
        <g transform="translate(18, 174)">
          <rect
            x="0"
            y="0"
            width="86"
            height="28"
            rx="14"
            fill={voiceActive ? '#FEF3C7' : '#F1F5F9'}
            stroke={voiceActive ? '#F59E0B' : '#CBD5E1'}
            strokeWidth="1.8"
          />
          <text x="11" y="18.5" fontSize="12" fontWeight="800" fill={voiceActive ? '#B45309' : '#64748B'}>
            {voiceActive ? '🔔 喉咙响' : '🤫 只吹气'}
          </text>
        </g>
      )}

      {showLabels && (
        <g transform="translate(188, 166)">
          <g className={airflowActive ? (unit.airflowType === 'burst' ? 'anim-feather-pop' : 'anim-feather-sway') : ''}>
            <path d="M 16 32 Q 36 22 52 6 Q 46 24 24 34 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 10 36 L 48 10" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <text x="20" y="44" fontSize="10.5" fontWeight="700" fill="#0369A1">
            {airflowActive ? '气流吹动!' : '小羽毛'}
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Side Cross-Section Diagram supporting all 8 tongue articulation poses
 * including interdental (/θ/,/ð/), retroflex (/r/,/er/,/ar/,/or/), and highFront (/iː/,/j/).
 */
export const SideXRaySvg: React.FC<MouthDiagramProps> = ({ unit, phase, showLabels = true }) => {
  const spec = getActiveSpec(unit, phase);

  const jawDrop = spec.mouthOpen * 26;
  const airflowActive = spec.airflowLevel > 0.2;
  const nasalActive = spec.nasalLevel > 0.25;
  const voiceActive = spec.voiceLevel > 0.3;

  let tonguePath = `M 88 150 Q 124 142 158 144 Q 178 144 180 156 Q 152 168 102 168 Z`;
  let contactDot: { cx: number; cy: number } | null = null;

  if (spec.tonguePose === 'low') {
    tonguePath = `M 88 152 Q 122 146 156 ${146 + jawDrop * 0.45} Q 176 ${148 + jawDrop * 0.45} 174 ${160 + jawDrop * 0.35} Q 140 ${172 + jawDrop * 0.3} 100 168 Z`;
  } else if (spec.tonguePose === 'mid') {
    tonguePath = `M 88 150 Q 126 124 162 134 Q 178 138 174 152 Q 142 166 100 166 Z`;
  } else if (spec.tonguePose === 'highFront') {
    tonguePath = `M 88 148 Q 130 110 168 122 Q 182 128 176 144 Q 144 164 100 166 Z`;
  } else if (spec.tonguePose === 'nearRidge') {
    tonguePath = `M 88 150 Q 126 126 168 117 Q 180 116 176 130 Q 146 162 100 166 Z`;
    contactDot = { cx: 176, cy: 112 };
  } else if (spec.tonguePose === 'ridge') {
    tonguePath = `M 88 150 Q 126 128 172 106 Q 182 104 176 124 Q 148 162 100 166 Z`;
    contactDot = { cx: 176, cy: 105 };
  } else if (spec.tonguePose === 'backUp') {
    tonguePath = `M 88 148 Q 112 96 144 128 Q 168 142 174 152 Q 142 166 100 166 Z`;
    contactDot = { cx: 118, cy: 103 };
  } else if (spec.tonguePose === 'interdental') {
    // Tongue tip gently sticking right between upper and lower front teeth!
    tonguePath = `M 88 150 Q 136 132 198 127 Q 204 130 194 137 Q 152 158 100 166 Z`;
    contactDot = { cx: 194, cy: 128 };
  } else if (spec.tonguePose === 'retroflex') {
    // Tongue tip curled gently back & up in the middle of the mouth (for /r/ and r-controlled vowels)
    tonguePath = `M 88 150 Q 120 132 152 114 Q 164 108 158 128 Q 146 156 100 166 Z`;
    contactDot = { cx: 156, cy: 114 };
  }

  const lowerLipY = spec.biteLowerLip ? 127 : 131 + jawDrop;
  const upperLipY = spec.lipRound > 0.5 ? 114 : 117;
  const lipProtrude = spec.lipRound * 10;

  return (
    <svg
      viewBox="0 0 280 220"
      className="mouth-svg"
      role="img"
      aria-label={`音素 ${unit.letter} 侧面舌位与气流剖面图`}
    >
      <defs>
        <linearGradient id={`xray-bg-${unit.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFF" />
          <stop offset="100%" stopColor={unit.colors.bg} />
        </linearGradient>
      </defs>

      <rect x="6" y="6" width="268" height="208" rx="28" fill={`url(#xray-bg-${unit.id})`} stroke={unit.colors.border} strokeWidth="2.5" />

      <path
        d={`M 44 212 L 44 158 C 44 62, 102 22, 166 26 C 194 28, 206 54, 210 74 L 226 94 C 231 100, 224 108, 212 108 L ${208 + lipProtrude} ${upperLipY} L ${202 + lipProtrude} ${lowerLipY} C 208 ${lowerLipY + 18}, 202 ${lowerLipY + 38}, 182 ${lowerLipY + 42} L 136 ${lowerLipY + 44} L 132 212 Z`}
        fill="#FFE2C8"
        stroke="#EAB088"
        strokeWidth="2.5"
      />

      <circle cx="176" cy="64" r="4.5" fill="#3D314A" />
      <circle cx="177.5" cy="62.5" r="1.5" fill="#FFFFFF" />

      {/* Nasal Cavity */}
      <path
        d="M 96 106 C 102 68, 152 68, 198 94 C 194 102, 158 96, 114 108 Z"
        fill={nasalActive ? '#FDE68A' : '#E2E8F0'}
        stroke={nasalActive ? '#F59E0B' : '#CBD5E1'}
        strokeWidth="2"
      />

      {/* Oral Cavity */}
      <path
        d={`M 74 206 L 74 128 C 74 96, 134 94, 184 104 L 198 ${upperLipY + 4} L 196 ${lowerLipY - 2} L 146 ${lowerLipY + 26} L 104 176 L 104 206 Z`}
        fill="#9B2C3B"
        opacity="0.92"
      />

      <path d="M 104 104 Q 148 94 182 105 Q 190 108 190 116" stroke="#F9A8B4" strokeWidth="6" fill="none" strokeLinecap="round" />

      <rect x="184" y="112" width="10" height="15" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <rect
        x={spec.biteLowerLip ? 178 : 182}
        y={lowerLipY - 12}
        width="9"
        height="13"
        rx="3"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.2"
      />

      <ellipse cx={202 + lipProtrude} cy={upperLipY + 4} rx="8" ry="6" fill="#F26B7A" />
      <ellipse cx={spec.biteLowerLip ? 192 : 200 + lipProtrude} cy={lowerLipY} rx="8.5" ry="6.5" fill="#F26B7A" />

      {/* Animated Tongue */}
      <path
        d={tonguePath}
        fill="#FF7B89"
        stroke="#E04F5F"
        strokeWidth="2"
        style={{ transition: 'd 280ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
      />

      {contactDot && phase !== 'idle' && (
        <g>
          <circle cx={contactDot.cx} cy={contactDot.cy} r="9" fill="#FDE047" opacity="0.65" className="anim-ripple" />
          <circle cx={contactDot.cx} cy={contactDot.cy} r="4.5" fill="#F59E0B" />
        </g>
      )}

      {nasalActive && (
        <g className="anim-air-stream">
          <path
            d="M 92 146 Q 94 94 134 86 Q 178 82 222 96 Q 242 100 256 92"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeDasharray="7 5"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="242" cy="96" r="4" fill="#FBBF24" />
          <circle cx="256" cy="90" r="3" fill="#F59E0B" />
        </g>
      )}

      {airflowActive && (
        <g className={unit.airflowType === 'burst' ? 'anim-air-burst' : 'anim-air-stream'}>
          <path
            d={`M 92 144 Q 134 114 196 ${upperLipY + 12} Q 228 ${upperLipY + 12} 258 ${upperLipY + 6}`}
            stroke={voiceActive ? '#F59E0B' : '#0EA5E9'}
            strokeWidth="3.8"
            strokeDasharray="7 5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M 218 ${upperLipY + 20} Q 238 ${upperLipY + 24} 256 ${upperLipY + 28}`}
            stroke={voiceActive ? '#FBBF24' : '#38BDF8'}
            strokeWidth="3"
            strokeDasharray="5 5"
            fill="none"
            strokeLinecap="round"
          />
          {unit.airflowType === 'burst' && (
            <>
              <circle cx="234" cy={upperLipY + 10} r="5.5" fill="#7DD3FC" />
              <circle cx="252" cy={upperLipY + 18} r="4.5" fill="#38BDF8" />
            </>
          )}
        </g>
      )}

      <g transform="translate(88, 184)" className={voiceActive ? 'anim-bell-ring' : ''}>
        <circle
          cx="0"
          cy="0"
          r="13"
          fill={voiceActive ? '#FDE047' : '#CBD5E1'}
          stroke={voiceActive ? '#D97706' : '#94A3B8'}
          strokeWidth="2"
        />
        <text x="-7" y="4.5" fontSize="13">
          {voiceActive ? '🔔' : '💤'}
        </text>
      </g>

      {showLabels && (
        <g fontSize="11" fontWeight="700" fill="#475569">
          <text x="16" y="26" fill={nasalActive ? '#D97706' : '#64748B'}>
            {nasalActive ? '✨ 鼻腔共鸣通道' : '鼻腔通道'}
          </text>
          <text x="16" y="198" fill={voiceActive ? '#D97706' : '#64748B'}>
            {voiceActive ? '声带响' : '声带静'}
          </text>
          <text x="210" y="34" fill={unit.colors.primary} fontWeight="800">
            舌位透视
          </text>
        </g>
      )}
    </svg>
  );
};
