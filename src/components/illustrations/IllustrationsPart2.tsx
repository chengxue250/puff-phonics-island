import React from 'react';

/**
 * Storybook vector illustrations Part 2 (N, C, O, M, F units + all extra CVC blending words).
 */
export function renderIllustrationPart2(id: string): React.ReactNode | null {
  switch (id) {
    // ===== N UNIT =====
    case 'nest':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <ellipse cx="64" cy="76" rx="14" ry="18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="96" cy="76" rx="14" ry="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <ellipse cx="80" cy="82" rx="14" ry="18" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2.5" />
          <path d="M 24 88 C 28 134, 132 134, 136 88 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <path d="M 32 98 Q 80 112 128 98 M 38 112 Q 80 124 122 112" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'net':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <line x1="36" y1="136" x2="80" y2="76" stroke="#B45309" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="96" cy="56" rx="34" ry="14" transform="rotate(-24 96 56)" fill="none" stroke="#3B82F6" strokeWidth="6" />
          <path d="M 68 68 C 86 114, 128 106, 126 44" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="3" opacity="0.85" />
          <path d="M 80 62 L 106 94 M 96 56 L 118 82 M 78 82 L 122 66" stroke="#60A5FA" strokeWidth="2" />
        </>
      );

    case 'nose':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <circle cx="80" cy="80" r="56" fill="#FFE2C8" stroke="#FDBA74" strokeWidth="3" />
          <circle cx="56" cy="60" r="6" fill="#26283B" />
          <circle cx="104" cy="60" r="6" fill="#26283B" />
          <ellipse cx="46" cy="84" rx="10" ry="6" fill="#FDA4AF" opacity="0.6" />
          <ellipse cx="114" cy="84" rx="10" ry="6" fill="#FDA4AF" opacity="0.6" />
          {/* Highlighted cute nose */}
          <circle cx="80" cy="82" r="18" fill="#FB923C" stroke="#EA580C" strokeWidth="3" />
          <ellipse cx="74" cy="76" rx="5" ry="3.5" fill="#FFEDD5" opacity="0.8" />
          <path d="M 62 112 Q 80 124 98 112" stroke="#B45309" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'nut':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEF3C7" />
          <path d="M 80 42 L 80 26" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <path d="M 46 72 C 46 116, 66 134, 80 138 C 94 134, 114 116, 114 72 Z" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <path d="M 38 74 C 38 44, 122 44, 122 74 Z" fill="#92400E" stroke="#78350F" strokeWidth="3.5" />
          <path d="M 52 60 L 66 72 M 72 54 L 88 72 M 92 56 L 106 72" stroke="#B45309" strokeWidth="2.5" />
        </>
      );

    case 'noodles':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          {/* Chopsticks */}
          <line x1="92" y1="24" x2="140" y2="48" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <line x1="88" y1="36" x2="138" y2="58" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          {/* Noodle strands */}
          <path d="M 60 80 Q 64 56 76 62 Q 84 68 88 46 M 74 82 Q 80 58 92 64 M 50 82 Q 56 64 68 72" stroke="#FACC15" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Bowl */}
          <path d="M 28 82 L 132 82 C 128 124, 108 134, 80 134 C 52 134, 32 124, 28 82 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <path d="M 42 98 L 118 98" stroke="#FDE047" strokeWidth="5" strokeDasharray="8 6" />
        </>
      );

    // ===== C UNIT =====
    case 'cup':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0F9FF" />
          <path d="M 64 40 Q 60 28 68 22 M 84 38 Q 80 26 88 20" stroke="#94A3B8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 110 66 C 136 66, 136 106, 110 106" stroke="#38BDF8" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M 42 54 L 114 54 L 106 124 C 104 132, 52 132, 50 124 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="78" cy="54" rx="36" ry="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <circle cx="78" cy="92" r="12" fill="#FEF08A" />
        </>
      );

    case 'car':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <line x1="16" y1="126" x2="144" y2="126" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <path d="M 46 80 L 62 52 L 104 52 L 118 80 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="65,58 98,58 108,78 54,78" fill="#BAE6FD" />
          <rect x="24" y="78" width="112" height="36" rx="14" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <circle cx="130" cy="92" r="6" fill="#FDE047" />
          <circle cx="52" cy="116" r="15" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
          <circle cx="110" cy="116" r="15" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
        </>
      );

    case 'cake':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <rect x="76" y="34" width="8" height="24" rx="3" fill="#60A5FA" />
          <path d="M 80 18 Q 88 28 80 35 Q 72 28 80 18 Z" fill="#F59E0B" />
          <rect x="34" y="64" width="92" height="62" rx="12" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" />
          <path d="M 34 74 Q 48 92 62 76 Q 80 94 98 76 Q 112 92 126 74 L 126 64 Q 80 56 34 64 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <rect x="24" y="124" width="112" height="10" rx="5" fill="#E2E8F0" />
          <circle cx="56" cy="102" r="5" fill="#EF4444" />
          <circle cx="80" cy="102" r="5" fill="#38BDF8" />
          <circle cx="104" cy="102" r="5" fill="#FACC15" />
        </>
      );

    case 'cow':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0FDF4" />
          {/* Horns & Ears */}
          <path d="M 48 44 Q 44 26 56 30 M 112 44 Q 116 26 104 30" stroke="#FDE047" strokeWidth="7" fill="none" strokeLinecap="round" />
          <ellipse cx="36" cy="60" rx="14" ry="8" transform="rotate(-20 36 60)" fill="#1E293B" />
          <ellipse cx="124" cy="60" rx="14" ry="8" transform="rotate(20 124 60)" fill="#1E293B" />
          {/* Head */}
          <rect x="40" y="42" width="80" height="86" rx="34" fill="#FFFFFF" stroke="#334155" strokeWidth="3.5" />
          <circle cx="58" cy="66" r="14" fill="#1E293B" opacity="0.85" />
          <circle cx="64" cy="70" r="4.5" fill="#FFFFFF" />
          <circle cx="96" cy="70" r="4.5" fill="#1E293B" />
          {/* Pink snout */}
          <ellipse cx="80" cy="106" rx="34" ry="20" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="68" cy="102" r="4" fill="#9D174D" />
          <circle cx="92" cy="102" r="4" fill="#9D174D" />
        </>
      );

    // ===== O UNIT =====
    case 'octopus':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          {/* Tentacles */}
          <path d="M 48 98 Q 26 116 34 134 M 64 102 Q 52 126 62 138 M 96 102 Q 108 126 98 138 M 112 98 Q 134 116 126 134" stroke="#FB7185" strokeWidth="11" fill="none" strokeLinecap="round" />
          {/* Round head */}
          <circle cx="80" cy="68" r="38" fill="#FB7185" stroke="#E11D48" strokeWidth="3.5" />
          <circle cx="66" cy="68" r="7" fill="#FFFFFF" />
          <circle cx="67" cy="68" r="3.5" fill="#1E293B" />
          <circle cx="94" cy="68" r="7" fill="#FFFFFF" />
          <circle cx="93" cy="68" r="3.5" fill="#1E293B" />
          <circle cx="80" cy="84" r="6" fill="#9F1239" />
        </>
      );

    case 'orange':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 80 40 Q 104 22 110 40 Q 94 48 80 40 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="80" cy="88" r="46" fill="#FB923C" stroke="#EA580C" strokeWidth="3.5" />
          <circle cx="62" cy="70" r="3" fill="#FED7AA" />
          <circle cx="56" cy="82" r="2.5" fill="#FED7AA" />
          <circle cx="68" cy="88" r="4.5" fill="#1E293B" />
          <circle cx="92" cy="88" r="4.5" fill="#1E293B" />
          <path d="M 74 100 Q 80 107 86 100" stroke="#9A3412" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'otter':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFEFF" />
          <rect x="0" y="114" width="160" height="46" fill="#67E8F9" opacity="0.65" />
          <circle cx="48" cy="54" r="11" fill="#A16207" />
          <circle cx="112" cy="54" r="11" fill="#A16207" />
          <ellipse cx="80" cy="90" rx="38" ry="40" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="80" cy="86" rx="28" ry="24" fill="#FDE68A" />
          <circle cx="67" cy="78" r="4.5" fill="#1E293B" />
          <circle cx="93" cy="78" r="4.5" fill="#1E293B" />
          <ellipse cx="80" cy="89" rx="7" ry="5" fill="#451A03" />
          <path d="M 72 98 Q 80 104 88 98" stroke="#78350F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ostrich':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 76 112 L 72 142 M 94 112 L 98 142" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="86" cy="100" rx="32" ry="22" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <path d="M 64 90 Q 56 58 64 38" stroke="#FDBA74" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="64" cy="36" r="14" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          <polygon points="52,36 34,42 52,46" fill="#F59E0B" />
          <circle cx="60" cy="34" r="3.5" fill="#1E293B" />
        </>
      );

    case 'pot':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <path d="M 64 36 Q 60 24 68 18 M 88 36 Q 84 24 92 18" stroke="#94A3B8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 28 74 L 40 74 M 120 74 L 132 74" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
          <rect x="38" y="64" width="84" height="62" rx="18" fill="#64748B" stroke="#334155" strokeWidth="3.5" />
          <path d="M 36 64 Q 80 42 124 64 Z" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
          <circle cx="80" cy="48" r="6" fill="#EF4444" />
        </>
      );

    // ===== M UNIT =====
    case 'monkey':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEF9C3" />
          <circle cx="34" cy="78" r="16" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="34" cy="78" r="8" fill="#FDE68A" />
          <circle cx="126" cy="78" r="16" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="126" cy="78" r="8" fill="#FDE68A" />
          <circle cx="80" cy="82" r="42" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="66" cy="74" r="18" fill="#FDE68A" />
          <circle cx="94" cy="74" r="18" fill="#FDE68A" />
          <ellipse cx="80" cy="98" rx="28" ry="20" fill="#FDE68A" />
          <circle cx="67" cy="74" r="4.8" fill="#1E293B" />
          <circle cx="93" cy="74" r="4.8" fill="#1E293B" />
          <path d="M 66 100 Q 80 112 94 100" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'moon':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#1E1B4B" />
          <circle cx="120" cy="42" r="4" fill="#FDE047" />
          <circle cx="132" cy="64" r="3" fill="#93C5FD" />
          <circle cx="36" cy="122" r="3.5" fill="#FDE047" />
          <path
            d="M 98 32 C 58 32, 34 62, 42 98 C 48 128, 86 138, 114 118 C 84 122, 66 96, 72 68 C 76 50, 86 40, 98 32 Z"
            fill="#FDE047"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </>
      );

    case 'milk':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <polygon points="52,48 80,28 108,48" fill="#93C5FD" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round" />
          <rect x="50" y="48" width="60" height="82" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3.5" />
          <rect x="50" y="76" width="60" height="28" fill="#60A5FA" />
          <text x="58" y="96" fontSize="16" fontWeight="900" fill="#FFFFFF">MILK</text>
        </>
      );

    case 'mouse':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F8FAFC" />
          <circle cx="44" cy="54" r="22" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <circle cx="44" cy="54" r="12" fill="#FBCFE8" />
          <circle cx="116" cy="54" r="22" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <circle cx="116" cy="54" r="12" fill="#FBCFE8" />
          <path d="M 46 84 C 46 58, 114 58, 114 84 C 114 114, 92 128, 80 130 C 68 128, 46 114, 46 84 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3.5" />
          <circle cx="67" cy="86" r="4.8" fill="#1E293B" />
          <circle cx="93" cy="86" r="4.8" fill="#1E293B" />
          <circle cx="80" cy="116" r="8" fill="#F472B6" />
          <path d="M 38 104 L 58 108 M 122 104 L 102 108" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'muffin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 40 82 C 36 44, 124 44, 120 82 Z" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
          <circle cx="64" cy="64" r="5" fill="#451A03" />
          <circle cx="88" cy="58" r="5" fill="#451A03" />
          <circle cx="98" cy="72" r="4.5" fill="#451A03" />
          <polygon points="44,82 116,82 104,132 56,132" fill="#F472B6" stroke="#BE185D" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="64" y1="82" x2="68" y2="132" stroke="#DB2777" strokeWidth="2.5" />
          <line x1="80" y1="82" x2="80" y2="132" stroke="#DB2777" strokeWidth="2.5" />
          <line x1="96" y1="82" x2="92" y2="132" stroke="#DB2777" strokeWidth="2.5" />
        </>
      );

    // ===== F UNIT =====
    case 'fish':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <circle cx="132" cy="40" r="6" fill="#FFFFFF" opacity="0.8" />
          <circle cx="122" cy="56" r="4" fill="#FFFFFF" opacity="0.8" />
          <polygon points="46,84 18,56 24,84 18,112" fill="#FB923C" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="84" cy="84" rx="44" ry="32" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M 68 54 Q 78 84 68 114 M 88 54 Q 98 84 88 114" stroke="#FDE047" strokeWidth="7" fill="none" />
          <circle cx="108" cy="76" r="6" fill="#FFFFFF" />
          <circle cx="110" cy="76" r="3" fill="#1E293B" />
          <path d="M 112 92 Q 118 96 124 90" stroke="#0369A1" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'frog':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <ellipse cx="80" cy="128" rx="52" ry="12" fill="#4ADE80" opacity="0.5" />
          <circle cx="56" cy="56" r="16" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <circle cx="104" cy="56" r="16" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <circle cx="56" cy="56" r="8" fill="#FFFFFF" />
          <circle cx="56" cy="56" r="4" fill="#1E293B" />
          <circle cx="104" cy="56" r="8" fill="#FFFFFF" />
          <circle cx="104" cy="56" r="4" fill="#1E293B" />
          <ellipse cx="80" cy="92" rx="46" ry="34" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
          <ellipse cx="80" cy="108" rx="28" ry="16" fill="#DCFCE7" />
          <path d="M 52 92 Q 80 112 108 92" stroke="#15803D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'flower':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <line x1="80" y1="88" x2="80" y2="142" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <path d="M 80 120 Q 108 106 112 122 Q 94 132 80 120 Z" fill="#4ADE80" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx="80"
              cy="42"
              r="18"
              fill="#F472B6"
              stroke="#DB2777"
              strokeWidth="2.5"
              transform={`rotate(${deg} 80 70)`}
            />
          ))}
          <circle cx="80" cy="70" r="20" fill="#FACC15" stroke="#D97706" strokeWidth="3" />
          <circle cx="74" cy="68" r="3" fill="#1E293B" />
          <circle cx="86" cy="68" r="3" fill="#1E293B" />
          <path d="M 74 76 Q 80 81 86 76" stroke="#92400E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'fan':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFEFF" />
          <path d="M 80 118 L 26 62 A 72 72 0 0 1 134 62 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 80 118 L 48 48 M 80 118 L 80 42 M 80 118 L 112 48" stroke="#BAE6FD" strokeWidth="3.5" />
          <circle cx="80" cy="118" r="9" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        </>
      );

    case 'fox':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <polygon points="36,72 44,24 72,56" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="124,72 116,24 88,56" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="44,64 48,36 64,56" fill="#FED7AA" />
          <polygon points="116,64 112,36 96,56" fill="#FED7AA" />
          <path d="M 36 74 C 36 52, 124 52, 124 74 C 124 108, 96 126, 80 132 C 64 126, 36 108, 36 74 Z" fill="#F97316" stroke="#C2410C" strokeWidth="3.5" />
          <path d="M 38 86 Q 60 88 80 130 Q 100 88 122 86 C 120 112, 96 126, 80 132 C 64 126, 40 112, 38 86 Z" fill="#FFFFFF" />
          <circle cx="64" cy="82" r="5" fill="#1E293B" />
          <circle cx="96" cy="82" r="5" fill="#1E293B" />
          <circle cx="80" cy="120" r="7" fill="#1E293B" />
        </>
      );

    // ===== EXTRA CVC BLENDING WORDS =====
    case 'mat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEF3C7" />
          <rect x="26" y="48" width="108" height="66" rx="10" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
          <rect x="38" y="60" width="84" height="42" rx="6" fill="#FDE68A" />
          <path d="M 16 56 L 26 56 M 16 74 L 26 74 M 16 92 L 26 92 M 16 106 L 26 106 M 134 56 L 144 56 M 134 74 L 144 74 M 134 92 L 144 92 M 134 106 L 144 106" stroke="#C2410C" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'sat':
    case 'sit':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          {/* Little wooden chair + cute sitting cat */}
          <rect x="44" y="44" width="12" height="86" rx="4" fill="#B45309" />
          <rect x="44" y="88" width="68" height="12" rx="4" fill="#D97706" />
          <rect x="98" y="96" width="12" height="34" rx="4" fill="#B45309" />
          <circle cx="80" cy="66" r="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="74" cy="64" r="3" fill="#1E293B" />
          <circle cx="86" cy="64" r="3" fill="#1E293B" />
          <path d="M 75 72 Q 80 76 85 72" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'pat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          {/* Gentle patting hand over a happy heart/pet */}
          <circle cx="80" cy="102" r="32" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <path d="M 68 98 Q 73 92 78 98 M 82 98 Q 87 92 92 98" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 73 108 Q 80 114 87 108" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M 52 54 Q 80 34 108 54" stroke="#F43F5E" strokeWidth="4" strokeDasharray="6 6" fill="none" />
          <ellipse cx="80" cy="54" rx="24" ry="12" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3" />
        </>
      );

    case 'pan':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFFBEB" />
          <line x1="100" y1="88" x2="142" y2="66" stroke="#334155" strokeWidth="11" strokeLinecap="round" />
          <circle cx="68" cy="92" r="42" fill="#475569" stroke="#1E293B" strokeWidth="4" />
          <circle cx="68" cy="92" r="30" fill="#FFFFFF" />
          <circle cx="72" cy="90" r="12" fill="#FACC15" />
        </>
      );

    case 'can':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFEFF" />
          <rect x="48" y="38" width="64" height="88" rx="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <ellipse cx="80" cy="38" rx="32" ry="9" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <rect x="48" y="64" width="64" height="32" fill="#FDE047" />
          <text x="58" y="86" fontSize="18" fontWeight="900" fill="#0369A1">CAN</text>
        </>
      );

    case 'man':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 42 138 C 42 104, 118 104, 118 138 Z" fill="#3B82F6" />
          <circle cx="80" cy="68" r="32" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3" />
          <path d="M 48 62 C 50 32, 110 32, 112 62 C 98 52, 62 52, 48 62 Z" fill="#475569" />
          <circle cx="68" cy="68" r="4" fill="#1E293B" />
          <circle cx="92" cy="68" r="4" fill="#1E293B" />
          <path d="M 70 82 Q 80 90 90 82" stroke="#9A3412" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'cap':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <path d="M 38 96 C 38 48, 116 48, 116 96 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <path d="M 38 96 L 138 96 C 142 106, 126 114, 96 110 L 38 102 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <circle cx="77" cy="52" r="7" fill="#FDE047" />
        </>
      );

    case 'map':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <polygon points="26,44 62,34 98,46 134,36 134,118 98,128 62,116 26,126" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 42 104 Q 64 70 84 82 T 112 62" stroke="#EF4444" strokeWidth="4" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
          <path d="M 106 54 L 120 68 M 120 54 L 106 68" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );

    case 'tap':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 28 74 L 94 74 Q 112 74 112 92" stroke="#94A3B8" strokeWidth="18" fill="none" strokeLinecap="round" />
          <line x1="68" y1="44" x2="68" y2="70" stroke="#64748B" strokeWidth="8" />
          <line x1="48" y1="44" x2="88" y2="44" stroke="#3B82F6" strokeWidth="9" strokeLinecap="round" />
          <path d="M 112 108 Q 124 126 112 136 Q 100 126 112 108 Z" fill="#38BDF8" />
        </>
      );

    case 'nap':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <rect x="26" y="92" width="108" height="30" rx="14" fill="#C7D2FE" stroke="#6366F1" strokeWidth="3" />
          <circle cx="64" cy="84" r="24" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 54 84 Q 59 88 64 84 M 68 84 Q 73 88 78 84" stroke="#334155" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <text x="96" y="54" fontSize="22" fontWeight="900" fill="#6366F1">Z</text>
          <text x="114" y="40" fontSize="15" fontWeight="900" fill="#818CF8">z</text>
        </>
      );

    case 'fin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 48 112 C 54 54, 98 34, 114 42 C 98 66, 102 96, 112 112 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 18 114 Q 44 102 70 114 T 122 114 T 146 114" stroke="#0284C7" strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
      );

    case 'top':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <rect x="74" y="28" width="12" height="26" rx="5" fill="#F59E0B" />
          <ellipse cx="80" cy="68" rx="46" ry="18" fill="#EC4899" stroke="#BE185D" strokeWidth="3.5" />
          <polygon points="36,72 124,72 80,134" fill="#FACC15" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="52" y1="90" x2="108" y2="90" stroke="#38BDF8" strokeWidth="6" />
        </>
      );

    case 'mop':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <line x1="80" y1="22" x2="80" y2="92" stroke="#D97706" strokeWidth="9" strokeLinecap="round" />
          <rect x="52" y="88" width="56" height="14" rx="6" fill="#22C55E" />
          <path d="M 44 102 L 38 134 M 58 102 L 56 136 M 72 102 L 72 136 M 88 102 L 88 136 M 102 102 L 104 136 M 116 102 L 122 134" stroke="#60A5FA" strokeWidth="7" strokeLinecap="round" />
        </>
      );

    case 'mom':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <circle cx="80" cy="70" r="38" fill="#7C2D12" />
          <circle cx="80" cy="74" r="30" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="69" cy="72" r="4" fill="#1E293B" />
          <circle cx="91" cy="72" r="4" fill="#1E293B" />
          <path d="M 70 86 Q 80 94 90 86" stroke="#BE123C" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 118 44 C 118 36, 128 36, 128 44 C 128 36, 138 36, 138 44 C 138 54, 128 60, 128 60 C 128 60, 118 54, 118 44 Z" fill="#F43F5E" />
          <path d="M 44 138 C 44 108, 116 108, 116 138 Z" fill="#F472B6" />
        </>
      );

    default:
      return null;
  }
}
