import React from 'react';

/**
 * Storybook vector illustrations Part 5 (Rest of Island 4 + Island 5 Diphthongs, R-Controlled & Schwa).
 */
export function renderIllustrationPart5(id: string): React.ReactNode | null {
  switch (id) {
    case 'pie':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 28 84 L 132 84 L 118 120 L 42 120 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 24 84 C 30 48, 130 48, 136 84 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" />
          <path d="M 48 64 L 64 82 M 74 56 L 90 82 M 102 64 L 114 82" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'icecream':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <polygon points="54,82 106,82 80,140" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="64" cy="70" r="20" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="96" cy="70" r="20" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="80" cy="48" r="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="80" cy="24" r="7" fill="#EF4444" />
        </>
      );

    case 'boat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <line x1="80" y1="30" x2="80" y2="94" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <polygon points="82,34 124,84 82,84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <polygon points="78,44 46,84 78,84" fill="#FB923C" />
          <path d="M 24 94 L 136 94 C 128 122, 32 122, 24 94 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
        </>
      );

    case 'coat':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 52 38 L 24 72 L 40 84 L 50 70 L 46 130 L 114 130 L 110 70 L 120 84 L 136 72 L 108 38 L 90 34 L 80 54 L 70 34 Z" fill="#F97316" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="80" y1="54" x2="80" y2="130" stroke="#C2410C" strokeWidth="3" />
          <circle cx="72" cy="82" r="4" fill="#FEF08A" />
          <circle cx="72" cy="102" r="4" fill="#FEF08A" />
        </>
      );

    case 'snowman':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <circle cx="80" cy="108" r="30" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
          <circle cx="80" cy="64" r="22" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
          <rect x="64" y="24" width="32" height="20" rx="4" fill="#1E293B" />
          <rect x="54" y="42" width="52" height="6" rx="3" fill="#EF4444" />
          <circle cx="73" cy="60" r="3.5" fill="#1E293B" />
          <circle cx="87" cy="60" r="3.5" fill="#1E293B" />
          <polygon points="80,64 98,68 80,72" fill="#F97316" />
          <rect x="60" y="82" width="40" height="8" rx="4" fill="#EF4444" />
        </>
      );

    case 'balloon':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EEF2FF" />
          <path d="M 80 104 Q 72 122 86 138" stroke="#64748B" strokeWidth="3.5" fill="none" />
          <ellipse cx="80" cy="64" rx="36" ry="42" fill="#EF4444" stroke="#B91C1C" strokeWidth="3.5" />
          <polygon points="74,104 86,104 80,112" fill="#EF4444" />
          <ellipse cx="64" cy="48" rx="7" ry="13" transform="rotate(-20 64 48)" fill="#FCA5A5" opacity="0.7" />
        </>
      );

    case 'spoon':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F1F5F9" />
          <g transform="rotate(36 80 80)">
            <rect x="74" y="68" width="12" height="68" rx="6" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
            <ellipse cx="80" cy="48" rx="20" ry="28" fill="#CBD5E1" stroke="#475569" strokeWidth="3.5" />
          </g>
        </>
      );

    case 'boot':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <path d="M 52 34 L 94 34 L 94 88 L 122 96 C 134 100, 134 124, 118 124 L 46 124 L 46 34 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="44" y="116" width="84" height="10" rx="5" fill="#78350F" />
        </>
      );

    case 'book':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F5F3FF" />
          <rect x="34" y="30" width="92" height="104" rx="10" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="3.5" />
          <rect x="46" y="30" width="10" height="104" fill="#6D28D9" />
          <rect x="64" y="48" width="48" height="32" rx="6" fill="#FEF08A" />
          <line x1="68" y1="96" x2="108" y2="96" stroke="#DDD6FE" strokeWidth="5" strokeLinecap="round" />
        </>
      );

    case 'cookie':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <circle cx="80" cy="80" r="46" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
          <circle cx="62" cy="64" r="6" fill="#451A03" />
          <circle cx="96" cy="60" r="5.5" fill="#451A03" />
          <circle cx="78" cy="86" r="6.5" fill="#451A03" />
          <circle cx="56" cy="96" r="5" fill="#451A03" />
          <circle cx="102" cy="96" r="6" fill="#451A03" />
        </>
      );

    case 'wood':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <rect x="26" y="62" width="96" height="44" rx="10" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />
          <ellipse cx="122" cy="84" rx="14" ry="22" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" />
          <ellipse cx="122" cy="84" rx="6" ry="10" fill="none" stroke="#B45309" strokeWidth="2.5" />
        </>
      );

    case 'unicorn':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <polygon points="74,48 84,16 92,48" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M 46 66 Q 30 82 44 102" stroke="#F472B6" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M 46 60 Q 62 40 94 50 L 122 76 C 128 84, 118 98, 104 94 L 90 88 L 90 128 L 52 128 Z" fill="#FFFFFF" stroke="#A855F7" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="88" cy="68" r="4.5" fill="#1E293B" />
        </>
      );

    case 'cube':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <polygon points="80,28 128,54 80,80 32,54" fill="#FACC15" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="32,54 80,80 80,132 32,106" fill="#3B82F6" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="128,54 80,80 80,132 128,106" fill="#F43F5E" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
        </>
      );

    case 'music':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <path d="M 60 112 L 60 44 L 116 32 L 116 100" stroke="#EC4899" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="48" cy="112" rx="16" ry="12" fill="#EC4899" />
          <ellipse cx="104" cy="100" rx="16" ry="12" fill="#8B5CF6" />
        </>
      );

    case 'tube':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F0F9FF" />
          <g transform="rotate(-32 80 80)">
            <rect x="34" y="64" width="84" height="34" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
            <rect x="118" y="72" width="16" height="18" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <rect x="24" y="62" width="12" height="38" rx="3" fill="#0284C7" />
          </g>
        </>
      );

    case 'owl':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <ellipse cx="80" cy="86" rx="42" ry="46" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          <ellipse cx="80" cy="104" rx="26" ry="22" fill="#FDE68A" />
          <circle cx="62" cy="68" r="16" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
          <circle cx="98" cy="68" r="16" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
          <circle cx="64" cy="68" r="7" fill="#1E293B" />
          <circle cx="96" cy="68" r="7" fill="#1E293B" />
          <polygon points="73,78 87,78 80,90" fill="#F59E0B" />
        </>
      );

    case 'cloud':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 40 108 C 20 108, 18 78, 38 74 C 46 46, 92 42, 106 66 C 134 66, 138 108, 114 108 Z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3.5" />
          <circle cx="68" cy="84" r="4" fill="#1E293B" />
          <circle cx="92" cy="84" r="4" fill="#1E293B" />
          <path d="M 74 94 Q 80 100 86 94" stroke="#0284C7" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'crown':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <polygon points="26,114 34,50 62,80 80,38 98,80 126,50 134,114" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="80" cy="94" r="8" fill="#EF4444" />
          <circle cx="52" cy="96" r="6" fill="#3B82F6" />
          <circle cx="108" cy="96" r="6" fill="#22C55E" />
        </>
      );

    case 'coin':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <circle cx="80" cy="80" r="46" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="80" cy="80" r="34" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M 80 54 L 86 70 L 102 72 L 90 83 L 94 100 L 80 91 L 66 100 L 70 83 L 58 72 L 74 70 Z" fill="#CA8A04" />
        </>
      );

    case 'boy':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <path d="M 46 138 C 46 108, 114 108, 114 138 Z" fill="#38BDF8" />
          <circle cx="80" cy="74" r="30" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 50 66 C 54 36, 108 36, 110 66 C 94 56, 66 56, 50 66 Z" fill="#78350F" />
          <circle cx="69" cy="74" r="4" fill="#1E293B" />
          <circle cx="91" cy="74" r="4" fill="#1E293B" />
          <path d="M 71 87 Q 80 95 89 87" stroke="#C2410C" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );

    case 'toy':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF1F2" />
          <rect x="44" y="88" width="72" height="40" rx="8" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="54" y="54" width="52" height="36" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <polygon points="80,22 106,54 54,54" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
        </>
      );

    case 'oyster':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 28 84 C 36 38, 124 38, 132 84 Z" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="3.5" />
          <path d="M 28 88 C 36 130, 124 130, 132 88 Z" fill="#A78BFA" stroke="#6D28D9" strokeWidth="3.5" />
          <circle cx="80" cy="86" r="16" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="3" />
        </>
      );

    case 'shark':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 68 62 L 80 34 L 94 64 Z" fill="#64748B" />
          <path d="M 24 88 C 46 56, 114 58, 134 86 C 118 112, 54 114, 24 88 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3.5" />
          <path d="M 52 102 Q 92 112 124 94" fill="#FFFFFF" />
          <circle cx="110" cy="78" r="4.5" fill="#1E293B" />
        </>
      );

    case 'jar':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <rect x="46" y="48" width="68" height="84" rx="18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
          <rect x="52" y="32" width="56" height="16" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <circle cx="68" cy="96" r="10" fill="#F43F5E" />
          <circle cx="92" cy="100" r="10" fill="#FACC15" />
          <circle cx="80" cy="80" r="10" fill="#22C55E" />
        </>
      );

    case 'corn':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FEFCE8" />
          <ellipse cx="80" cy="74" rx="24" ry="48" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M 48 128 Q 44 76 62 72 Q 66 106 80 128 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path d="M 112 128 Q 116 76 98 72 Q 94 106 80 128 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        </>
      );

    case 'fork':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F1F5F9" />
          <rect x="74" y="76" width="12" height="62" rx="6" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <path d="M 56 28 L 56 68 Q 56 80 80 80 Q 104 80 104 68 L 104 28 M 72 28 L 72 64 M 88 28 L 88 64" stroke="#475569" strokeWidth="7" fill="none" strokeLinecap="round" />
        </>
      );

    case 'acorn':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 80 42 L 80 24" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <path d="M 48 70 C 48 112, 66 130, 80 136 C 94 130, 112 112, 112 70 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" />
          <path d="M 38 72 C 38 42, 122 42, 122 72 Z" fill="#78350F" />
        </>
      );

    case 'bird':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <ellipse cx="82" cy="88" rx="38" ry="30" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <polygon points="118,80 138,86 118,94" fill="#F59E0B" />
          <polygon points="44,82 22,68 28,94" fill="#0284C7" />
          <path d="M 62 86 Q 82 72 96 90 Q 76 106 62 86 Z" fill="#7DD3FC" />
          <circle cx="102" cy="78" r="4.5" fill="#1E293B" />
        </>
      );

    case 'shirt':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F5F3FF" />
          <path d="M 54 34 L 22 60 L 38 82 L 50 72 L 50 130 L 110 130 L 110 72 L 122 82 L 138 60 L 106 34 Q 80 48 54 34 Z" fill="#A855F7" stroke="#6B21A8" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="80" cy="84" r="12" fill="#FDE047" />
        </>
      );

    case 'fern':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 40 132 Q 72 78 122 32" stroke="#15803D" strokeWidth="6" fill="none" strokeLinecap="round" />
          {[
            [56, 108], [72, 90], [88, 72], [104, 54],
          ].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x - 14} cy={y - 6} rx="14" ry="6" transform={`rotate(24 ${x - 14} ${y - 6})`} fill="#22C55E" />
              <ellipse cx={x + 14} cy={y + 8} rx="14" ry="6" transform={`rotate(-18 ${x + 14} ${y + 8})`} fill="#4ADE80" />
            </g>
          ))}
        </>
      );

    case 'deer':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <path d="M 58 52 L 46 24 M 52 38 L 36 34 M 102 52 L 114 24 M 108 38 L 124 34" stroke="#78350F" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <ellipse cx="80" cy="88" rx="34" ry="38" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
          <ellipse cx="80" cy="108" rx="18" ry="14" fill="#FEF3C7" />
          <circle cx="67" cy="82" r="4.5" fill="#1E293B" />
          <circle cx="93" cy="82" r="4.5" fill="#1E293B" />
          <ellipse cx="80" cy="102" rx="7" ry="5" fill="#451A03" />
        </>
      );

    case 'ear':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FFF7ED" />
          <path d="M 62 40 C 108 26, 122 86, 94 122 C 74 140, 52 124, 58 106 C 62 94, 76 92, 74 78 C 72 64, 56 64, 62 40 Z" fill="#FFE2C8" stroke="#EA580C" strokeWidth="4" />
          <path d="M 74 56 C 98 54, 98 92, 78 106" stroke="#EA580C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'tear':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#E0F2FE" />
          <path d="M 80 26 C 52 72, 40 94, 48 114 C 56 134, 104 134, 112 114 C 120 94, 108 72, 80 26 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <ellipse cx="66" cy="96" rx="6" ry="14" transform="rotate(-16 66 96)" fill="#E0F2FE" opacity="0.8" />
        </>
      );

    case 'beard':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#F1F5F9" />
          <circle cx="80" cy="68" r="34" fill="#FFE2C8" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="68" cy="62" r="4" fill="#1E293B" />
          <circle cx="92" cy="62" r="4" fill="#1E293B" />
          <path d="M 46 74 C 44 122, 66 138, 80 138 C 94 138, 116 122, 114 74 Q 96 86 80 78 Q 64 86 46 74 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
        </>
      );

    case 'hair':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#FDF2F8" />
          <path d="M 40 124 C 34 52, 54 28, 80 28 C 106 28, 126 52, 120 124 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" />
          <circle cx="80" cy="84" r="28" fill="#FFE2C8" />
          <path d="M 52 74 Q 80 54 108 74" fill="#F59E0B" />
          <circle cx="70" cy="84" r="4" fill="#1E293B" />
          <circle cx="90" cy="84" r="4" fill="#1E293B" />
          <path d="M 73 96 Q 80 102 87 96" stroke="#C2410C" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );

    case 'sofa':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#ECFDF5" />
          <rect x="30" y="54" width="100" height="44" rx="14" fill="#10B981" stroke="#047857" strokeWidth="3.5" />
          <rect x="20" y="76" width="20" height="44" rx="8" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <rect x="120" y="76" width="20" height="44" rx="8" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <rect x="36" y="88" width="88" height="32" rx="8" fill="#6EE7B7" stroke="#047857" strokeWidth="3" />
        </>
      );

    case 'camera':
      return (
        <>
          <rect width="160" height="160" rx="28" fill="#EFF6FF" />
          <rect x="58" y="40" width="44" height="18" rx="6" fill="#334155" />
          <rect x="26" y="54" width="108" height="72" rx="16" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3.5" />
          <circle cx="80" cy="90" r="24" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" />
          <circle cx="80" cy="90" r="12" fill="#38BDF8" />
          <circle cx="114" cy="68" r="5" fill="#FACC15" />
        </>
      );

    default:
      return null;
  }
}
