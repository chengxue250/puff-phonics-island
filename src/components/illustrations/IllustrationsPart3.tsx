import React from 'react';

/**
 * Storybook vector illustrations Part 3 (Island 2: E, U, B, D, G, H, J, L, R, V, W-whale).
 */
export function renderIllustrationPart3(id: string): React.ReactNode | null {
  switch (id) {
    case 'egg':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <ellipse cx="80" cy="134" rx="42" ry="9" fill="#FDE68A" />
          <path d="M 80 28 C 52 28, 42 74, 46 102 C 48 124, 64 134, 80 134 C 96 134, 112 124, 114 102 C 118 74, 108 28, 80 28 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="68" cy="86" r="4.5" fill="#1E293B" />
          <circle cx="92" cy="86" r="4.5" fill="#1E293B" />
          <ellipse cx="59" cy="94" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="101" cy="94" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7" />
          <path d="M 74 96 Q 80 103 86 96" stroke="#B45309" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'elephant':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <ellipse cx="36" cy="76" rx="24" ry="34" fill="#93C5FD" stroke="#3B82F6" strokeWidth="3" />
          <ellipse cx="124" cy="76" rx="24" ry="34" fill="#93C5FD" stroke="#3B82F6" strokeWidth="3" />
          <ellipse cx="38" cy="78" rx="13" ry="22" fill="#FBCFE8" opacity="0.7" />
          <ellipse cx="122" cy="78" rx="13" ry="22" fill="#FBCFE8" opacity="0.7" />
          <circle cx="80" cy="76" r="38" fill="#93C5FD" stroke="#3B82F6" strokeWidth="3.5" />
          <path d="M 80 86 Q 82 126 104 122" stroke="#60A5FA" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="65" cy="70" r="5" fill="#1E293B" />
          <circle cx="95" cy="70" r="5" fill="#1E293B" />
          <circle cx="66.5" cy="68.5" r="1.8" fill="#FFF" />
          <circle cx="96.5" cy="68.5" r="1.8" fill="#FFF" />
        </>
      );

    case 'bed':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <rect x="20" y="54" width="14" height="78" rx="6" fill="#B45309" />
          <rect x="126" y="76" width="14" height="56" rx="6" fill="#B45309" />
          <rect x="28" y="94" width="104" height="22" rx="6" fill="#D97706" />
          <rect x="34" y="72" width="32" height="22" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M 64 78 L 128 78 L 128 100 L 64 100 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="3" />
          <path d="M 64 78 Q 96 68 128 78" fill="#93C5FD" />
        </>
      );

    case 'pen':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <g transform="rotate(-38 80 80)">
            <rect x="34" y="68" width="84" height="24" rx="8" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
            <rect x="82" y="68" width="10" height="24" fill="#FDE047" />
            <polygon points="118,68 142,80 118,92" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="141" cy="80" r="3" fill="#1E293B" />
            <rect x="24" y="72" width="14" height="16" rx="5" fill="#94A3B8" />
          </g>
        </>
      );

    case 'umbrella':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F5F3FF" />
          <path d="M 80 34 L 80 122 C 80 134, 96 134, 96 122" stroke="#78350F" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M 24 84 C 24 38, 136 38, 136 84 Q 118 72 100 84 Q 80 72 60 84 Q 42 72 24 84 Z" fill="#A855F7" stroke="#7E22CE" strokeWidth="3.5" />
          <path d="M 80 44 Q 60 62 60 84 M 80 44 Q 100 62 100 84" stroke="#FDE047" strokeWidth="3.5" fill="none" />
          <circle cx="80" cy="36" r="5" fill="#FDE047" />
        </>
      );

    case 'duck':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <rect x="0" y="114" width="160" height="46" fill="#7DD3FC" opacity="0.65" />
          <ellipse cx="76" cy="100" rx="44" ry="26" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <circle cx="104" cy="64" r="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M 124 62 Q 146 64 136 74 Q 124 76 122 68 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="110" cy="58" r="4.5" fill="#1E293B" />
          <path d="M 56 96 Q 78 88 94 102 Q 74 114 56 96 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
        </>
      );

    case 'bus':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <line x1="14" y1="126" x2="146" y2="126" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <rect x="20" y="48" width="120" height="66" rx="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <rect x="30" y="60" width="26" height="24" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="64" y="60" width="26" height="24" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="98" y="60" width="32" height="24" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="132" cy="98" r="5" fill="#EF4444" />
          <circle cx="48" cy="116" r="14" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
          <circle cx="112" cy="116" r="14" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
        </>
      );

    case 'bug':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <ellipse cx="80" cy="92" rx="36" ry="34" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" />
          <line x1="80" y1="58" x2="80" y2="126" stroke="#1E293B" strokeWidth="3" />
          <circle cx="62" cy="82" r="6" fill="#1E293B" />
          <circle cx="98" cy="82" r="6" fill="#1E293B" />
          <circle cx="66" cy="108" r="5" fill="#1E293B" />
          <circle cx="94" cy="108" r="5" fill="#1E293B" />
          <circle cx="80" cy="52" r="20" fill="#1E293B" />
          <circle cx="72" cy="50" r="4" fill="#FFFFFF" />
          <circle cx="88" cy="50" r="4" fill="#FFFFFF" />
          <path d="M 70 36 Q 60 20 50 26 M 90 36 Q 100 20 110 26" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'ball':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <circle cx="80" cy="80" r="48" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3.5" />
          <path d="M 38 58 Q 80 80 38 102" fill="#FACC15" />
          <path d="M 122 58 Q 80 80 122 102" fill="#EF4444" />
          <circle cx="80" cy="80" r="14" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
        </>
      );

    case 'bear':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <circle cx="44" cy="46" r="16" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="44" cy="46" r="8" fill="#FDE68A" />
          <circle cx="116" cy="46" r="16" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="116" cy="46" r="8" fill="#FDE68A" />
          <circle cx="80" cy="86" r="44" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <ellipse cx="80" cy="98" rx="22" ry="16" fill="#FDE68A" />
          <circle cx="65" cy="76" r="5" fill="#1E293B" />
          <circle cx="95" cy="76" r="5" fill="#1E293B" />
          <ellipse cx="80" cy="92" rx="8" ry="6" fill="#451A03" />
          <path d="M 71 103 Q 80 110 89 103" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'banana':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 36 108 C 52 136, 118 128, 128 54 C 130 42, 122 32, 114 36 C 110 74, 78 100, 42 96 C 32 95, 32 102, 36 108 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="114" y="26" width="10" height="12" rx="3" fill="#78350F" transform="rotate(15 119 32)" />
        </>
      );

    case 'bee':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <ellipse cx="68" cy="54" rx="18" ry="24" transform="rotate(-22 68 54)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
          <ellipse cx="96" cy="54" rx="18" ry="24" transform="rotate(22 96 54)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
          <ellipse cx="80" cy="92" rx="40" ry="28" fill="#FACC15" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M 66 66 L 66 118 M 84 64 L 84 120 M 102 70 L 102 114" stroke="#1E293B" strokeWidth="9" />
          <circle cx="54" cy="86" r="4.5" fill="#1E293B" />
          <path d="M 48 98 Q 54 103 60 98" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'dog':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <ellipse cx="38" cy="80" rx="16" ry="32" transform="rotate(15 38 80)" fill="#92400E" />
          <ellipse cx="122" cy="80" rx="16" ry="32" transform="rotate(-15 122 80)" fill="#92400E" />
          <circle cx="80" cy="84" r="40" fill="#FDBA74" stroke="#9A3412" strokeWidth="3.5" />
          <circle cx="65" cy="76" r="5" fill="#1E293B" />
          <circle cx="95" cy="76" r="5" fill="#1E293B" />
          <ellipse cx="80" cy="90" rx="9" ry="7" fill="#1E293B" />
          <path d="M 76 102 Q 80 116 84 102 Z" fill="#FB7185" />
          <path d="M 68 100 Q 74 106 80 98 Q 86 106 92 100" stroke="#7C2D12" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'drum':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <line x1="40" y1="30" x2="72" y2="62" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <circle cx="72" cy="62" r="6" fill="#FACC15" />
          <line x1="120" y1="30" x2="88" y2="62" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <circle cx="88" cy="62" r="6" fill="#FACC15" />
          <rect x="34" y="68" width="92" height="58" rx="10" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <ellipse cx="80" cy="68" rx="46" ry="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
          <path d="M 38 76 L 58 122 L 80 78 L 102 122 L 122 76" stroke="#FACC15" strokeWidth="4" fill="none" />
        </>
      );

    case 'door':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <rect x="44" y="24" width="72" height="114" rx="10" fill="#D97706" stroke="#78350F" strokeWidth="4" />
          <rect x="56" y="38" width="48" height="36" rx="5" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <rect x="56" y="84" width="48" height="40" rx="5" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="102" cy="84" r="6" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
        </>
      );

    case 'dinosaur':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 30 116 Q 62 118 82 96 Q 92 66 96 44 C 102 30, 128 32, 128 52 C 128 66, 108 66, 106 78 C 110 98, 102 126, 76 126 L 34 126 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
          <path d="M 86 44 L 78 48 L 86 56 L 78 62 L 84 72" stroke="#FACC15" strokeWidth="5" fill="none" strokeLinejoin="round" />
          <circle cx="114" cy="46" r="4.5" fill="#1E293B" />
          <rect x="64" y="120" width="14" height="16" rx="5" fill="#16A34A" />
          <rect x="90" y="120" width="14" height="16" rx="5" fill="#16A34A" />
        </>
      );

    case 'goat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F7FEE7" />
          <path d="M 58 46 Q 48 22 36 30 M 102 46 Q 112 22 124 30" stroke="#94A3B8" strokeWidth="7" fill="none" strokeLinecap="round" />
          <ellipse cx="42" cy="66" rx="14" ry="7" transform="rotate(-25 42 66)" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="118" cy="66" rx="14" ry="7" transform="rotate(25 118 66)" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <path d="M 48 56 C 48 40, 112 40, 112 56 C 112 96, 98 118, 80 120 C 62 118, 48 96, 48 56 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
          <path d="M 70 118 L 80 138 L 90 118 Z" fill="#CBD5E1" />
          <circle cx="66" cy="76" r="4.5" fill="#1E293B" />
          <circle cx="94" cy="76" r="4.5" fill="#1E293B" />
          <path d="M 74 96 Q 80 102 86 96" stroke="#64748B" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'grape':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FAF5FF" />
          <path d="M 80 42 L 80 24" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M 80 34 Q 106 20 110 38 Q 92 46 80 34 Z" fill="#22C55E" />
          {[
            [56, 62], [80, 62], [104, 62],
            [64, 84], [88, 84], [102, 84],
            [70, 106], [92, 106],
            [80, 126],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="14" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
          ))}
        </>
      );

    case 'gift':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <rect x="34" y="62" width="92" height="72" rx="10" fill="#F43F5E" stroke="#BE123C" strokeWidth="3.5" />
          <rect x="28" y="48" width="104" height="22" rx="8" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <rect x="72" y="48" width="16" height="86" fill="#FACC15" />
          <path d="M 80 48 C 56 20, 44 46, 72 48 M 80 48 C 104 20, 116 46, 88 48" stroke="#FACC15" strokeWidth="8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'girl':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <circle cx="42" cy="76" r="16" fill="#7C2D12" />
          <circle cx="118" cy="76" r="16" fill="#7C2D12" />
          <circle cx="80" cy="72" r="36" fill="#7C2D12" />
          <circle cx="80" cy="78" r="28" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 52 70 Q 80 54 108 70" fill="#7C2D12" />
          <circle cx="69" cy="78" r="4" fill="#1E293B" />
          <circle cx="91" cy="78" r="4" fill="#1E293B" />
          <path d="M 71 91 Q 80 99 89 91" stroke="#E11D48" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 48 138 L 62 108 L 98 108 L 112 138 Z" fill="#EC4899" />
        </>
      );

    case 'hat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 46 96 C 46 42, 114 42, 114 96 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="3.5" />
          <rect x="46" y="82" width="68" height="14" fill="#FACC15" />
          <ellipse cx="80" cy="102" rx="60" ry="16" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" />
        </>
      );

    case 'horse':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <polygon points="52,48 58,24 72,44" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <polygon points="108,48 102,24 88,44" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <rect x="48" y="42" width="64" height="84" rx="28" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <ellipse cx="80" cy="106" rx="28" ry="20" fill="#FDE68A" />
          <circle cx="66" cy="70" r="4.5" fill="#1E293B" />
          <circle cx="94" cy="70" r="4.5" fill="#1E293B" />
          <circle cx="70" cy="102" r="4" fill="#78350F" />
          <circle cx="90" cy="102" r="4" fill="#78350F" />
        </>
      );

    case 'house':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <rect x="34" y="76" width="92" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
          <polygon points="20,80 80,28 140,80" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="68" y="96" width="24" height="38" rx="4" fill="#92400E" />
          <rect x="44" y="88" width="18" height="18" rx="3" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
          <rect x="98" y="88" width="18" height="18" rx="3" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
        </>
      );

    case 'heart':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <path d="M 80 134 C 34 104, 24 68, 42 46 C 56 30, 74 42, 80 54 C 86 42, 104 30, 118 46 C 136 68, 126 104, 80 134 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="4" />
          <ellipse cx="56" cy="60" rx="8" ry="12" transform="rotate(-24 56 60)" fill="#FDA4AF" opacity="0.65" />
        </>
      );

    case 'jam':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <rect x="42" y="54" width="76" height="78" rx="18" fill="#F43F5E" stroke="#BE123C" strokeWidth="3.5" />
          <rect x="48" y="36" width="64" height="18" rx="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          <rect x="52" y="76" width="56" height="34" rx="8" fill="#FFFFFF" />
          <text x="61" y="99" fontSize="18" fontWeight="900" fill="#BE123C">JAM</text>
        </>
      );

    case 'jellyfish':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 52 90 Q 44 114 54 134 M 70 92 Q 66 116 74 138 M 90 92 Q 94 116 86 138 M 108 90 Q 116 114 106 134" stroke="#F472B6" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M 36 88 C 36 34, 124 34, 124 88 Q 102 98 80 88 Q 58 98 36 88 Z" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3.5" />
          <circle cx="66" cy="68" r="4.5" fill="#1E293B" />
          <circle cx="94" cy="68" r="4.5" fill="#1E293B" />
          <path d="M 74 78 Q 80 84 86 78" stroke="#9D174D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'juice':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 94 56 L 108 24 L 122 24" stroke="#22C55E" strokeWidth="6" fill="none" strokeLinecap="round" />
          <polygon points="48,54 112,54 102,134 58,134" fill="#FB923C" stroke="#EA580C" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="48" cy="54" r="14" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" />
        </>
      );

    case 'jeep':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <rect x="28" y="76" width="104" height="38" rx="8" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
          <path d="M 48 76 L 56 46 L 116 46 L 120 76" fill="none" stroke="#15803D" strokeWidth="5" strokeLinejoin="round" />
          <rect x="60" y="52" width="44" height="22" rx="4" fill="#BAE6FD" />
          <circle cx="50" cy="116" r="16" fill="#1E293B" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="110" cy="116" r="16" fill="#1E293B" stroke="#CBD5E1" strokeWidth="4" />
        </>
      );

    case 'lion':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <circle key={deg} cx="80" cy="36" r="16" fill="#EA580C" transform={`rotate(${deg} 80 82)`} />
          ))}
          <circle cx="80" cy="82" r="36" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <circle cx="67" cy="76" r="4.8" fill="#1E293B" />
          <circle cx="93" cy="76" r="4.8" fill="#1E293B" />
          <polygon points="74,86 86,86 80,94" fill="#9A3412" />
          <path d="M 70 98 Q 75 104 80 96 Q 85 104 90 98" stroke="#9A3412" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'lemon':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 28 84 C 36 42, 124 42, 132 84 C 124 126, 36 126, 28 84 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M 110 54 Q 130 34 134 52 Q 120 60 110 54 Z" fill="#22C55E" />
          <circle cx="66" cy="82" r="4.2" fill="#1E293B" />
          <circle cx="94" cy="82" r="4.2" fill="#1E293B" />
          <path d="M 74 94 Q 80 100 86 94" stroke="#A16207" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'leaf':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 32 126 C 32 62, 74 30, 128 34 C 128 88, 96 126, 32 126 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
          <path d="M 24 134 L 114 48 M 62 96 L 62 66 M 84 76 L 110 76" stroke="#DCFCE7" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'lamp':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <polygon points="48,34 112,34 128,84 32,84" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="74" y="84" width="12" height="40" fill="#94A3B8" />
          <ellipse cx="80" cy="128" rx="34" ry="10" fill="#475569" />
          <line x1="96" y1="84" x2="96" y2="102" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="96" cy="105" r="4.5" fill="#EF4444" />
        </>
      );

    case 'rabbit':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <ellipse cx="62" cy="44" rx="12" ry="30" transform="rotate(-10 62 44)" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <ellipse cx="62" cy="44" rx="5.5" ry="20" transform="rotate(-10 62 44)" fill="#FBCFE8" />
          <ellipse cx="98" cy="44" rx="12" ry="30" transform="rotate(10 98 44)" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <ellipse cx="98" cy="44" rx="5.5" ry="20" transform="rotate(10 98 44)" fill="#FBCFE8" />
          <circle cx="80" cy="96" r="38" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
          <circle cx="67" cy="90" r="4.8" fill="#1E293B" />
          <circle cx="93" cy="90" r="4.8" fill="#1E293B" />
          <ellipse cx="80" cy="100" rx="6" ry="4" fill="#F472B6" />
          <path d="M 72 108 Q 76 113 80 107 Q 84 113 88 108" stroke="#64748B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'rainbow':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 22 114 A 58 58 0 0 1 138 114" stroke="#EF4444" strokeWidth="11" fill="none" />
          <path d="M 33 114 A 47 47 0 0 1 127 114" stroke="#F59E0B" strokeWidth="11" fill="none" />
          <path d="M 44 114 A 36 36 0 0 1 116 114" stroke="#FACC15" strokeWidth="11" fill="none" />
          <path d="M 55 114 A 25 25 0 0 1 105 114" stroke="#22C55E" strokeWidth="11" fill="none" />
          <path d="M 66 114 A 14 14 0 0 1 94 114" stroke="#3B82F6" strokeWidth="11" fill="none" />
          <circle cx="32" cy="118" r="14" fill="#FFFFFF" />
          <circle cx="128" cy="118" r="14" fill="#FFFFFF" />
        </>
      );

    case 'robot':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <line x1="80" y1="22" x2="80" y2="42" stroke="#64748B" strokeWidth="5" />
          <circle cx="80" cy="20" r="7" fill="#EF4444" />
          <rect x="44" y="42" width="72" height="48" rx="14" fill="#94A3B8" stroke="#334155" strokeWidth="3.5" />
          <circle cx="64" cy="62" r="7" fill="#38BDF8" />
          <circle cx="96" cy="62" r="7" fill="#38BDF8" />
          <rect x="62" y="76" width="36" height="7" rx="3" fill="#FDE047" />
          <rect x="50" y="96" width="60" height="42" rx="10" fill="#64748B" stroke="#334155" strokeWidth="3" />
          <circle cx="80" cy="116" r="10" fill="#22C55E" />
        </>
      );

    case 'rocket':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#1E1B4B" />
          <circle cx="28" cy="34" r="3" fill="#FDE047" />
          <circle cx="130" cy="46" r="4" fill="#93C5FD" />
          <polygon points="56,104 34,126 58,120" fill="#EF4444" />
          <polygon points="104,104 126,126 102,120" fill="#EF4444" />
          <path d="M 80 22 C 56 44, 54 88, 56 116 L 104 116 C 106 88, 104 44, 80 22 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M 65 44 Q 80 22 95 44 Z" fill="#EF4444" />
          <circle cx="80" cy="74" r="14" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="3" />
          <path d="M 68 118 Q 80 144 92 118 Z" fill="#F59E0B" />
        </>
      );

    case 'van':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F5F3FF" />
          <path d="M 22 64 C 22 54, 30 50, 42 50 L 98 50 L 124 74 L 138 78 L 138 112 L 22 112 Z" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="88,58 114,76 88,76" fill="#BAE6FD" />
          <rect x="36" y="58" width="42" height="22" rx="4" fill="#DDD6FE" />
          <circle cx="48" cy="116" r="14" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
          <circle cx="114" cy="116" r="14" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
        </>
      );

    case 'violin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <g transform="rotate(32 80 80)">
            <rect x="75" y="18" width="10" height="46" rx="4" fill="#451A03" />
            <ellipse cx="80" cy="84" rx="22" ry="18" fill="#D97706" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="80" cy="112" rx="28" ry="22" fill="#D97706" stroke="#78350F" strokeWidth="3" />
            <line x1="80" y1="24" x2="80" y2="124" stroke="#FEF3C7" strokeWidth="2.5" />
          </g>
        </>
      );

    case 'vest':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F5F3FF" />
          <path d="M 46 34 L 66 34 L 80 62 L 94 34 L 114 34 L 122 68 L 112 76 L 116 128 L 44 128 L 48 76 L 38 68 Z" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="80" y1="62" x2="80" y2="128" stroke="#5B21B6" strokeWidth="3" />
          <circle cx="80" cy="82" r="4" fill="#FDE047" />
          <circle cx="80" cy="102" r="4" fill="#FDE047" />
        </>
      );

    case 'volcano':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <circle cx="80" cy="36" r="14" fill="#F97316" />
          <circle cx="64" cy="44" r="10" fill="#FACC15" />
          <circle cx="96" cy="44" r="10" fill="#EF4444" />
          <polygon points="22,134 62,56 98,56 138,134" fill="#78350F" stroke="#451A03" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 62 56 L 72 86 L 82 68 L 94 90 L 98 56 Z" fill="#EF4444" />
        </>
      );

    case 'whale':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          {/* Water spout */}
          <path d="M 74 52 Q 66 32 52 38 M 74 52 Q 82 32 96 38" stroke="#38BDF8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 28 96 C 28 54, 108 50, 114 92 L 138 78 L 132 104 L 142 114 L 110 112 C 92 122, 28 122, 28 96 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 32 104 Q 68 118 100 108 Q 70 124 32 104 Z" fill="#DBEAFE" />
          <circle cx="54" cy="88" r="4.5" fill="#1E293B" />
        </>
      );

    default:
      return null;
  }
}
