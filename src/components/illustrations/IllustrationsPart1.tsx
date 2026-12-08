import React from 'react';

/**
 * Storybook vector illustrations Part 1 (S, A, T, P, I units + overlapping words).
 * Each illustration uses a crisp 160x160 storybook canvas with warm pastel backdrops and expressive details.
 */
export function renderIllustrationPart1(id: string): React.ReactNode | null {
  switch (id) {
    // ===== S UNIT =====
    case 'sun':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E6F6FF" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="74"
              y="14"
              width="12"
              height="24"
              rx="6"
              fill="#FFB703"
              transform={`rotate(${deg} 80 80)`}
            />
          ))}
          <circle cx="80" cy="80" r="42" fill="#FFD166" stroke="#FF9F1C" strokeWidth="4" />
          <circle cx="65" cy="74" r="5" fill="#3D314A" />
          <circle cx="95" cy="74" r="5" fill="#3D314A" />
          <circle cx="66.5" cy="72.5" r="1.8" fill="#FFF" />
          <circle cx="96.5" cy="72.5" r="1.8" fill="#FFF" />
          <ellipse cx="56" cy="84" rx="7" ry="4.5" fill="#FF8FA3" opacity="0.65" />
          <ellipse cx="104" cy="84" rx="7" ry="4.5" fill="#FF8FA3" opacity="0.65" />
          <path d="M 68 88 Q 80 100 92 88" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'snake':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <ellipse cx="80" cy="136" rx="54" ry="12" fill="#BBF7D0" />
          <path
            d="M 122 126 C 142 124, 138 100, 108 100 C 68 100, 34 114, 38 92 C 42 74, 96 76, 98 54 C 98 38, 72 34, 56 44"
            stroke="#34D399"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 122 126 C 142 124, 138 100, 108 100 C 68 100, 34 114, 38 92 C 42 74, 96 76, 98 54"
            stroke="#A7F3D0"
            strokeWidth="6"
            strokeDasharray="8 12"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="52" cy="46" rx="20" ry="16" fill="#22C55E" />
          <circle cx="44" cy="42" r="4.5" fill="#FFF" />
          <circle cx="43" cy="42" r="2.4" fill="#1E293B" />
          <circle cx="56" cy="42" r="4.5" fill="#FFF" />
          <circle cx="55" cy="42" r="2.4" fill="#1E293B" />
          <path d="M 33 50 L 20 52 M 20 52 L 15 48 M 20 52 L 15 56" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case 'star':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <circle cx="28" cy="34" r="4" fill="#FDE68A" />
          <circle cx="132" cy="42" r="5" fill="#FDE68A" />
          <circle cx="126" cy="126" r="3.5" fill="#C7D2FE" />
          <path
            d="M 80 20 L 96 58 L 138 62 L 106 89 L 116 130 L 80 108 L 44 130 L 54 89 L 22 62 L 64 58 Z"
            fill="#FACC15"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="68" cy="78" r="4.5" fill="#3D314A" />
          <circle cx="92" cy="78" r="4.5" fill="#3D314A" />
          <ellipse cx="60" cy="86" rx="6" ry="3.5" fill="#FB7185" opacity="0.6" />
          <ellipse cx="100" cy="86" rx="6" ry="3.5" fill="#FB7185" opacity="0.6" />
          <path d="M 72 88 Q 80 96 88 88" stroke="#B45309" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'sock':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <path
            d="M 64 26 L 106 26 L 106 84 C 106 102, 102 114, 86 122 L 58 134 C 42 140, 28 128, 34 112 C 38 100, 52 94, 64 88 Z"
            fill="#FF758F"
            stroke="#E11D48"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="61" y="24" width="48" height="16" rx="6" fill="#FFE4E6" stroke="#E11D48" strokeWidth="3" />
          <path d="M 64 54 L 106 54 M 64 68 L 106 68" stroke="#FDE047" strokeWidth="6" />
          <path d="M 35 112 C 42 104, 52 106, 56 120 C 46 132, 32 128, 35 112 Z" fill="#FFE4E6" />
          <circle cx="92" cy="100" r="10" fill="#FFE4E6" />
        </>
      );

    case 'strawberry':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF0F3" />
          <path
            d="M 80 138 C 46 132, 34 90, 44 64 C 52 46, 108 46, 116 64 C 126 90, 114 132, 80 138 Z"
            fill="#F43F5E"
            stroke="#BE123C"
            strokeWidth="3.5"
          />
          <path d="M 46 56 Q 64 36 80 54 Q 96 36 114 56 Q 94 64 80 56 Q 66 64 46 56 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path d="M 80 48 L 80 28" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
          {[
            [62, 74], [98, 74], [80, 86], [56, 98], [104, 98], [70, 114], [90, 114], [80, 126],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.6" ry="4" fill="#FDE047" />
          ))}
        </>
      );

    // ===== A UNIT =====
    case 'apple':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF5F5" />
          <path d="M 80 48 Q 84 26 94 22" stroke="#92400E" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M 84 36 Q 110 22 114 42 Q 96 50 84 36 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          <path
            d="M 80 52 C 58 40, 32 54, 34 86 C 36 118, 56 138, 74 134 C 78 133, 82 133, 86 134 C 104 138, 124 118, 126 86 C 128 54, 102 40, 80 52 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth="3.5"
          />
          <ellipse cx="56" cy="76" rx="8" ry="16" transform="rotate(-18 56 76)" fill="#FCA5A5" opacity="0.6" />
          <circle cx="67" cy="88" r="4.5" fill="#2B2133" />
          <circle cx="93" cy="88" r="4.5" fill="#2B2133" />
          <path d="M 73 99 Q 80 106 87 99" stroke="#7F1D1D" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ant':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <ellipse cx="80" cy="134" rx="56" ry="10" fill="#FEF08A" />
          {/* Legs */}
          <path d="M 68 96 L 54 124 M 80 96 L 80 126 M 92 96 L 106 124" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
          {/* Body segments */}
          <ellipse cx="112" cy="96" rx="24" ry="18" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="80" cy="94" r="15" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <circle cx="50" cy="78" r="20" fill="#EA580C" stroke="#78350F" strokeWidth="3" />
          {/* Antennae */}
          <path d="M 42 60 Q 32 38 22 44 M 56 58 Q 62 36 74 42" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Cute face */}
          <circle cx="43" cy="75" r="4" fill="#FFF" />
          <circle cx="42" cy="75" r="2" fill="#1E293B" />
          <circle cx="55" cy="75" r="4" fill="#FFF" />
          <circle cx="54" cy="75" r="2" fill="#1E293B" />
          <path d="M 42 86 Q 49 92 56 86" stroke="#78350F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'alligator':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <rect x="0" y="114" width="160" height="46" rx="18" fill="#7DD3FC" opacity="0.65" />
          {/* Tail & Body */}
          <path d="M 22 108 Q 52 84 96 90 L 138 92 C 148 92, 148 110, 134 112 L 34 118 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
          {/* Back ridges */}
          <path d="M 46 92 L 54 80 L 62 90 L 70 78 L 78 88" fill="#16A34A" />
          {/* Snout & Teeth */}
          <path d="M 88 76 Q 114 68 142 82 Q 146 92 134 94 L 90 94 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <path d="M 102 94 L 107 103 L 112 94 L 117 103 L 122 94 L 127 103 L 132 94" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" />
          {/* Eyes on top */}
          <circle cx="96" cy="72" r="10" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="98" cy="72" r="5" fill="#FFFFFF" />
          <circle cx="99" cy="72" r="2.6" fill="#1E293B" />
        </>
      );

    case 'astronaut':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#1E1B4B" />
          <circle cx="28" cy="30" r="3" fill="#FDE047" />
          <circle cx="132" cy="36" r="4" fill="#93C5FD" />
          <circle cx="128" cy="126" r="3" fill="#FDE047" />
          {/* Suit */}
          <rect x="52" y="92" width="56" height="46" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="68" y="106" width="24" height="16" rx="5" fill="#38BDF8" />
          <circle cx="75" cy="114" r="3" fill="#F43F5E" />
          <circle cx="85" cy="114" r="3" fill="#FACC15" />
          {/* Arms */}
          <path d="M 52 104 L 30 92 M 108 104 L 130 92" stroke="#F8FAFC" strokeWidth="14" strokeLinecap="round" />
          {/* Helmet */}
          <circle cx="80" cy="60" r="34" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3.5" />
          <ellipse cx="80" cy="62" rx="24" ry="18" fill="#312E81" />
          <ellipse cx="70" cy="54" rx="7" ry="4" transform="rotate(-20 70 54)" fill="#818CF8" opacity="0.65" />
          <circle cx="72" cy="63" r="3" fill="#FDE68A" />
          <circle cx="88" cy="63" r="3" fill="#FDE68A" />
          <path d="M 75 71 Q 80 75 85 71" stroke="#FDE68A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'cat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          {/* Tail */}
          <path d="M 114 126 Q 142 118 136 90" stroke="#FB923C" strokeWidth="11" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <polygon points="44,62 52,24 76,52" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="116,62 108,24 84,52" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="52,54 56,34 69,50" fill="#FDBA74" />
          <polygon points="108,54 104,34 91,50" fill="#FDBA74" />
          {/* Body & Head */}
          <ellipse cx="80" cy="116" rx="34" ry="24" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
          <circle cx="80" cy="74" r="36" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          {/* Stripes */}
          <path d="M 80 39 L 80 50 M 70 41 L 72 50 M 90 41 L 88 50" stroke="#C2410C" strokeWidth="3.5" strokeLinecap="round" />
          {/* Face */}
          <circle cx="66" cy="72" r="5" fill="#26283B" />
          <circle cx="94" cy="72" r="5" fill="#26283B" />
          <polygon points="76,80 84,80 80,86" fill="#F43F5E" />
          <path d="M 72 89 Q 76 93 80 87 Q 84 93 88 89" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M 40 78 L 56 80 M 40 86 L 56 85 M 120 78 L 104 80 M 120 86 L 104 85" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    // ===== T UNIT =====
    case 'tiger':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEF3C7" />
          <circle cx="48" cy="46" r="15" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <circle cx="112" cy="46" r="15" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <circle cx="80" cy="84" r="44" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" />
          <ellipse cx="80" cy="96" rx="24" ry="18" fill="#FFFBEB" />
          {/* Tiger stripes */}
          <path d="M 80 41 L 80 56 M 66 44 L 70 55 M 94 44 L 90 55 M 38 78 L 52 80 M 39 90 L 52 90 M 122 78 L 108 80 M 121 90 L 108 90" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="65" cy="76" r="5" fill="#1E293B" />
          <circle cx="95" cy="76" r="5" fill="#1E293B" />
          <polygon points="74,88 86,88 80,95" fill="#EC4899" />
          <path d="M 70 98 Q 75 104 80 96 Q 85 104 90 98" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'turtle':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFEFF" />
          <ellipse cx="80" cy="128" rx="56" ry="10" fill="#A5F3FC" />
          {/* Legs */}
          <rect x="44" y="102" width="16" height="22" rx="8" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <rect x="92" y="102" width="16" height="22" rx="8" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          {/* Head */}
          <circle cx="126" cy="84" r="18" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <circle cx="131" cy="80" r="4" fill="#1E293B" />
          <path d="M 124 92 Q 132 96 138 90" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Shell */}
          <path d="M 32 104 C 32 54, 118 54, 118 104 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3.5" />
          <path d="M 30 104 L 120 104" stroke="#FDE047" strokeWidth="8" strokeLinecap="round" />
          <polygon points="75,66 90,78 84,96 66,96 60,78" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
        </>
      );

    case 'train':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          {/* Puff smoke */}
          <circle cx="48" cy="36" r="12" fill="#FFFFFF" />
          <circle cx="64" cy="28" r="10" fill="#FFFFFF" />
          <circle cx="36" cy="48" r="8" fill="#FFFFFF" />
          {/* Track */}
          <line x1="16" y1="132" x2="144" y2="132" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          {/* Chimney */}
          <rect x="40" y="54" width="16" height="24" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          {/* Engine body */}
          <rect x="32" y="76" width="60" height="42" rx="10" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          {/* Cabin */}
          <rect x="86" y="54" width="44" height="64" rx="8" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <rect x="95" y="64" width="26" height="22" rx="5" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="50" cy="122" r="12" fill="#334155" stroke="#FACC15" strokeWidth="4" />
          <circle cx="80" cy="122" r="12" fill="#334155" stroke="#FACC15" strokeWidth="4" />
          <circle cx="114" cy="122" r="12" fill="#334155" stroke="#FACC15" strokeWidth="4" />
        </>
      );

    case 'tent':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <circle cx="126" cy="34" r="14" fill="#FDE047" />
          <rect x="0" y="122" width="160" height="38" fill="#86EFAC" />
          <polygon points="80,34 22,126 138,126" fill="#F97316" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="80,34 54,126 106,126" fill="#FDBA74" />
          <polygon points="80,76 62,126 98,126" fill="#334155" />
          <line x1="80" y1="22" x2="80" y2="38" stroke="#C2410C" strokeWidth="4" strokeLinecap="round" />
          <polygon points="80,22 100,28 80,34" fill="#EF4444" />
        </>
      );

    case 'tomato':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <ellipse cx="80" cy="92" rx="48" ry="42" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <ellipse cx="58" cy="78" rx="9" ry="15" transform="rotate(-24 58 78)" fill="#FCA5A5" opacity="0.65" />
          <path d="M 80 54 L 56 42 L 72 58 L 52 64 L 80 60 L 108 64 L 88 58 L 104 42 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 80 52 L 80 32" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
          <circle cx="67" cy="94" r="4.5" fill="#1E293B" />
          <circle cx="93" cy="94" r="4.5" fill="#1E293B" />
          <path d="M 73 105 Q 80 112 87 105" stroke="#7F1D1D" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    // ===== P UNIT =====
    case 'pig':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <polygon points="38,58 46,26 70,46" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="122,58 114,26 90,46" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="80" cy="86" r="44" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3.5" />
          <circle cx="64" cy="74" r="5" fill="#1E293B" />
          <circle cx="96" cy="74" r="5" fill="#1E293B" />
          <ellipse cx="80" cy="94" rx="20" ry="14" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <ellipse cx="73" cy="94" rx="3.8" ry="5.5" fill="#9D174D" />
          <ellipse cx="87" cy="94" rx="3.8" ry="5.5" fill="#9D174D" />
          <path d="M 68 114 Q 80 122 92 114" stroke="#BE185D" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'panda':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <circle cx="44" cy="46" r="16" fill="#1E293B" />
          <circle cx="116" cy="46" r="16" fill="#1E293B" />
          <circle cx="80" cy="86" r="44" fill="#FFFFFF" stroke="#334155" strokeWidth="3.5" />
          <ellipse cx="62" cy="82" rx="14" ry="11" transform="rotate(-18 62 82)" fill="#1E293B" />
          <ellipse cx="98" cy="82" rx="14" ry="11" transform="rotate(18 98 82)" fill="#1E293B" />
          <circle cx="64" cy="80" r="4" fill="#FFFFFF" />
          <circle cx="96" cy="80" r="4" fill="#FFFFFF" />
          <circle cx="65" cy="80" r="2" fill="#1E293B" />
          <circle cx="95" cy="80" r="2" fill="#1E293B" />
          <ellipse cx="80" cy="96" rx="8" ry="5.5" fill="#1E293B" />
          <ellipse cx="52" cy="98" rx="7" ry="4" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="108" cy="98" rx="7" ry="4" fill="#FDA4AF" opacity="0.7" />
          <path d="M 72 105 Q 80 112 88 105" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'pizza':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFFBEB" />
          <path d="M 32 48 Q 80 22 128 48 L 80 138 Z" fill="#FDE047" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 28 48 Q 80 20 132 48" stroke="#D97706" strokeWidth="14" fill="none" strokeLinecap="round" />
          <circle cx="66" cy="68" r="10" fill="#EF4444" />
          <circle cx="96" cy="72" r="9" fill="#EF4444" />
          <circle cx="80" cy="100" r="9" fill="#EF4444" />
          <rect x="78" y="56" width="8" height="8" rx="2" fill="#22C55E" transform="rotate(20 82 60)" />
          <rect x="64" y="88" width="7" height="7" rx="2" fill="#22C55E" transform="rotate(-15 67 91)" />
        </>
      );

    case 'pear':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F7FEE7" />
          <path d="M 80 42 Q 82 24 90 20" stroke="#92400E" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 84 34 Q 108 24 110 40 Q 94 46 84 34 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          <path
            d="M 80 40 C 62 40, 58 64, 52 80 C 42 102, 48 136, 80 136 C 112 136, 118 102, 108 80 C 102 64, 98 40, 80 40 Z"
            fill="#BEF264"
            stroke="#65A30D"
            strokeWidth="3.5"
          />
          <circle cx="69" cy="96" r="4.2" fill="#1E293B" />
          <circle cx="91" cy="96" r="4.2" fill="#1E293B" />
          <path d="M 74 108 Q 80 114 86 108" stroke="#4D7C0F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'penguin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <ellipse cx="64" cy="134" rx="14" ry="7" fill="#F97316" />
          <ellipse cx="96" cy="134" rx="14" ry="7" fill="#F97316" />
          <ellipse cx="80" cy="84" rx="40" ry="48" fill="#1E293B" />
          <ellipse cx="38" cy="92" rx="10" ry="24" transform="rotate(20 38 92)" fill="#1E293B" />
          <ellipse cx="122" cy="92" rx="10" ry="24" transform="rotate(-20 122 92)" fill="#1E293B" />
          <ellipse cx="80" cy="96" rx="28" ry="34" fill="#FFFFFF" />
          <circle cx="67" cy="64" r="5" fill="#FFFFFF" />
          <circle cx="67" cy="64" r="2.5" fill="#1E293B" />
          <circle cx="93" cy="64" r="5" fill="#FFFFFF" />
          <circle cx="93" cy="64" r="2.5" fill="#1E293B" />
          <polygon points="71,72 89,72 80,84" fill="#F59E0B" />
        </>
      );

    // ===== I UNIT =====
    case 'igloo':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <circle cx="34" cy="34" r="4" fill="#FFFFFF" />
          <circle cx="124" cy="40" r="5" fill="#FFFFFF" />
          <rect x="0" y="120" width="160" height="40" fill="#BAE6FD" />
          <path d="M 24 122 C 24 54, 136 54, 136 122 Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3.5" />
          <path d="M 32 96 L 128 96 M 44 74 L 116 74 M 80 56 L 80 74 M 60 74 L 60 96 M 100 74 L 100 96" stroke="#93C5FD" strokeWidth="2.5" />
          <path d="M 60 122 C 60 92, 100 92, 100 122 Z" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="3" />
        </>
      );

    case 'insect':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 54 78 L 32 66 M 54 94 L 30 98 M 54 108 L 36 122 M 106 78 L 128 66 M 106 94 L 130 98 M 106 108 L 124 122" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="80" cy="96" rx="30" ry="34" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" />
          <line x1="80" y1="62" x2="80" y2="130" stroke="#1E293B" strokeWidth="3" />
          <circle cx="66" cy="84" r="5.5" fill="#1E293B" />
          <circle cx="94" cy="84" r="5.5" fill="#1E293B" />
          <circle cx="68" cy="108" r="5.5" fill="#1E293B" />
          <circle cx="92" cy="108" r="5.5" fill="#1E293B" />
          <circle cx="80" cy="54" r="18" fill="#1E293B" />
          <circle cx="73" cy="52" r="3.5" fill="#FFFFFF" />
          <circle cx="87" cy="52" r="3.5" fill="#FFFFFF" />
          <path d="M 70 38 Q 62 22 52 26 M 90 38 Q 98 22 108 26" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ink':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <rect x="60" y="34" width="40" height="18" rx="5" fill="#334155" />
          <rect x="44" y="52" width="72" height="76" rx="16" fill="#2563EB" stroke="#1E40AF" strokeWidth="3.5" />
          <rect x="54" y="72" width="52" height="32" rx="8" fill="#FFFFFF" />
          <text x="63" y="94" fontSize="19" fontWeight="900" fill="#1D4ED8">INK</text>
          <circle cx="122" cy="116" r="10" fill="#3B82F6" />
          <circle cx="134" cy="102" r="5" fill="#60A5FA" />
        </>
      );

    case 'iguana':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0FDF4" />
          <path d="M 18 118 Q 52 128 76 106 Q 106 86 130 98" stroke="#22C55E" strokeWidth="18" fill="none" strokeLinecap="round" />
          <path d="M 60 88 L 68 74 L 76 86 L 84 72 L 92 84 L 100 72 L 108 86" fill="#84CC16" />
          <ellipse cx="124" cy="90" rx="20" ry="15" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <circle cx="130" cy="86" r="5" fill="#FDE047" />
          <circle cx="131" cy="86" r="2.5" fill="#1E293B" />
          <path d="M 76 110 L 68 130 M 102 104 L 108 128" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
        </>
      );

    case 'pin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <line x1="58" y1="126" x2="104" y2="54" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <circle cx="106" cy="48" r="22" fill="#F43F5E" stroke="#BE123C" strokeWidth="3.5" />
          <circle cx="99" cy="42" r="6" fill="#FDA4AF" opacity="0.8" />
          <polygon points="52,134 62,120 56,118" fill="#64748B" />
        </>
      );

    default:
      return null;
  }
}
