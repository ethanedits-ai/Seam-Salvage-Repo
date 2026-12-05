import React from 'react';
import {
  CommissionAddonId,
  CommissionStyleId,
  CommissionVibeId,
  SvgPresetId,
} from '../types/store';

interface InlineProductSvgProps {
  preset: SvgPresetId;
  title?: string;
}

export const InlineProductSvg: React.FC<InlineProductSvgProps> = ({ preset, title }) => {
  return (
    <svg
      viewBox="0 0 360 270"
      className="w-full h-full object-cover select-none"
      role="img"
      aria-label={title ? `${title} handmade build illustration` : 'Handmade salvaged build illustration'}
    >
      <defs>
        <pattern id="grid-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="#38bdf8" opacity="0.28" />
        </pattern>
        <pattern id="camo-pat" width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" fill="#4f5d3c" />
          <path d="M0 14 Q12 6 24 14 T48 14 L48 28 Q34 22 18 30 T0 26 Z" fill="#323b25" />
          <circle cx="14" cy="38" r="8" fill="#7c7051" />
          <circle cx="38" cy="10" r="6" fill="#23291b" />
        </pattern>
        <pattern id="plaid-pat" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#b93142" />
          <rect x="0" y="0" width="18" height="36" fill="#18121a" opacity="0.6" />
          <rect x="0" y="0" width="36" height="18" fill="#18121a" opacity="0.6" />
        </pattern>
        <pattern id="knit-pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#d9cebe" />
          <path d="M4 2 L12 10 L20 2 M4 14 L12 22 L20 14" stroke="#a8947c" strokeWidth="2.5" fill="none" />
        </pattern>
      </defs>

      {/* Dark terminal cutting mat background */}
      <rect width="360" height="270" fill="#0c111b" />
      <rect width="360" height="270" fill="url(#grid-dots)" />
      <rect x="10" y="10" width="340" height="250" rx="6" fill="none" stroke="#2c3a54" strokeWidth="1.5" strokeDasharray="6 4" />

      {preset === 'waistband_dark_denim' && (
        <g>
          {/* Chain strap */}
          <path d="M72 105 C42 52, 118 28, 178 44" fill="none" stroke="#cbd5e1" strokeWidth="5" strokeDasharray="8 4" strokeLinecap="round" />
          <path d="M288 105 C318 52, 242 28, 182 44" fill="none" stroke="#cbd5e1" strokeWidth="5" strokeDasharray="8 4" strokeLinecap="round" />
          {/* Bag body */}
          <path d="M68 96 L292 96 L278 214 Q180 230 82 214 Z" fill="#202b44" stroke="#38bdf8" strokeWidth="1.8" />
          {/* Waistband top */}
          <rect x="64" y="84" width="232" height="30" rx="4" fill="#172034" stroke="#475569" strokeWidth="2" />
          {/* Contrast topstitching */}
          <line x1="68" y1="90" x2="292" y2="90" stroke="#b8ff3c" strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="68" y1="108" x2="292" y2="108" stroke="#b8ff3c" strokeWidth="1.6" strokeDasharray="5 3" />
          {/* Belt loops */}
          <rect x="104" y="80" width="16" height="38" rx="2" fill="#2c3a5c" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="240" y="80" width="16" height="38" rx="2" fill="#2c3a5c" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Center button + fly seam */}
          <circle cx="180" cy="99" r="7" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
          <path d="M180 114 L180 170 Q180 184 166 186" fill="none" stroke="#b8ff3c" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Side pockets */}
          <path d="M84 128 Q112 152 140 132" fill="none" stroke="#b8ff3c" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d="M276 128 Q248 152 220 132" fill="none" stroke="#b8ff3c" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Carabiner + neon tag */}
          <rect x="74" y="138" width="28" height="14" rx="2" fill="#f43f8e" />
          <text x="88" y="148" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">ESS</text>
          <rect x="241" y="114" width="14" height="28" rx="7" fill="none" stroke="#e2e8f0" strokeWidth="4" />
        </g>
      )}

      {preset === 'waistband_detail' && (
        <g>
          <rect x="52" y="54" width="256" height="162" rx="8" fill="#1e2942" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="60" y1="84" x2="300" y2="84" stroke="#b8ff3c" strokeWidth="2" strokeDasharray="7 4" />
          <line x1="60" y1="186" x2="300" y2="186" stroke="#b8ff3c" strokeWidth="2" strokeDasharray="7 4" />
          {/* Giant carabiner */}
          <rect x="108" y="96" width="44" height="78" rx="20" fill="none" stroke="#f8fafc" strokeWidth="8" />
          <line x1="152" y1="118" x2="152" y2="150" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
          {/* Chain links */}
          <ellipse cx="194" cy="135" rx="16" ry="9" fill="none" stroke="#e2e8f0" strokeWidth="4" />
          <ellipse cx="218" cy="135" rx="16" ry="9" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <ellipse cx="242" cy="135" rx="16" ry="9" fill="none" stroke="#e2e8f0" strokeWidth="4" />
          {/* Woven tag */}
          <rect x="210" y="64" width="54" height="22" rx="2" fill="#f43f8e" />
          <text x="237" y="79" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace" fontWeight="bold">1 OF 1</text>
        </g>
      )}

      {preset === 'carryall_camo_cargo' && (
        <g>
          <path d="M122 88 L122 52 Q180 42 238 52 L238 88" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
          <rect x="66" y="84" width="228" height="136" rx="8" fill="url(#camo-pat)" stroke="#b8ff3c" strokeWidth="1.8" />
          <rect x="74" y="82" width="212" height="12" rx="3" fill="#0f172a" />
          <line x1="80" y1="88" x2="280" y2="88" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="3 3" />
          <circle cx="268" cy="98" r="7" fill="#b8ff3c" stroke="#090c12" strokeWidth="2" />
          {/* Gusseted cargo pockets */}
          <rect x="86" y="114" width="84" height="84" rx="4" fill="url(#camo-pat)" stroke="#1e293b" strokeWidth="2" />
          <rect x="84" y="114" width="88" height="28" rx="3" fill="#3f4a30" stroke="#1e293b" strokeWidth="2" />
          <circle cx="128" cy="135" r="4" fill="#e2e8f0" />
          <rect x="190" y="114" width="84" height="84" rx="4" fill="url(#camo-pat)" stroke="#1e293b" strokeWidth="2" />
          <rect x="188" y="114" width="88" height="28" rx="3" fill="#3f4a30" stroke="#1e293b" strokeWidth="2" />
          <circle cx="232" cy="135" r="4" fill="#e2e8f0" />
          <rect x="172" y="176" width="16" height="26" rx="2" fill="#f43f8e" />
        </g>
      )}

      {preset === 'carryall_detail' && (
        <g>
          <rect x="56" y="50" width="248" height="170" rx="8" fill="url(#camo-pat)" stroke="#b8ff3c" strokeWidth="1.8" />
          <rect x="78" y="76" width="204" height="44" rx="6" fill="#23291b" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="88" y1="98" x2="270" y2="98" stroke="#e2e8f0" strokeWidth="4" strokeDasharray="5 4" />
          <rect x="214" y="88" width="20" height="20" rx="2" fill="#94a3b8" stroke="#090c12" strokeWidth="2" />
          <path d="M224 108 Q232 146 210 166" fill="none" stroke="#b8ff3c" strokeWidth="4" strokeLinecap="round" />
          <rect x="198" y="158" width="22" height="14" rx="5" fill="#090c12" stroke="#b8ff3c" strokeWidth="1.5" />
          <text x="120" y="162" fill="#f8fafc" fontSize="11" fontFamily="monospace" fontWeight="bold">RIPSTOP + PARACORD</text>
        </g>
      )}

      {preset === 'holster_vintage_denim' && (
        <g>
          <path d="M126 36 L142 86 M234 36 L218 86" stroke="#6481a8" strokeWidth="10" strokeLinecap="round" />
          <path d="M108 76 L252 76 L242 222 Q180 236 118 222 Z" fill="#6888b0" stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M106 76 L254 76 L242 138 Q180 156 118 138 Z" fill="#82a2c9" stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M114 82 L246 82 L236 132 Q180 148 124 132 Z" fill="none" stroke="#b8ff3c" strokeWidth="1.6" strokeDasharray="5 3" />
          <circle cx="180" cy="130" r="8" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <circle cx="122" cy="88" r="4" fill="#f59e0b" />
          <circle cx="238" cy="88" r="4" fill="#f59e0b" />
          <rect x="206" y="168" width="32" height="14" rx="2" fill="#f43f8e" />
          <text x="222" y="178" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">SEAM</text>
        </g>
      )}

      {preset === 'holster_detail' && (
        <g>
          <rect x="64" y="54" width="232" height="162" rx="8" fill="#6888b0" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="136" cy="135" r="28" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
          <circle cx="136" cy="135" r="10" fill="#94a3b8" />
          <circle cx="224" cy="135" r="28" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
          <circle cx="224" cy="135" r="14" fill="#475569" />
          <text x="180" y="196" textAnchor="middle" fill="#090c12" fontSize="11" fontFamily="monospace" fontWeight="bold">MAGNETIC SNAP + RIVETS</text>
        </g>
      )}

      {preset === 'bolster_buffalo_plaid' && (
        <g>
          <rect x="66" y="84" width="228" height="106" rx="46" fill="url(#plaid-pat)" stroke="#f43f8e" strokeWidth="1.8" />
          <ellipse cx="84" cy="137" rx="24" ry="52" fill="#233047" stroke="#94a3b8" strokeWidth="2" />
          <ellipse cx="276" cy="137" rx="24" ry="52" fill="#233047" stroke="#94a3b8" strokeWidth="2" />
          <line x1="180" y1="84" x2="180" y2="190" stroke="#b8ff3c" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M276 137 Q306 125 316 146" fill="none" stroke="#b8ff3c" strokeWidth="4" strokeLinecap="round" />
          <rect x="304" y="140" width="16" height="12" rx="4" fill="#090c12" stroke="#b8ff3c" strokeWidth="1.5" />
          <rect x="148" y="164" width="64" height="16" rx="2" fill="#090c12" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="180" y="175" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">PIPED SEAM</text>
        </g>
      )}

      {preset === 'bolster_detail' && (
        <g>
          <rect x="56" y="54" width="248" height="162" rx="8" fill="url(#plaid-pat)" stroke="#f43f8e" strokeWidth="1.8" />
          <rect x="88" y="110" width="184" height="50" rx="4" fill="#090c12" stroke="#b8ff3c" strokeWidth="2" />
          <text x="180" y="139" textAnchor="middle" fill="#b8ff3c" fontSize="12" fontFamily="monospace" fontWeight="bold">FLANNEL + DENIM CAPS</text>
        </g>
      )}

      {preset === 'tote_knit_upcycled' && (
        <g>
          <path d="M118 96 L118 44 Q180 34 242 44 L242 96" fill="none" stroke="#f43f8e" strokeWidth="11" strokeLinecap="round" />
          <path d="M84 92 L276 92 L264 224 L96 224 Z" fill="url(#knit-pat)" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="122" y="128" width="116" height="72" rx="4" fill="#3c5247" stroke="#b8ff3c" strokeWidth="1.8" />
          <path d="M94 114 L106 106 L118 114 L130 106 L142 114 L154 106 L166 114" fill="none" stroke="#f43f8e" strokeWidth="2.5" />
          <circle cx="118" cy="96" r="9" fill="#e2e8f0" stroke="#090c12" strokeWidth="2" />
          <rect x="164" y="182" width="32" height="14" rx="2" fill="#f43f8e" />
          <text x="180" y="192" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">PATCH</text>
        </g>
      )}

      {preset === 'tote_detail' && (
        <g>
          <rect x="56" y="54" width="248" height="162" rx="8" fill="url(#knit-pat)" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="96" y="96" width="168" height="80" rx="4" fill="#3c5247" stroke="#b8ff3c" strokeWidth="1.8" />
          <path d="M104 108 L116 100 L128 108 L140 100 L152 108 L164 100 L176 108 L188 100 L200 108 L212 100 L224 108 L236 100 L248 108" fill="none" stroke="#f43f8e" strokeWidth="3" />
          <text x="180" y="152" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace" fontWeight="bold">REINFORCED ZIGZAG</text>
        </g>
      )}
    </svg>
  );
};

