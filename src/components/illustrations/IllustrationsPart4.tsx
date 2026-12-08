import React from 'react';

/**
 * Storybook vector illustrations Part 4 (Rest of Island 2 + Island 3 Digraphs + Island 4 Long Vowels part 1).
 */
export function renderIllustrationPart4(id: string): React.ReactNode | null {
  switch (id) {
    case 'watermelon':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 24 68 A 56 56 0 0 0 136 68 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
          <path d="M 34 68 A 46 46 0 0 0 126 68 Z" fill="#F43F5E" />
          <circle cx="62" cy="84" r="3.5" fill="#1E293B" />
          <circle cx="80" cy="96" r="3.5" fill="#1E293B" />
          <circle cx="98" cy="84" r="3.5" fill="#1E293B" />
          <circle cx="72" cy="80" r="3" fill="#1E293B" />
          <circle cx="88" cy="80" r="3" fill="#1E293B" />
        </>
      );

    case 'watch':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <rect x="62" y="18" width="36" height="124" rx="10" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <circle cx="80" cy="80" r="34" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="5" />
          <line x1="80" y1="80" x2="80" y2="58" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="80" y1="80" x2="98" y2="86" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="80" cy="80" r="4" fill="#1E293B" />
        </>
      );

    case 'window':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <rect x="30" y="30" width="100" height="100" rx="12" fill="#BAE6FD" stroke="#92400E" strokeWidth="6" />
          <circle cx="102" cy="54" r="12" fill="#FDE047" />
          <line x1="80" y1="30" x2="80" y2="130" stroke="#92400E" strokeWidth="6" />
          <line x1="30" y1="80" x2="130" y2="80" stroke="#92400E" strokeWidth="6" />
        </>
      );

    case 'yoyo':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 80 20 Q 94 36 80 54" stroke="#64748B" strokeWidth="4" fill="none" />
          <circle cx="80" cy="92" r="40" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="80" cy="92" r="24" fill="#F43F5E" />
          <circle cx="80" cy="92" r="10" fill="#FFFFFF" />
        </>
      );

    case 'yak':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 46 56 Q 28 32 48 28 M 114 56 Q 132 32 112 28" stroke="#FDE68A" strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="86" r="42" fill="#78350F" stroke="#451A03" strokeWidth="3.5" />
          <ellipse cx="80" cy="104" rx="24" ry="16" fill="#D97706" />
          <circle cx="66" cy="76" r="4.5" fill="#FFFFFF" />
          <circle cx="66" cy="76" r="2.2" fill="#1E293B" />
          <circle cx="94" cy="76" r="4.5" fill="#FFFFFF" />
          <circle cx="94" cy="76" r="2.2" fill="#1E293B" />
          <circle cx="72" cy="102" r="3.5" fill="#451A03" />
          <circle cx="88" cy="102" r="3.5" fill="#451A03" />
        </>
      );

    case 'yogurt':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <line x1="94" y1="62" x2="116" y2="28" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <polygon points="44,64 116,64 106,132 54,132" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 44 64 Q 80 42 116 64 Z" fill="#FBCFE8" stroke="#EC4899" strokeWidth="3" />
          <circle cx="80" cy="98" r="12" fill="#F43F5E" />
        </>
      );

    case 'yarn':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 108 118 Q 134 134 142 114" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="78" cy="82" r="44" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M 42 66 Q 78 52 114 72 M 38 86 Q 78 72 118 92 M 52 112 Q 86 92 108 54" stroke="#D97706" strokeWidth="3.5" fill="none" />
        </>
      );

    case 'zebra':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0FDFA" />
          <polygon points="50,48 56,24 72,44" fill="#1E293B" />
          <polygon points="110,48 104,24 88,44" fill="#1E293B" />
          <rect x="46" y="42" width="68" height="84" rx="30" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M 48 64 L 68 68 M 112 64 L 92 68 M 48 82 L 66 84 M 112 82 L 94 84" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="80" cy="108" rx="28" ry="18" fill="#CBD5E1" />
          <circle cx="67" cy="74" r="4.5" fill="#1E293B" />
          <circle cx="93" cy="74" r="4.5" fill="#1E293B" />
        </>
      );

    case 'zoo':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 28 130 L 28 56 Q 80 26 132 56 L 132 130" stroke="#15803D" strokeWidth="8" fill="none" strokeLinecap="round" />
          <rect x="46" y="44" width="68" height="30" rx="8" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <text x="58" y="66" fontSize="20" fontWeight="900" fill="#92400E">ZOO</text>
          <circle cx="80" cy="108" r="18" fill="#FDBA74" />
        </>
      );

    case 'zipper':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 44 26 L 80 76 L 116 26" stroke="#3B82F6" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="6 6" />
          <line x1="80" y1="76" x2="80" y2="136" stroke="#3B82F6" strokeWidth="12" strokeDasharray="6 5" />
          <rect x="68" y="66" width="24" height="28" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="80" cy="84" r="4" fill="#FFF" />
        </>
      );

    case 'zero':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0FDFA" />
          <ellipse cx="80" cy="80" rx="38" ry="50" fill="none" stroke="#14B8A6" strokeWidth="18" />
          <circle cx="68" cy="72" r="4" fill="#1E293B" />
          <circle cx="92" cy="72" r="4" fill="#1E293B" />
          <path d="M 73 86 Q 80 92 87 86" stroke="#0F766E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ship':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <rect x="76" y="34" width="8" height="62" fill="#78350F" />
          <polygon points="84,38 126,84 84,84" fill="#F43F5E" />
          <polygon points="76,46 42,84 76,84" fill="#FACC15" />
          <polygon points="24,94 136,94 120,124 40,124" fill="#2563EB" stroke="#1E40AF" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 16 128 Q 48 118 80 128 T 144 128" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
      );

    case 'sheep':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <circle cx="56" cy="78" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="80" cy="64" r="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="104" cy="78" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="64" cy="100" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="96" cy="100" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="80" cy="88" rx="22" ry="20" fill="#FFE2C8" stroke="#94A3B8" strokeWidth="2.5" />
          <circle cx="72" cy="84" r="4" fill="#1E293B" />
          <circle cx="88" cy="84" r="4" fill="#1E293B" />
          <path d="M 75 94 Q 80 99 85 94" stroke="#64748B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'shell':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 80 124 L 30 82 C 26 42, 134 42, 130 82 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 80 122 L 50 56 M 80 122 L 80 48 M 80 122 L 110 56" stroke="#F472B6" strokeWidth="3.5" />
          <rect x="64" y="118" width="32" height="12" rx="5" fill="#F472B6" />
        </>
      );

    case 'shoe':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 32 114 L 32 66 L 68 66 L 86 90 L 122 94 C 134 96, 136 114, 122 116 L 32 116 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="28" y="112" width="104" height="12" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="76" y1="80" x2="86" y2="74" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="84" y1="88" x2="94" y2="82" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'cheese':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <polygon points="26,118 26,64 128,44 134,118" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="54" cy="96" r="10" fill="#EAB308" />
          <circle cx="88" cy="78" r="12" fill="#EAB308" />
          <circle cx="110" cy="102" r="8" fill="#EAB308" />
        </>
      );

    case 'chair':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <rect x="44" y="28" width="14" height="106" rx="5" fill="#B45309" />
          <rect x="44" y="84" width="72" height="14" rx="5" fill="#D97706" />
          <rect x="102" y="92" width="14" height="42" rx="5" fill="#B45309" />
          <rect x="46" y="42" width="44" height="12" rx="4" fill="#F59E0B" />
        </>
      );

    case 'cherry':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <path d="M 56 102 Q 66 50 90 34 Q 100 60 106 102" stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 90 34 Q 116 24 120 42 Q 100 48 90 34 Z" fill="#22C55E" />
          <circle cx="56" cy="108" r="24" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <circle cx="106" cy="108" r="24" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <circle cx="48" cy="100" r="5" fill="#FCA5A5" />
          <circle cx="98" cy="100" r="5" fill="#FCA5A5" />
        </>
      );

    case 'chick':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <circle cx="80" cy="86" r="40" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M 74 46 Q 80 30 88 46" stroke="#CA8A04" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="66" cy="78" r="5" fill="#1E293B" />
          <circle cx="94" cy="78" r="5" fill="#1E293B" />
          <polygon points="73,88 87,88 80,98" fill="#F97316" />
          <path d="M 66 126 L 60 138 M 94 126 L 100 138" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
        </>
      );

    case 'thumb':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 62 76 L 62 42 C 62 28, 82 28, 82 42 L 82 72 L 114 72 C 124 72, 124 122, 110 122 L 54 122 L 54 76 Z" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="34" y="76" width="22" height="46" rx="6" fill="#3B82F6" />
        </>
      );

    case 'three':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <text x="80" y="114" textAnchor="middle" fontSize="96" fontWeight="900" fill="#F43F5E" stroke="#BE123C" strokeWidth="3">3</text>
          <circle cx="34" cy="34" r="7" fill="#FACC15" />
          <circle cx="128" cy="34" r="7" fill="#FACC15" />
          <circle cx="126" cy="126" r="7" fill="#FACC15" />
        </>
      );

    case 'tooth':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 44 48 C 44 28, 72 28, 80 42 C 88 28, 116 28, 116 48 C 118 82, 110 128, 96 128 C 86 128, 84 102, 80 102 C 76 102, 74 128, 64 128 C 50 128, 42 82, 44 48 Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3.5" />
          <circle cx="68" cy="68" r="4" fill="#1E293B" />
          <circle cx="92" cy="68" r="4" fill="#1E293B" />
          <path d="M 73 80 Q 80 86 87 80" stroke="#0284C7" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'bath':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <circle cx="52" cy="66" r="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="80" cy="56" r="20" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="108" cy="68" r="15" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d="M 24 78 L 136 78 C 134 118, 116 126, 80 126 C 44 126, 26 118, 24 78 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
        </>
      );

    case 'feather':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF4FF" />
          <path d="M 36 128 Q 52 54 124 30 Q 112 104 36 128 Z" fill="#E879F9" stroke="#A21CAF" strokeWidth="3.5" />
          <path d="M 26 136 L 116 40" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'mother':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <circle cx="80" cy="70" r="38" fill="#7C2D12" />
          <circle cx="80" cy="74" r="30" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="69" cy="72" r="4" fill="#1E293B" />
          <circle cx="91" cy="72" r="4" fill="#1E293B" />
          <path d="M 70 86 Q 80 94 90 86" stroke="#BE123C" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 44 138 C 44 108, 116 108, 116 138 Z" fill="#EC4899" />
        </>
      );

    case 'father':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 40 138 C 40 106, 120 106, 120 138 Z" fill="#2563EB" />
          <circle cx="80" cy="68" r="32" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 48 62 C 50 32, 110 32, 112 62 C 96 52, 64 52, 48 62 Z" fill="#334155" />
          <circle cx="68" cy="68" r="4" fill="#1E293B" />
          <circle cx="92" cy="68" r="4" fill="#1E293B" />
          <path d="M 68 82 Q 80 90 92 82" stroke="#9A3412" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'weather':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <circle cx="98" cy="58" r="24" fill="#FACC15" stroke="#F59E0B" strokeWidth="3" />
          <path d="M 42 104 C 28 104, 24 84, 38 80 C 42 62, 70 60, 78 74 C 96 74, 102 104, 84 104 Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
          <path d="M 48 118 L 44 130 M 68 118 L 64 130 M 88 118 L 84 130" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );

    case 'king':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <polygon points="44,58 50,28 68,46 80,24 92,46 110,28 116,58" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="80" cy="92" r="34" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3" />
          <circle cx="68" cy="86" r="4.5" fill="#1E293B" />
          <circle cx="92" cy="86" r="4.5" fill="#1E293B" />
          <path d="M 68 102 Q 80 112 92 102" stroke="#B45309" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ring':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <circle cx="80" cy="92" r="36" fill="none" stroke="#FACC15" strokeWidth="14" />
          <polygon points="80,28 100,46 80,64 60,46" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
        </>
      );

    case 'wing':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 32 108 C 32 48, 86 30, 130 42 C 122 62, 108 72, 118 82 C 102 92, 92 96, 100 108 C 76 116, 48 118, 32 108 Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3.5" strokeLinejoin="round" />
        </>
      );

    case 'swing':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <line x1="24" y1="30" x2="136" y2="30" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <line x1="54" y1="32" x2="54" y2="112" stroke="#94A3B8" strokeWidth="4" />
          <line x1="106" y1="32" x2="106" y2="112" stroke="#94A3B8" strokeWidth="4" />
          <rect x="44" y="108" width="72" height="14" rx="6" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
        </>
      );

    case 'treasure':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <rect x="30" y="72" width="100" height="58" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <path d="M 30 72 C 30 40, 130 40, 130 72 Z" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="62" cy="70" r="8" fill="#FACC15" />
          <circle cx="80" cy="66" r="10" fill="#FDE047" />
          <circle cx="98" cy="70" r="8" fill="#FACC15" />
          <rect x="72" y="80" width="16" height="18" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2.5" />
        </>
      );

    case 'television':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <line x1="62" y1="34" x2="80" y2="54" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <line x1="98" y1="34" x2="80" y2="54" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <rect x="26" y="52" width="108" height="76" rx="16" fill="#6366F1" stroke="#3730A3" strokeWidth="3.5" />
          <rect x="38" y="64" width="66" height="52" rx="10" fill="#BAE6FD" />
          <circle cx="118" cy="78" r="6" fill="#FACC15" />
          <circle cx="118" cy="98" r="6" fill="#F43F5E" />
        </>
      );

    case 'measure':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <g transform="rotate(-24 80 80)">
            <rect x="20" y="60" width="120" height="40" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
            {[36, 52, 68, 84, 100, 116].map((x) => (
              <line key={x} x1={x} y1="60" x2={x} y2="76" stroke="#78350F" strokeWidth="3.5" />
            ))}
          </g>
        </>
      );

    case 'garage':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F1F5F9" />
          <polygon points="22,68 80,28 138,68" fill="#64748B" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="30" y="68" width="100" height="64" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="3.5" />
          <rect x="44" y="80" width="72" height="52" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <line x1="44" y1="96" x2="116" y2="96" stroke="#94A3B8" strokeWidth="3" />
          <line x1="44" y1="112" x2="116" y2="112" stroke="#94A3B8" strokeWidth="3" />
        </>
      );

    case 'rain':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 42 84 C 24 84, 22 58, 42 54 C 48 34, 86 30, 98 48 C 122 48, 128 84, 106 84 Z" fill="#93C5FD" stroke="#3B82F6" strokeWidth="3.5" />
          <path d="M 52 98 Q 58 114 52 122 Q 46 114 52 98 Z M 80 104 Q 86 120 80 128 Q 74 120 80 104 Z M 108 98 Q 114 114 108 122 Q 102 114 108 98 Z" fill="#38BDF8" />
        </>
      );

    case 'snail':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 28 118 L 122 118 C 134 118, 134 94, 118 94 L 108 104 L 36 104 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <line x1="118" y1="94" x2="124" y2="74" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="124" cy="72" r="4" fill="#1E293B" />
          <circle cx="72" cy="84" r="32" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
          <path d="M 72 84 C 72 72, 86 72, 86 84 C 86 98, 60 100, 58 82" stroke="#FEF3C7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'tree':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <rect x="68" y="88" width="24" height="48" rx="6" fill="#92400E" />
          <circle cx="56" cy="72" r="28" fill="#22C55E" />
          <circle cx="104" cy="72" r="28" fill="#22C55E" />
          <circle cx="80" cy="48" r="32" fill="#4ADE80" stroke="#16A34A" strokeWidth="3" />
        </>
      );

    case 'feet':
    case 'foot':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <ellipse cx="64" cy="96" rx="20" ry="30" transform="rotate(-12 64 96)" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3" />
          <circle cx="50" cy="58" r="7" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="64" cy="54" r="6" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="76" cy="58" r="5" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          {id === 'feet' && (
            <>
              <ellipse cx="106" cy="96" rx="18" ry="26" transform="rotate(12 106 96)" fill="#FFE2C8" stroke="#EA580C" strokeWidth="3" />
              <circle cx="96" cy="60" r="6" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
              <circle cx="110" cy="62" r="5.5" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
            </>
          )}
        </>
      );

    case 'seed':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 80 76 Q 76 48 58 46 Q 64 68 80 76 Z M 80 76 Q 84 48 102 46 Q 96 68 80 76 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          <path d="M 80 74 C 58 74, 52 108, 64 124 C 72 134, 88 134, 96 124 C 108 108, 102 74, 80 74 Z" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
        </>
      );

    case 'kite':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 80 108 Q 100 124 84 142" stroke="#64748B" strokeWidth="3.5" fill="none" />
          <polygon points="80,22 122,64 80,108 38,64" fill="#F43F5E" stroke="#BE123C" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="80,22 122,64 80,64" fill="#FACC15" />
          <polygon points="38,64 80,64 80,108" fill="#38BDF8" />
        </>
      );

    case 'bike':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <circle cx="44" cy="108" r="22" fill="none" stroke="#1E293B" strokeWidth="6" />
          <circle cx="116" cy="108" r="22" fill="none" stroke="#1E293B" strokeWidth="6" />
          <path d="M 44 108 L 72 72 L 104 72 L 116 108 M 72 72 L 84 108 L 44 108" stroke="#EC4899" strokeWidth="5.5" fill="none" strokeLinejoin="round" />
          <line x1="60" y1="64" x2="78" y2="64" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M 104 72 L 100 56 L 114 56" stroke="#1E293B" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      );

    default:
      return null;
  }
}