interface CommissionBlueprintSvgProps {
  styleId: CommissionStyleId;
  vibeId: CommissionVibeId;
  addons: CommissionAddonId[];
}

const VIBE_COLORS: Record<CommissionVibeId, { fill: string; accent: string; stitch: string }> = {
  'dark-denim': { fill: '#202b44', accent: '#151d30', stitch: '#b8ff3c' },
  'vintage-denim': { fill: '#6485ad', accent: '#4d6a8f', stitch: '#38bdf8' },
  'camo-cargo': { fill: '#4f5d3c', accent: '#323b25', stitch: '#b8ff3c' },
  'buffalo-plaid': { fill: '#a82b3a', accent: '#1b141d', stitch: '#f8fafc' },
  'knit-upcycled': { fill: '#cfc3b2', accent: '#3c5247', stitch: '#f43f8e' },
};

export const CommissionBlueprintSvg: React.FC<CommissionBlueprintSvgProps> = ({
  styleId,
  vibeId,
  addons,
}) => {
  const palette = VIBE_COLORS[vibeId];
  const hasChain = addons.includes('chain-strap');
  const hasCarabiner = addons.includes('carabiner');
  const hasSnap = addons.includes('magnetic-snap');
  const hasTag = addons.includes('exterior-tag');
  const hasCord = addons.includes('cord-toggle');

  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full h-full select-none"
      role="img"
      aria-label="Live custom commission blueprint preview"
    >
      <defs>
        <pattern id="bp-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="220" rx="6" fill="#090c12" />
      <rect width="320" height="220" rx="6" fill="url(#bp-grid)" />

      {/* Chain strap addon */}
      {hasChain && (
        <path
          d="M78 86 C56 38, 264 38, 242 86"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="5"
          strokeDasharray="7 4"
          strokeLinecap="round"
        />
      )}

      {/* Main silhouette by style */}
      {styleId === 'waistband-bag' && (
        <g>
          <path d="M74 78 L246 78 L234 182 Q160 196 86 182 Z" fill={palette.fill} stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="70" y="68" width="180" height="24" rx="3" fill={palette.accent} stroke="#64748b" strokeWidth="1.5" />
          <line x1="76" y1="74" x2="244" y2="74" stroke={palette.stitch} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="98" y="65" width="14" height="30" rx="2" fill={palette.fill} stroke="#94a3b8" strokeWidth="1.3" />
          <rect x="208" y="65" width="14" height="30" rx="2" fill={palette.fill} stroke="#94a3b8" strokeWidth="1.3" />
        </g>
      )}

      {styleId === 'zippered-carryall' && (
        <g>
          <rect x="66" y="72" width="188" height="114" rx="8" fill={palette.fill} stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="72" y="70" width="176" height="12" rx="3" fill={palette.accent} stroke="#64748b" strokeWidth="1.5" />
          <line x1="80" y1="76" x2="240" y2="76" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="3 3" />
          <rect x="86" y="98" width="66" height="66" rx="4" fill={palette.accent} stroke={palette.stitch} strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="168" y="98" width="66" height="66" rx="4" fill={palette.accent} stroke={palette.stitch} strokeWidth="1.5" strokeDasharray="4 2" />
        </g>
      )}

      {styleId === 'custom-sleeve' && (
        <g>
          <path d="M102 58 L218 58 L210 186 Q160 198 110 186 Z" fill={palette.fill} stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M100 58 L220 58 L210 112 Q160 128 110 112 Z" fill={palette.accent} stroke="#64748b" strokeWidth="1.5" />
          <path d="M106 64 L214 64 L206 106 Q160 120 114 106 Z" fill="none" stroke={palette.stitch} strokeWidth="1.5" strokeDasharray="4 3" />
        </g>
      )}

      {styleId === 'bolster-pillow' && (
        <g>
          <rect x="58" y="78" width="204" height="86" rx="38" fill={palette.fill} stroke="#38bdf8" strokeWidth="1.8" />
          <ellipse cx="74" cy="121" rx="20" ry="43" fill={palette.accent} stroke="#94a3b8" strokeWidth="1.8" />
          <ellipse cx="246" cy="121" rx="20" ry="43" fill={palette.accent} stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="160" y1="78" x2="160" y2="164" stroke={palette.stitch} strokeWidth="2" strokeDasharray="4 3" />
        </g>
      )}

      {styleId === 'custom-mod' && (
        <g>
          <rect x="80" y="64" width="160" height="122" rx="6" fill={palette.fill} stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="96" y="82" width="58" height="44" rx="4" fill={palette.accent} stroke={palette.stitch} strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M168 92 L222 92 L222 152 L168 152 Z" fill="none" stroke={palette.stitch} strokeWidth="2" strokeDasharray="5 3" />
          <text x="195" y="126" textAnchor="middle" fill={palette.stitch} fontSize="11" fontFamily="monospace" fontWeight="bold">MOD</text>
        </g>
      )}

      {/* Magnetic snap */}
      {hasSnap && (
        <g>
          <circle cx="160" cy="112" r="9" fill="#e2e8f0" stroke="#090c12" strokeWidth="2" />
          <circle cx="160" cy="112" r="3" fill="#334155" />
        </g>
      )}

      {/* Carabiner */}
      {hasCarabiner && (
        <g>
          <rect x="216" y="92" width="14" height="28" rx="7" fill="none" stroke="#e2e8f0" strokeWidth="4" />
          <rect x="216" y="92" width="14" height="28" rx="7" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
        </g>
      )}

      {/* Exterior Tag Flex */}
      {hasTag && (
        <g>
          <rect x="82" y="142" width="38" height="15" rx="2" fill="#f43f8e" stroke="#090c12" strokeWidth="1.2" />
          <text x="101" y="152" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">ESS*</text>
        </g>
      )}

      {/* Cord & Toggle */}
      {hasCord && (
        <g>
          <path d="M236 144 Q264 136 270 158" fill="none" stroke="#b8ff3c" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="258" y="152" width="18" height="12" rx="4" fill="#090c12" stroke="#b8ff3c" strokeWidth="1.5" />
        </g>
      )}

      <text x="14" y="206" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
        CAD SCHEMATIC · {styleId.toUpperCase()}
      </text>
    </svg>
  );
};
