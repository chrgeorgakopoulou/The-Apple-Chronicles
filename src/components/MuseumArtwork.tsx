import { useState } from 'react';
import type { StoryScene, SymbolConcept } from '../types';

interface MuseumImageProps {
  src: string;
  alt: string;
  focalPosition?: string;
  className?: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
}

export function MuseumImage({
  src,
  alt,
  focalPosition = '50% 50%',
  className = '',
  aspectClass = 'aspect-[16/9]',
  fit = 'cover',
}: MuseumImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#f3ecde] to-[#e5dac4] text-center p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="max-w-xs space-y-2">
          <div className="mx-auto h-10 w-10 text-[#8e1f1c]">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M20 11c0-4 2-7 6-8" />
              <path d="M20 11c3-4 7-4 9-2-2 4-6 5-9 2Z" fill="#1f4b37" stroke="#1f4b37" />
              <path
                d="M20 13c-3-3-11-3-13 5-2 9 4 17 9 17 2 0 3-1 4-1s2 1 4 1c5 0 11-8 9-17-2-8-10-8-13-5Z"
                fill="#8e1f1c"
                fillOpacity="0.14"
              />
            </svg>
          </div>
          <p className="text-xs text-[#5c5047]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${fit === 'contain' ? 'bg-[#f6f1e3]' : 'bg-[#efe7d7]'} ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition: focalPosition }}
        className={`h-full w-full ${fit === 'contain' ? 'object-contain p-1' : 'object-cover'} transition-transform duration-500 ease-out`}
      />
    </div>
  );
}

/**
 * Custom editorial ink-and-watercolor SVG plates matched 1-to-1 with individual
 * storybook scenes so no two scenes share the same illustration.
 */
export function StoryCustomPlate({
  variant,
  alt,
}: {
  variant: NonNullable<StoryScene['customVisual']> | 'poisoned-apple-cover' | 'innovation-cover';
  alt: string;
}) {
  if (variant === 'tell-linden-apple') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8d8]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="alpineDay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8e3e6" />
              <stop offset="65%" stopColor="#f3ede0" />
              <stop offset="100%" stopColor="#dfd3ba" />
            </linearGradient>
            <radialGradient id="walterApple" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#d44038" />
              <stop offset="100%" stopColor="#771614" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#alpineDay)" />
          {/* Distant Alpine peaks */}
          <polygon points="0,300 130,130 270,300" fill="#b9c6cb" />
          <polygon points="100,168 130,130 162,168 142,164 128,176" fill="#faf8f3" />
          <polygon points="520,300 665,112 800,285 800,300" fill="#aebcc2" />
          <polygon points="628,159 665,112 706,162 678,156 662,170" fill="#faf8f3" />
          {/* Cobblestone ground */}
          <rect x="0" y="318" width="800" height="132" fill="#d5c6ac" stroke="#7d6c58" strokeWidth="1.5" />
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={i} x1={i * 48 - 40} y1="450" x2={i * 42 + 20} y2="318" stroke="#b9a88c" strokeWidth="1" opacity="0.55" />
          ))}
          {/* Tall linden tree trunk and heart-shaped leaves canopy */}
          <rect x="355" y="90" width="90" height="248" fill="#6b5038" stroke="#241d18" strokeWidth="2.5" />
          <path d="M372,110 Q382,220 368,336 M424,120 Q416,230 432,336" stroke="#4a3624" strokeWidth="2" fill="none" />
          <path d="M355,338 Q400,350 445,338" fill="#524030" opacity="0.35" />
          <ellipse cx="400" cy="86" rx="220" ry="96" fill="#2f5b42" stroke="#241d18" strokeWidth="2.5" />
          <ellipse cx="300" cy="112" rx="95" ry="52" fill="#3f7354" />
          <ellipse cx="500" cy="112" rx="100" ry="50" fill="#3a6b4e" />
          <ellipse cx="400" cy="60" rx="125" ry="48" fill="#4f8562" />
          {/* Guard silhouettes left & right */}
          {[140, 660].map((x, idx) => (
            <g key={x} transform={`translate(${x}, 212)`} opacity="0.62">
              <line x1={idx === 0 ? 34 : -34} y1="-55" x2={idx === 0 ? 34 : -34} y2="128" stroke="#3a322c" strokeWidth="4" />
              <polygon points={idx === 0 ? '34,-76 48,-52 34,-42 26,-56' : '-34,-76 -26,-56 -34,-42 -48,-52'} fill="#7a7e82" />
              <ellipse cx="0" cy="0" rx="16" ry="18" fill="#c9b69c" stroke="#241d18" strokeWidth="1.8" />
              <path d="M-20,-4 Q0,-26 20,-4 Z" fill="#5c6266" stroke="#241d18" strokeWidth="1.8" />
              <rect x="-20" y="18" width="40" height="72" rx="6" fill={idx === 0 ? '#6e3028' : '#3a4f5e'} stroke="#241d18" strokeWidth="1.8" />
              <rect x="-16" y="90" width="12" height="36" fill="#4d443c" />
              <rect x="4" y="90" width="12" height="36" fill="#4d443c" />
            </g>
          ))}
          {/* Young Walter standing bravely against the linden tree */}
          <g transform="translate(400, 212)">
            {/* Shadow */}
            <ellipse cx="0" cy="138" rx="40" ry="8" fill="#473a2c" opacity="0.28" />
            {/* Legs & leather boots */}
            <rect x="-18" y="84" width="13" height="46" fill="#e5d4bb" stroke="#241d18" strokeWidth="1.8" />
            <rect x="5" y="84" width="13" height="46" fill="#e5d4bb" stroke="#241d18" strokeWidth="1.8" />
            <path d="M-21,122 L-3,122 L-3,136 L-24,136 Z" fill="#593b25" stroke="#241d18" strokeWidth="1.6" />
            <path d="M3,122 L21,122 L24,136 L3,136 Z" fill="#593b25" stroke="#241d18" strokeWidth="1.6" />
            {/* Medieval tunic */}
            <path d="M-30,18 L30,18 L38,88 L-38,88 Z" fill="#efe6d4" stroke="#241d18" strokeWidth="2.2" />
            <rect x="-34" y="56" width="68" height="9" fill="#6d472b" stroke="#241d18" strokeWidth="1.5" />
            {/* Arms folded calmly */}
            <rect x="-34" y="34" width="68" height="17" rx="8" fill="#e3d5bd" stroke="#241d18" strokeWidth="2" />
            {/* Head & calm face */}
            <ellipse cx="0" cy="-6" rx="22" ry="25" fill="#f7e4cd" stroke="#241d18" strokeWidth="2" />
            {/* Blonde hair */}
            <path d="M-23,-8 Q-24,-34 0,-34 Q24,-34 23,-8 Q14,-20 0,-20 Q-14,-20 -23,-8 Z" fill="#d9b24c" stroke="#241d18" strokeWidth="1.8" />
            <circle cx="-7" cy="-6" r="2.2" fill="#241d18" />
            <circle cx="7" cy="-6" r="2.2" fill="#241d18" />
            <path d="M-6,7 Q0,11 6,7" stroke="#6b4432" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {/* Bright red apple balanced squarely on Walter's head */}
            <g transform="translate(0, -52)">
              <path d="M0,-12 C1,-20 5,-23 9,-24" stroke="#4d321c" strokeWidth="2.5" fill="none" />
              <path d="M2,-16 C9,-23 17,-21 18,-15 C10,-12 5,-13 2,-16 Z" fill="#1f4b37" stroke="#241d18" strokeWidth="1.3" />
              <path
                d="M0,-12 C-10,-18 -20,-10 -20,2 C-20,16 -8,22 0,19 C8,22 20,16 20,2 C20,-10 10,-18 0,-12 Z"
                fill="url(#walterApple)"
                stroke="#241d18"
                strokeWidth="2"
              />
              <path d="M-10,-4 Q-13,4 -9,11" stroke="#f6b5a5" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />
            </g>
          </g>
          <rect x="18" y="18" width="764" height="414" fill="none" stroke="#a47926" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'eden-middle-tree') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f4efe3]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="treeHalo" cx="50%" cy="38%" r="48%">
              <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#e5d9b5" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#d9dfcf" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="#eef1e4" />
          <circle cx="400" cy="185" r="210" fill="url(#treeHalo)" />
          {/* Background orchard silhouettes */}
          {[90, 170, 630, 710].map((x, idx) => (
            <g key={x} opacity="0.48">
              <rect x={x - 8} y="255" width="16" height="82" fill="#70614c" />
              <circle cx={x} cy={idx % 2 === 0 ? 236 : 246} r="44" fill="#6f9473" />
            </g>
          ))}
          {/* Gentle rolling meadow */}
          <path d="M0,320 Q220,285 400,320 T800,315 L800,450 L0,450 Z" fill="#92ab81" />
          <path d="M0,350 Q260,326 420,355 T800,342 L800,450 L0,450 Z" fill="#68875b" />
          {/* Subtle golden boundary ring marking the one forbidden tree */}
          <ellipse cx="400" cy="346" rx="158" ry="26" fill="none" stroke="#b5892f" strokeWidth="2.5" strokeDasharray="8 6" />
          {/* Central Tree of Knowledge */}
          <path d="M362,344 C372,285 376,225 368,185 L432,185 C424,225 428,285 438,344 Z" fill="#6b5038" stroke="#241d18" strokeWidth="2.5" />
          <path d="M386,210 Q340,175 290,185 M414,210 Q462,175 510,185" stroke="#5b422d" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="400" cy="142" rx="168" ry="88" fill="#2e5940" stroke="#241d18" strokeWidth="2.5" />
          <ellipse cx="325" cy="160" rx="78" ry="48" fill="#467a58" />
          <ellipse cx="478" cy="158" rx="78" ry="48" fill="#3b6b4c" />
          <ellipse cx="400" cy="112" rx="108" ry="48" fill="#598c66" />
          {/* Glowing unspecified golden-red fruits */}
          {[
            [318, 128],
            [364, 96],
            [405, 134],
            [448, 102],
            [486, 146],
            [344, 174],
            [438, 172],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="10" fill={idx % 2 === 0 ? '#c97b32' : '#9c2d2a'} stroke="#241d18" strokeWidth="1.6" />
          ))}
          {/* Parchment caption ribbon showing Hebrew 'peri' = fruit */}
          <g transform="translate(400, 396)">
            <rect x="-148" y="-22" width="296" height="44" rx="4" fill="#faf6ee" stroke="#a47926" strokeWidth="2" />
            <text x="0" y="6" textAnchor="middle" fill="#241d18" fontSize="15" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
              Hebrew “peri” — simply means “fruit”
            </text>
          </g>
          <rect x="18" y="18" width="764" height="414" fill="none" stroke="#a47926" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'newton-cambridge-manor') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f4efe3]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#efe6d4" />
          {/* Vintage cartography grid */}
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`nv-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" stroke="#c8b89b" strokeWidth="0.6" opacity="0.45" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`nh-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="#c8b89b" strokeWidth="0.6" opacity="0.45" />
          ))}
          {/* Curved 1665 travel road */}
          <path d="M185,260 C310,180 460,310 612,240" fill="none" stroke="#8e1f1c" strokeWidth="3.5" strokeDasharray="10 8" />
          <circle cx="185" cy="260" r="8" fill="#8e1f1c" />
          <circle cx="612" cy="240" r="8" fill="#1f4b37" />
          {/* Left: Cambridge University Spires */}
          <g transform="translate(88, 130)">
            <rect x="0" y="0" width="196" height="190" rx="4" fill="#faf6ee" stroke="#241d18" strokeWidth="2" />
            <rect x="28" y="88" width="140" height="58" fill="#dfd3be" stroke="#241d18" strokeWidth="1.8" />
            <polygon points="40,88 54,32 68,88" fill="#c9ba9e" stroke="#241d18" strokeWidth="1.6" />
            <polygon points="128,88 142,32 156,88" fill="#c9ba9e" stroke="#241d18" strokeWidth="1.6" />
            <polygon points="86,88 98,52 110,88" fill="#d8cbb2" stroke="#241d18" strokeWidth="1.6" />
            {[46, 74, 102, 130].map((wx) => (
              <rect key={wx} x={wx} y="104" width="12" height="24" rx="5" fill="#465863" />
            ))}
            <text x="98" y="168" textAnchor="middle" fill="#241d18" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600">
              Cambridge · 1665
            </text>
            <text x="98" y="182" textAnchor="middle" fill="#5c5047" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Closed during the Plague
            </text>
          </g>
          {/* Center compass rose & milestone label */}
          <g transform="translate(400, 126)">
            <circle cx="0" cy="0" r="34" fill="#faf6ee" stroke="#a47926" strokeWidth="1.8" />
            <polygon points="0,-24 6,0 0,24 -6,0" fill="#8e1f1c" />
            <polygon points="-24,0 0,-6 24,0 0,6" fill="#241d18" />
            <circle cx="0" cy="0" r="4" fill="#faf6ee" />
          </g>
          <text x="400" y="294" textAnchor="middle" fill="#6b1412" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            ≈ 60 miles north to Lincolnshire
          </text>
          {/* Right: Woolsthorpe Manor Farmhouse & Orchard */}
          <g transform="translate(516, 130)">
            <rect x="0" y="0" width="196" height="190" rx="4" fill="#faf6ee" stroke="#241d18" strokeWidth="2" />
            <rect x="28" y="88" width="120" height="58" fill="#e5d9c3" stroke="#241d18" strokeWidth="1.8" />
            <polygon points="20,88 88,52 156,88" fill="#8a6c4e" stroke="#241d18" strokeWidth="1.8" />
            <rect x="78" y="114" width="20" height="32" fill="#5e4028" />
            <rect x="40" y="102" width="18" height="16" fill="#f7d88d" stroke="#241d18" strokeWidth="1.2" />
            <rect x="118" y="102" width="18" height="16" fill="#f7d88d" stroke="#241d18" strokeWidth="1.2" />
            {/* Small orchard apple tree */}
            <rect x="164" y="106" width="8" height="40" fill="#5b4029" />
            <circle cx="168" cy="96" r="18" fill="#2f6142" stroke="#241d18" strokeWidth="1.4" />
            <circle cx="162" cy="92" r="3.2" fill="#a82824" />
            <circle cx="174" cy="100" r="3.2" fill="#a82824" />
            <text x="98" y="168" textAnchor="middle" fill="#241d18" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600">
              Woolsthorpe Manor
            </text>
            <text x="98" y="182" textAnchor="middle" fill="#1f4b37" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Newton’s quiet family home
            </text>
          </g>
          <text x="400" y="392" textAnchor="middle" fill="#5c5047" fontSize="15" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Two years at home sparked discoveries in math, light, and gravity
          </text>
          <rect x="18" y="18" width="764" height="414" fill="none" stroke="#a47926" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'newton-principia-1687') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ece3d1]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#e5dac2" />
          {/* Dark wooden study table */}
          <rect x="0" y="0" width="800" height="450" fill="#5e4632" opacity="0.18" />
          {/* Open leather-bound Principia Mathematica book */}
          <g transform="translate(150, 72)">
            {/* Shadow */}
            <rect x="8" y="20" width="500" height="300" rx="8" fill="#3a2c1e" opacity="0.25" />
            {/* Leather cover */}
            <rect x="0" y="10" width="500" height="300" rx="6" fill="#4f2d1e" stroke="#241d18" strokeWidth="2.5" />
            {/* Left page */}
            <rect x="18" y="24" width="230" height="270" fill="#faf5ea" stroke="#c8b798" strokeWidth="1.4" />
            {/* Right page */}
            <rect x="252" y="24" width="230" height="270" fill="#f7f1e3" stroke="#c8b798" strokeWidth="1.4" />
            {/* Center binding crease */}
            <line x1="250" y1="24" x2="250" y2="294" stroke="#8a7456" strokeWidth="3" />
            {/* Left page title text */}
            <text x="133" y="72" textAnchor="middle" fill="#8e1f1c" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              1687 · LONDON
            </text>
            <text x="133" y="114" textAnchor="middle" fill="#241d18" fontSize="26" fontFamily="Cormorant Garamond, serif" fontWeight="700">
              PRINCIPIA
            </text>
            <text x="133" y="140" textAnchor="middle" fill="#241d18" fontSize="19" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
              Mathematica
            </text>
            <line x1="68" y1="158" x2="198" y2="158" stroke="#a47926" strokeWidth="1.4" />
            {[182, 200, 218, 236, 254].map((y, idx) => (
              <rect key={y} x="48" y={y} width={idx % 2 === 0 ? 170 : 142} height="5" rx="1" fill="#bfb197" />
            ))}
            {/* Right page geometric orbital diagram */}
            <circle cx="367" cy="144" r="76" fill="none" stroke="#241d18" strokeWidth="1.6" />
            <ellipse cx="367" cy="144" rx="76" ry="34" fill="none" stroke="#8e1f1c" strokeWidth="1.6" strokeDasharray="5 4" transform="rotate(-18 367 144)" />
            <circle cx="367" cy="144" r="10" fill="#a47926" stroke="#241d18" strokeWidth="1.4" />
            <circle cx="436" cy="122" r="5" fill="#1f4b37" />
            <line x1="367" y1="144" x2="436" y2="122" stroke="#241d18" strokeWidth="1.2" />
            <text x="367" y="252" textAnchor="middle" fill="#5c5047" fontSize="12" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
              Three Laws of Motion &amp; Universal Gravity
            </text>
            <text x="367" y="272" textAnchor="middle" fill="#5c5047" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              20 years of careful testing
            </text>
          </g>
          {/* Brass compass & quill resting beside book */}
          <g transform="translate(88, 290) rotate(-18)">
            <path d="M0,0 L48,-108 L64,-104 L16,4 Z" fill="#f7f3e9" stroke="#5c5047" strokeWidth="1.5" />
            <line x1="-10" y1="26" x2="54" y2="-100" stroke="#4d321c" strokeWidth="2.5" />
          </g>
          {/* Red wax seal & inkwell */}
          <circle cx="710" cy="306" r="24" fill="#8e1f1c" stroke="#5c110f" strokeWidth="2" />
          <circle cx="710" cy="306" r="18" fill="none" stroke="#d9897c" strokeWidth="1" />
          <circle cx="708" cy="150" r="22" fill="#2c3338" stroke="#181b1e" strokeWidth="2" />
          <circle cx="702" cy="144" r="5" fill="#56626b" />
          <rect x="18" y="18" width="764" height="414" fill="none" stroke="#a47926" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'cottage-poison' || variant === 'poisoned-apple-cover') {
    return (
      <div
        className="relative aspect-[16/9] w-full overflow-hidden bg-[#f4ecdc]"
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="twilightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#263532" />
              <stop offset="55%" stopColor="#4c5d54" />
              <stop offset="100%" stopColor="#d9c6a2" />
            </linearGradient>
            <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe39d" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#d98a2b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#twilightSky)" />
          {/* Soft crescent moon */}
          <circle cx="645" cy="90" r="32" fill="#f5e7c4" opacity="0.9" />
          <circle cx="658" cy="82" r="28" fill="#2d3e3a" />
          {/* Distant pine silhouettes */}
          {[40, 110, 185, 255, 560, 625, 695, 760].map((x, i) => (
            <g key={x} fill={i % 2 === 0 ? '#1b3529' : '#244536'}>
              <polygon points={`${x},350 ${x - 42},350 ${x},140`} />
              <polygon points={`${x},350 ${x + 42},350 ${x},140`} />
              <polygon points={`${x},270 ${x - 34},270 ${x},110`} />
              <polygon points={`${x},270 ${x + 34},270 ${x},110`} />
            </g>
          ))}
          {/* Forest ground */}
          <path d="M0,335 Q200,310 400,335 T800,325 L800,450 L0,450 Z" fill="#203b2d" />
          <path d="M0,360 Q280,340 460,365 T800,355 L800,450 L0,450 Z" fill="#182d22" />
          {/* Winding cobblestone path */}
          <path
            d="M365,340 C350,375 310,410 265,450 L445,450 C425,405 405,372 402,340 Z"
            fill="#d9cbb0"
            stroke="#514031"
            strokeWidth="1.5"
            opacity="0.85"
          />
          {/* Half-timbered woodland cottage */}
          <g stroke="#241d18" strokeWidth="2">
            <rect x="275" y="218" width="230" height="126" fill="#efe3ca" />
            <line x1="275" y1="272" x2="505" y2="272" stroke="#5b3e28" strokeWidth="4" />
            <line x1="330" y1="218" x2="330" y2="344" stroke="#5b3e28" strokeWidth="4" />
            <line x1="450" y1="218" x2="450" y2="344" stroke="#5b3e28" strokeWidth="4" />
            <line x1="275" y1="272" x2="330" y2="218" stroke="#5b3e28" strokeWidth="3" />
            <line x1="505" y1="272" x2="450" y2="218" stroke="#5b3e28" strokeWidth="3" />
            <polygon points="245,222 390,122 535,222" fill="#6b2e26" />
            <rect x="445" y="138" width="26" height="52" fill="#7c6858" />
            {/* Chimney smoke curls */}
            <path d="M458,132 Q448,112 464,96 Q478,80 462,62" stroke="#e9e1d2" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
            {/* Arched door */}
            <path d="M366,344 L366,292 Q390,270 414,292 L414,344 Z" fill="#5e3922" />
            {/* Warm glowing windows */}
            <rect x="291" y="236" width="28" height="28" fill="#f8d27d" />
            <rect x="462" y="236" width="28" height="28" fill="#f8d27d" />
            <rect x="291" y="288" width="28" height="28" fill="#f8d27d" />
          </g>
          <circle cx="305" cy="250" r="38" fill="url(#windowGlow)" />
          <circle cx="476" cy="250" r="38" fill="url(#windowGlow)" />
          <rect x="14" y="14" width="772" height="422" fill="none" stroke="#dfd4be" strokeWidth="2" opacity="0.65" />
        </svg>
      </div>
    );
  }

  if (variant === 'apple-offer') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f5ede0]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="offerBackdrop" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#fff9ee" />
              <stop offset="100%" stopColor="#e5d6bc" />
            </radialGradient>
            <radialGradient id="crimsonSide" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#c5302d" />
              <stop offset="70%" stopColor="#8e1f1c" />
              <stop offset="100%" stopColor="#5a0f0e" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#offerBackdrop)" />
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.65" />
          <rect x="28" y="28" width="744" height="394" fill="none" stroke="#5c5047" strokeWidth="0.7" opacity="0.4" />
          <ellipse cx="400" cy="348" rx="135" ry="22" fill="#8b7355" opacity="0.22" />
          <ellipse cx="400" cy="336" rx="155" ry="28" fill="#efe6d5" stroke="#a47926" strokeWidth="2" />
          <ellipse cx="400" cy="332" rx="120" ry="18" fill="#faf6ee" stroke="#c8b38f" strokeWidth="1.2" />
          <g transform="translate(400, 224)">
            <path d="M-2,-76 C0,-108 10,-124 22,-130" stroke="#4d321c" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path
              d="M6,-96 C34,-128 78,-122 86,-96 C54,-78 24,-78 6,-96 Z"
              fill="#1f4b37"
              stroke="#241d18"
              strokeWidth="2.5"
            />
            <path d="M12,-96 Q45,-106 76,-96" stroke="#8fb39c" strokeWidth="1.5" fill="none" />
            <path
              d="M0,-74 C-46,-98 -110,-66 -112,2 C-114,76 -54,124 0,108 Z"
              fill="url(#crimsonSide)"
              stroke="#241d18"
              strokeWidth="3"
            />
            <path
              d="M0,-74 C46,-98 110,-66 112,2 C114,76 54,124 0,108 Z"
              fill="#f3e7cf"
              stroke="#241d18"
              strokeWidth="3"
            />
            <path d="M-64,-42 Q-78,2 -60,44" stroke="#f7b7a3" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.45" />
            <path d="M62,-38 Q74,6 58,44" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
            <line x1="0" y1="-74" x2="0" y2="108" stroke="#5c5047" strokeWidth="1.6" strokeDasharray="5 5" />
          </g>
          <text x="195" y="216" textAnchor="middle" fill="#6b1412" fontSize="16" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Crimson half (poison)
          </text>
          <text x="608" y="216" textAnchor="middle" fill="#5c5047" fontSize="16" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Pale cream half (safe)
          </text>
          <line x1="268" y1="220" x2="292" y2="220" stroke="#8e1f1c" strokeWidth="1" opacity="0.7" />
          <line x1="510" y1="220" x2="534" y2="220" stroke="#8f7d67" strokeWidth="1" opacity="0.7" />
        </svg>
      </div>
    );
  }

  if (variant === 'glass-chest') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8d8]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="dawnForest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9e2d8" />
              <stop offset="60%" stopColor="#edf0e6" />
              <stop offset="100%" stopColor="#c2ccb6" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#dawnForest)" />
          {[75, 165, 625, 725].map((x) => (
            <rect key={x} x={x} y="0" width="28" height="360" fill="#706253" opacity="0.35" />
          ))}
          <ellipse cx="400" cy="360" rx="340" ry="70" fill="#3a6045" opacity="0.35" />
          <g transform="translate(215, 175)">
            <polygon points="0,120 370,120 340,145 30,145" fill="#465849" opacity="0.22" />
            <rect x="20" y="34" width="330" height="92" fill="#fbfcf8" fillOpacity="0.58" stroke="#a47926" strokeWidth="3" />
            <polygon points="20,34 55,6 315,6 350,34" fill="#e9f2ee" fillOpacity="0.7" stroke="#a47926" strokeWidth="2.5" />
            <line x1="20" y1="126" x2="350" y2="126" stroke="#7d5b19" strokeWidth="4" />
            <circle cx="385" cy="118" r="14" fill="#8e1f1c" stroke="#241d18" strokeWidth="1.5" />
            <path d="M385,104 C387,96 392,94 395,94" stroke="#4d321c" strokeWidth="2" fill="none" />
            <line x1="65" y1="44" x2="108" y2="112" stroke="#ffffff" strokeWidth="4" opacity="0.65" />
            <line x1="88" y1="44" x2="122" y2="96" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
          </g>
          {[140, 180, 260, 535, 595, 650].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${340 + (idx % 2) * 14})`}>
              <line x1="0" y1="0" x2="0" y2="30" stroke="#1f4b37" strokeWidth="2" />
              <circle cx="0" cy="0" r="6" fill={idx % 2 === 0 ? '#faf6ee' : '#e0c06c'} stroke="#5c5047" strokeWidth="1" />
            </g>
          ))}
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.55" />
        </svg>
      </div>
    );
  }

  if (variant === 'innovation-desk') {
    // Story 5, Scene 1: 1975 Microcomputer Kit & Microsoft Software Notebook
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ecdf]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#eee5d3" />
          <rect x="0" y="330" width="800" height="120" fill="#cbb592" stroke="#5c4732" strokeWidth="2" />
          {/* 1975 early microcomputer kit box */}
          <g transform="translate(110, 130)">
            <rect x="0" y="42" width="278" height="158" rx="6" fill="#d9d1c0" stroke="#241d18" strokeWidth="2.5" />
            <rect x="18" y="64" width="242" height="58" fill="#2c3a35" stroke="#241d18" strokeWidth="2" />
            {/* Blinking amber/green toggle lights */}
            {Array.from({ length: 12 }).map((_, i) => (
              <circle key={i} cx={36 + i * 18} cy="86" r="4" fill={i % 3 === 0 ? '#e3a541' : '#85c49b'} />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x={42 + i * 20} y="102" width="6" height="12" fill="#d8cfc0" />
            ))}
            <text x="139" y="160" textAnchor="middle" fill="#241d18" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              1975 MICROCOMPUTER KIT
            </text>
            <text x="139" y="180" textAnchor="middle" fill="#5c5047" fontSize="11" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
              From room-sized machines to home desks
            </text>
          </g>
          {/* Right: Microsoft founders' software notebook */}
          <g transform="translate(462, 108)">
            <rect x="0" y="0" width="218" height="224" rx="4" fill="#faf6ee" stroke="#241d18" strokeWidth="2.2" />
            <rect x="18" y="20" width="182" height="32" fill="#1f4b37" />
            <text x="109" y="41" textAnchor="middle" fill="#faf6ee" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              MICROSOFT · 1975
            </text>
            {[74, 96, 118, 140, 162].map((y, idx) => (
              <rect key={y} x="22" y={y} width={idx % 2 === 0 ? 156 : 122} height="7" rx="2" fill={idx === 0 ? '#a47926' : '#c6b9a2'} />
            ))}
            <text x="109" y="198" textAnchor="middle" fill="#241d18" fontSize="12" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
              Bill Gates &amp; Paul Allen write software
            </text>
          </g>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'innovation-gui') {
    // Story 5, Scene 2: Apple 1976 & friendly graphical interface windows/mouse
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ede2]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#ece5d6" />
          {/* Classic compact computer frame */}
          <g transform="translate(220, 48)">
            <rect x="0" y="0" width="360" height="304" rx="18" fill="#ebe3d2" stroke="#241d18" strokeWidth="2.6" />
            <rect x="28" y="28" width="304" height="214" rx="10" fill="#2f3632" stroke="#241d18" strokeWidth="2" />
            {/* Graphical user interface desktop */}
            <rect x="40" y="40" width="280" height="190" rx="4" fill="#f7f2e7" />
            <rect x="40" y="40" width="280" height="22" fill="#8e1f1c" />
            <circle cx="54" cy="51" r="4" fill="#faf6ee" />
            <circle cx="68" cy="51" r="4" fill="#f0c869" />
            <text x="188" y="55" textAnchor="middle" fill="#faf6ee" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              APPLE · 1976 — FRIENDLY ICONS
            </text>
            {/* Friendly folder & window cards */}
            <rect x="58" y="78" width="110" height="122" rx="3" fill="#ffffff" stroke="#8f7d67" strokeWidth="1.5" />
            <rect x="70" y="92" width="84" height="10" fill="#1f4b37" />
            <rect x="70" y="112" width="76" height="6" fill="#d3c5aa" />
            <rect x="70" y="126" width="62" height="6" fill="#d3c5aa" />
            <rect x="70" y="140" width="80" height="6" fill="#d3c5aa" />
            {/* Apple badge icon inside second window */}
            <rect x="184" y="78" width="118" height="122" rx="3" fill="#e6efe9" stroke="#1f4b37" strokeWidth="1.5" />
            <path d="M243,118 C236,112 225,118 225,134 C225,152 236,162 243,159 C250,162 261,152 261,134 C261,118 250,112 243,118 Z" fill="#8e1f1c" />
            <path d="M243,118 C246,108 252,106 256,108" stroke="#1f4b37" strokeWidth="3" fill="none" />
            {/* Crisp mouse pointer arrow */}
            <polygon points="154,158 154,186 164,178 172,190 177,187 169,175 180,174" fill="#241d18" />
            {/* Floppy slot */}
            <rect x="190" y="264" width="128" height="10" rx="3" fill="#463a2e" />
            <rect x="44" y="262" width="32" height="14" rx="2" fill="#a47926" />
          </g>
          {/* Corded retro one-button mouse */}
          <path d="M580,295 C645,295 660,348 646,374" fill="none" stroke="#5c5047" strokeWidth="2.5" />
          <g transform="translate(618, 360)">
            <rect x="0" y="0" width="54" height="62" rx="14" fill="#e8e0cf" stroke="#241d18" strokeWidth="2" />
            <rect x="10" y="8" width="34" height="18" rx="4" fill="#d3c7af" stroke="#5c5047" strokeWidth="1.2" />
          </g>
          <text x="112" y="205" textAnchor="middle" fill="#241d18" fontSize="14" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Windows, icons
          </text>
          <text x="112" y="226" textAnchor="middle" fill="#241d18" fontSize="14" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            &amp; a mouse
          </text>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'innovation-rivalry') {
    // Story 5, Scene 4: 1997 Partnership — Microsoft & Apple working together
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f4efe4]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#f1e9d8" />
          {/* Two overlapping emblem circles symbolizing cooperation */}
          <circle cx="298" cy="212" r="134" fill="#1f4b37" fillOpacity="0.14" stroke="#1f4b37" strokeWidth="2.5" />
          <circle cx="502" cy="212" r="134" fill="#8e1f1c" fillOpacity="0.14" stroke="#8e1f1c" strokeWidth="2.5" />
          {/* Left card: Microsoft apps */}
          <text x="262" y="192" textAnchor="middle" fill="#1f4b37" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            MICROSOFT
          </text>
          <text x="262" y="218" textAnchor="middle" fill="#241d18" fontSize="15" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Word &amp; Excel
          </text>
          <text x="262" y="240" textAnchor="middle" fill="#5c5047" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
            built for Mac computers
          </text>
          {/* Right card: Apple */}
          <text x="538" y="192" textAnchor="middle" fill="#8e1f1c" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            APPLE
          </text>
          <text x="538" y="218" textAnchor="middle" fill="#241d18" fontSize="15" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Macintosh platform
          </text>
          <text x="538" y="240" textAnchor="middle" fill="#5c5047" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
            saved in a tough year
          </text>
          {/* Center badge: 1997 Agreement */}
          <rect x="352" y="182" width="96" height="60" rx="6" fill="#faf6ee" stroke="#a47926" strokeWidth="2.2" />
          <text x="400" y="208" textAnchor="middle" fill="#a47926" fontSize="18" fontFamily="Cormorant Garamond, serif" fontWeight="700">
            1997
          </text>
          <text x="400" y="228" textAnchor="middle" fill="#241d18" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            PARTNERS
          </text>
          <text x="400" y="376" textAnchor="middle" fill="#241d18" fontSize="16" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Even strong rivals can work together to help computer users
          </text>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'discord-three-goddesses') {
    // Story 6, Scene 2: Triptych frieze of Hera, Athena, and Aphrodite symbols
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ead9]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#efe6d3" />
          {/* Three classical arched museum panels */}
          {[
            {
              x: 76,
              name: 'Hera',
              role: 'Queen of the gods · Power',
              bg: '#f2e4e4',
              accent: '#7c2428',
              symbol: (
                <g>
                  {/* Royal crown */}
                  <polygon points="-30,-6 -24,-34 -10,-16 0,-40 10,-16 24,-34 30,-6" fill="#c79a38" stroke="#241d18" strokeWidth="2" />
                  <rect x="-30" y="-6" width="60" height="8" fill="#a87c24" stroke="#241d18" strokeWidth="1.6" />
                  {/* Graceful peacock feather */}
                  <path d="M0,74 Q-2,48 0,20" stroke="#1f4b37" strokeWidth="2.4" fill="none" />
                  <path d="M0,14 C-18,16 -22,42 0,58 C22,42 18,16 0,14 Z" fill="#1f4b37" stroke="#241d18" strokeWidth="1.6" />
                  <ellipse cx="0" cy="34" rx="10" ry="13" fill="#2d7a82" />
                  <ellipse cx="0" cy="34" rx="5.5" ry="7.5" fill="#d9a536" />
                  <circle cx="0" cy="34" r="2.8" fill="#1d2f40" />
                </g>
              ),
            },
            {
              x: 300,
              name: 'Athena',
              role: 'Wisdom & Strategy',
              bg: '#e6eee7',
              accent: '#1f4b37',
              symbol: (
                <g>
                  {/* Plumed Greek helmet */}
                  <path d="M-24,4 Q-22,-32 0,-34 Q22,-32 24,4 Z" fill="#c79a38" stroke="#241d18" strokeWidth="2" />
                  <path d="M-6,-34 Q6,-52 24,-40 Q12,-34 -6,-34 Z" fill="#8e1f1c" stroke="#241d18" strokeWidth="1.4" />
                  {/* Olive branch */}
                  <path d="M-32,68 Q0,58 32,48" stroke="#1f4b37" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  {[-20, -4, 12, 24].map((ox, i) => (
                    <ellipse
                      key={ox}
                      cx={ox}
                      cy={60 - i * 4 + (i % 2 === 0 ? -5 : 4)}
                      rx="7"
                      ry="3.5"
                      fill="#4c7a57"
                      transform={`rotate(${i % 2 === 0 ? -25 : 22} ${ox} ${60 - i * 4})`}
                    />
                  ))}
                  {/* Stylized owl silhouette on crest */}
                  <path d="M-12,48 Q-12,26 -6,22 L-4,26 Q0,24 4,26 L6,22 Q12,26 12,48 Z" fill="#7c6852" stroke="#241d18" strokeWidth="1.5" />
                  <circle cx="-4.5" cy="34" r="2.2" fill="#faf6ee" />
                  <circle cx="4.5" cy="34" r="2.2" fill="#faf6ee" />
                  <polygon points="0,37 -2.5,41 2.5,41" fill="#e0b85a" />
                </g>
              ),
            },
            {
              x: 524,
              name: 'Aphrodite',
              role: 'Love & Beauty',
              bg: '#f8f0dc',
              accent: '#a47926',
              symbol: (
                <g>
                  {/* Golden apple halo */}
                  <circle cx="0" cy="-12" r="28" fill="#f3d678" opacity="0.55" />
                  <path d="M0,-32 C-13,-38 -25,-26 -23,-8 C-21,10 -8,21 0,18 C8,21 21,10 23,-8 C25,-26 13,-38 0,-32 Z" fill="#d9a536" stroke="#241d18" strokeWidth="2" />
                  <path d="M0,-32 C4,-44 10,-48 16,-48" stroke="#4d321c" strokeWidth="3" fill="none" />
                  <path d="M2,-38 C12,-46 20,-42 21,-36 C13,-33 7,-34 2,-38 Z" fill="#1f4b37" stroke="#241d18" strokeWidth="1.2" />
                  {/* Outstretched white dove */}
                  <path
                    d="M-30,44 C-16,32 -6,38 0,48 C6,38 16,32 30,44 C20,52 10,56 0,58 C-10,56 -20,52 -30,44 Z"
                    fill="#faf6ee"
                    stroke="#5c5047"
                    strokeWidth="1.6"
                  />
                  <path d="M-8,54 Q0,66 8,54" fill="#faf6ee" stroke="#5c5047" strokeWidth="1.4" />
                </g>
              ),
            },
          ].map((card) => (
            <g key={card.name} transform={`translate(${card.x}, 68)`}>
              <path
                d="M0,310 L0,96 Q100,-12 200,96 L200,310 Z"
                fill={card.bg}
                stroke="#a47926"
                strokeWidth="2.4"
              />
              <g transform="translate(100, 146)">{card.symbol}</g>
              <text x="100" y="252" textAnchor="middle" fill={card.accent} fontSize="24" fontFamily="Cormorant Garamond, serif" fontWeight="700">
                {card.name}
              </text>
              <text x="100" y="276" textAnchor="middle" fill="#4a3f37" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                {card.role}
              </text>
            </g>
          ))}
          <text x="400" y="42" textAnchor="middle" fill="#241d18" fontSize="16" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            Three Olympian goddesses claim the golden apple
          </text>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'eden-walled-garden') {
    // Story 2, Scene 1: Sunlit walled Garden of Eden with orchard trees, arched stone gate, cypress & river
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ede0]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="edenMorning" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efe8cc" />
              <stop offset="48%" stopColor="#f8f2dd" />
              <stop offset="100%" stopColor="#dce4cc" />
            </linearGradient>
            <radialGradient id="edenSun" cx="50%" cy="28%" r="36%">
              <stop offset="0%" stopColor="#fff7d1" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f3e1a6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#edenMorning)" />
          <circle cx="400" cy="140" r="190" fill="url(#edenSun)" />
          {/* Distant gentle hills */}
          <path d="M0,250 Q160,175 340,225 T800,205 L800,320 L0,320 Z" fill="#c7d1b6" />
          {/* Cypress silhouettes behind garden wall */}
          {[140, 178, 622, 658].map((cx, i) => (
            <ellipse key={cx} cx={cx} cy={i % 2 === 0 ? 196 : 210} rx="14" ry={i % 2 === 0 ? 48 : 38} fill="#4d6e4c" stroke="#2f422e" strokeWidth="1.2" />
          ))}
          {/* Curved warm stone garden wall & central arched entrance */}
          <rect x="0" y="226" width="800" height="68" fill="#dfd2b8" stroke="#6c5c47" strokeWidth="1.6" />
          <path d="M352,294 L352,240 Q400,200 448,240 L448,294 Z" fill="#faf4e6" stroke="#6c5c47" strokeWidth="2" />
          <path d="M366,294 L366,246 Q400,216 434,246 L434,294 Z" fill="#e5d9bd" stroke="#8a775d" strokeWidth="1.2" />
          {/* Rolling garden lawn */}
          <path d="M0,294 Q260,278 400,296 T800,290 L800,450 L0,450 Z" fill="#89a473" />
          {/* Peaceful winding stream */}
          <path
            d="M398,296 C382,332 456,356 410,398 C382,422 330,434 290,450 L398,450 C432,428 492,404 468,366 C444,332 414,316 412,296 Z"
            fill="#b6d0cf"
            stroke="#638482"
            strokeWidth="1.2"
          />
          {/* Left & right blossoming fruit trees framing the gate */}
          {[
            { x: 148, y: 202, r: 92 },
            { x: 652, y: 202, r: 92 },
          ].map((tree, idx) => (
            <g key={tree.x}>
              <rect x={tree.x - 16} y={tree.y + 44} width="32" height="110" fill="#6f533a" stroke="#241d18" strokeWidth="1.8" />
              <ellipse cx={tree.x} cy={tree.y} rx={tree.r} ry="68" fill={idx === 0 ? '#466f4a' : '#3e6644'} stroke="#241d18" strokeWidth="1.8" />
              <ellipse cx={tree.x + (idx === 0 ? 22 : -22)} cy={tree.y - 20} rx="58" ry="38" fill="#5b885b" />
              {[
                [-38, -6],
                [10, -28],
                [38, 6],
                [-14, 24],
                [24, 26],
              ].map(([dx, dy], fIdx) => (
                <circle
                  key={fIdx}
                  cx={tree.x + dx}
                  cy={tree.y + dy}
                  r="7.5"
                  fill={fIdx % 2 === 0 ? '#c4463e' : '#f2d9cb'}
                  stroke="#422a24"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          ))}
          {/* Foreground wild blossoms */}
          {[74, 128, 224, 578, 646, 728].map((fx, i) => (
            <g key={fx} transform={`translate(${fx}, ${386 + (i % 2) * 16})`}>
              <line x1="0" y1="0" x2="0" y2="26" stroke="#2e5438" strokeWidth="2" />
              <circle cx="0" cy="0" r="6" fill={i % 2 === 0 ? '#faf6ee' : '#e6a59e'} stroke="#5c5047" strokeWidth="1" />
              <circle cx="0" cy="0" r="2" fill="#c79a38" />
            </g>
          ))}
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'queen-window-offer') {
    // Story 4, Scene 4: Cohesive storybook cottage window plate matching the Queen's plum gown & half-red/half-cream apple
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8d9]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="cottageDusk" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2f2a38" />
              <stop offset="48%" stopColor="#463a4c" />
              <stop offset="52%" stopColor="#f5dfb4" />
              <stop offset="100%" stopColor="#e8c88d" />
            </linearGradient>
            <radialGradient id="offerGlow" cx="50%" cy="52%" r="28%">
              <stop offset="0%" stopColor="#fff3c9" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#e0b868" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#cottageDusk)" />
          {/* Exterior pine silhouettes on left */}
          <polygon points="48,380 112,110 176,380" fill="#1e2b27" opacity="0.65" />
          <polygon points="122,390 198,160 274,390" fill="#263832" opacity="0.6" />
          {/* Warm candlelit interior paneling on right */}
          <rect x="440" y="30" width="340" height="390" fill="#f3e5c7" opacity="0.35" />
          <line x1="560" y1="30" x2="560" y2="420" stroke="#c3a472" strokeWidth="1.5" opacity="0.5" />
          <line x1="680" y1="30" x2="680" y2="420" stroke="#c3a472" strokeWidth="1.5" opacity="0.5" />
          {/* Central open timber cottage window frame */}
          <rect x="286" y="42" width="228" height="352" fill="none" stroke="#4f3523" strokeWidth="18" />
          <rect x="266" y="388" width="268" height="24" rx="3" fill="#6b4931" stroke="#241d18" strokeWidth="2" />
          {/* Left window shutter & glowing open casement */}
          <polygon points="286,42 208,68 208,368 286,394" fill="#63432d" stroke="#241d18" strokeWidth="2" />
          {/* Glow behind the offered apple */}
          <circle cx="400" cy="242" r="108" fill="url(#offerGlow)" />
          {/* Left: Disguised Queen's plum-hooded cloak sleeve extending the apple (matches Plate 4.1 plum gown!) */}
          <path
            d="M0,256 C86,246 186,238 308,244 C324,244 338,262 326,278 C210,294 102,312 0,322 Z"
            fill="#4b2342"
            stroke="#241d18"
            strokeWidth="2.4"
          />
          <path d="M294,244 L318,244 C326,256 324,274 314,278 L286,280 Z" fill="#a47926" stroke="#241d18" strokeWidth="1.5" />
          {/* Simple stylized gloved hand holding apple */}
          <ellipse cx="348" cy="262" rx="22" ry="13" fill="#e5d3be" stroke="#241d18" strokeWidth="2" />
          {/* Right: Snow White's navy & cream cottage sleeve with gentle red cuff ribbon */}
          <path
            d="M800,264 C700,256 594,252 486,258 C472,258 462,276 474,292 C586,306 694,322 800,334 Z"
            fill="#233a5e"
            stroke="#241d18"
            strokeWidth="2.4"
          />
          <path d="M476,258 L498,258 L494,294 L472,292 Z" fill="#faf6ee" stroke="#241d18" strokeWidth="1.6" />
          <line x1="486" y1="258" x2="482" y2="292" stroke="#8e1f1c" strokeWidth="4" />
          <ellipse cx="450" cy="272" rx="22" ry="12" fill="#f5e2cf" stroke="#241d18" strokeWidth="2" />
          {/* The iconic half-crimson, half-cream apple centered on the sill threshold */}
          <g transform="translate(400, 224)">
            <path d="M0,-44 C4,-62 12,-68 18,-70" stroke="#4d321c" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M4,-54 C20,-70 42,-66 44,-52 C26,-44 12,-46 4,-54 Z" fill="#1f4b37" stroke="#241d18" strokeWidth="1.8" />
            <path d="M0,-42 C-24,-54 -56,-34 -56,6 C-56,42 -26,64 0,56 Z" fill="#8e1f1c" stroke="#241d18" strokeWidth="2.4" />
            <path d="M0,-42 C24,-54 56,-34 56,6 C56,42 26,64 0,56 Z" fill="#f3e7cf" stroke="#241d18" strokeWidth="2.4" />
            <path d="M-32,-20 Q-38,2 -28,26" stroke="#f7b7a3" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
          </g>
          {/* Caption labels */}
          <text x="148" y="368" textAnchor="middle" fill="#faf4e6" fontSize="17" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="600">
            The Queen’s disguise (red half)
          </text>
          <text x="646" y="368" textAnchor="middle" fill="#241d18" fontSize="17" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="600">
            Trust at the window (safe cream half)
          </text>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.65" />
        </svg>
      </div>
    );
  }

  if (variant === 'discord-troy-horizon') {
    // Story 6, Scene 5: Golden apple resting on a marble ledge overlooking the Aegean Sea & distant walled Troy
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f2ead9]" role="img" aria-label={alt}>
        <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="aegeanSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efe4c6" />
              <stop offset="62%" stopColor="#f5d5a3" />
              <stop offset="100%" stopColor="#e2be8f" />
            </linearGradient>
            <linearGradient id="aegeanSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fa4b0" />
              <stop offset="100%" stopColor="#4f7482" />
            </linearGradient>
            <radialGradient id="goldAppleGlow" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#ffec99" />
              <stop offset="55%" stopColor="#d9a536" />
              <stop offset="100%" stopColor="#8c6216" />
            </radialGradient>
          </defs>
          <rect width="800" height="260" fill="url(#aegeanSky)" />
          <circle cx="590" cy="148" r="56" fill="#fff2c2" opacity="0.82" />
          {/* Aegean Sea */}
          <rect x="0" y="220" width="800" height="122" fill="url(#aegeanSea)" />
          {/* Distant horizon shimmering reflection */}
          <ellipse cx="590" cy="244" rx="88" ry="8" fill="#ffe7a3" opacity="0.45" />
          <ellipse cx="590" cy="264" rx="64" ry="6" fill="#ffe7a3" opacity="0.32" />
          {/* Distant silhouette of walled citadel of Troy on the promontory */}
          <path d="M405,222 Q480,180 560,184 Q660,174 780,222 Z" fill="#8b7359" />
          <rect x="498" y="152" width="128" height="36" fill="#705a44" stroke="#473626" strokeWidth="1.2" />
          <rect x="512" y="132" width="24" height="24" fill="#634f3b" />
          <rect x="556" y="124" width="28" height="32" fill="#634f3b" />
          <rect x="600" y="136" width="20" height="20" fill="#634f3b" />
          {/* Subtle distant trireme ship sails heading across the bay */}
          {[320, 392].map((sx, idx) => (
            <g key={sx} transform={`translate(${sx}, ${236 + idx * 14})`} opacity="0.72">
              <path d="M-16,4 L16,4 L10,11 L-10,11 Z" fill="#4f3827" />
              <path d="M-10,-14 Q2,-18 12,-14 Q8,-4 10,2 L-10,2 Z" fill="#faf4e6" stroke="#5c5047" strokeWidth="1" />
            </g>
          ))}
          {/* Foreground olive branch framing left corner */}
          <path d="M0,78 Q88,92 162,158" stroke="#3c5439" strokeWidth="4" fill="none" />
          {[
            [42, 82],
            [78, 92],
            [116, 118],
            [144, 144],
          ].map(([ox, oy], i) => (
            <ellipse key={ox} cx={ox} cy={oy} rx="14" ry="5.5" fill="#52754c" transform={`rotate(${18 + i * 8} ${ox} ${oy})`} />
          ))}
          {/* Foreground Mount Ida marble ledge */}
          <rect x="0" y="316" width="800" height="134" fill="#e6dcc7" stroke="#6c5c47" strokeWidth="2" />
          <rect x="0" y="316" width="800" height="14" fill="#f5efe0" />
          {/* The golden apple resting in calm golden sunlight */}
          <g transform="translate(226, 286)">
            <ellipse cx="4" cy="48" rx="48" ry="10" fill="#5c4b37" opacity="0.28" />
            <path d="M0,-34 C4,-54 12,-60 18,-62" stroke="#4d321c" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M4,-44 C18,-58 36,-54 38,-42 C24,-34 12,-36 4,-44 Z" fill="#1f4b37" stroke="#241d18" strokeWidth="1.6" />
            <path
              d="M0,-34 C-22,-46 -46,-26 -44,6 C-42,36 -18,52 0,46 C18,52 42,36 44,6 C46,-26 22,-46 0,-34 Z"
              fill="url(#goldAppleGlow)"
              stroke="#241d18"
              strokeWidth="2.2"
            />
            <path d="M-20,-16 Q-26,4 -18,22" stroke="#fff9d6" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
          </g>
          <text x="536" y="372" textAnchor="middle" fill="#241d18" fontSize="22" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="600">
            One golden apple, a distant walled city —
          </text>
          <text x="536" y="402" textAnchor="middle" fill="#4f4236" fontSize="18" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
            and the legend of the Trojan War begins
          </text>
          <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.65" />
        </svg>
      </div>
    );
  }

  // Story 5, Scene 5: Innovation Today — global classrooms connecting ideas & devices
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f4efe4]" role="img" aria-label={alt}>
      <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="450" fill="#efe7d7" />
        {/* Clean world globe motif in center */}
        <circle cx="400" cy="196" r="118" fill="#dbe6df" stroke="#1f4b37" strokeWidth="2.2" />
        <ellipse cx="400" cy="196" rx="56" ry="118" fill="none" stroke="#1f4b37" strokeWidth="1.2" opacity="0.45" />
        <line x1="282" y1="196" x2="518" y2="196" stroke="#1f4b37" strokeWidth="1.2" opacity="0.45" />
        <path d="M298,142 Q400,164 502,142 M298,250 Q400,228 502,250" fill="none" stroke="#1f4b37" strokeWidth="1.2" opacity="0.45" />
        {/* Connection arcs between classrooms */}
        <path d="M180,222 Q290,94 400,136" fill="none" stroke="#8e1f1c" strokeWidth="2.2" strokeDasharray="6 5" />
        <path d="M620,222 Q510,94 400,136" fill="none" stroke="#a47926" strokeWidth="2.2" strokeDasharray="6 5" />
        <circle cx="400" cy="136" r="7" fill="#8e1f1c" />
        {/* Left: Laptop */}
        <g transform="translate(88, 196)">
          <rect x="18" y="0" width="124" height="82" rx="6" fill="#2c332f" stroke="#241d18" strokeWidth="2" />
          <rect x="26" y="8" width="108" height="66" fill="#faf6ee" />
          <rect x="36" y="20" width="66" height="8" fill="#1f4b37" />
          <rect x="36" y="36" width="84" height="5" fill="#c9bca4" />
          <rect x="36" y="48" width="58" height="5" fill="#c9bca4" />
          <polygon points="0,82 160,82 172,96 -12,96" fill="#d9ceba" stroke="#241d18" strokeWidth="2" />
          <text x="80" y="122" textAnchor="middle" fill="#241d18" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Classrooms
          </text>
        </g>
        {/* Right: Tablet & smartphone */}
        <g transform="translate(566, 186)">
          <rect x="0" y="0" width="96" height="112" rx="8" fill="#2c332f" stroke="#241d18" strokeWidth="2" />
          <rect x="8" y="10" width="80" height="88" fill="#faf6ee" />
          <circle cx="48" cy="50" r="18" fill="#8e1f1c" />
          <path d="M48,32 C51,22 57,20 62,22" stroke="#1f4b37" strokeWidth="3" fill="none" />
          <rect x="108" y="36" width="46" height="76" rx="6" fill="#2c332f" stroke="#241d18" strokeWidth="2" />
          <rect x="114" y="44" width="34" height="56" fill="#e6efe9" />
          <text x="76" y="132" textAnchor="middle" fill="#241d18" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Everyday tools
          </text>
        </g>
        <text x="400" y="378" textAnchor="middle" fill="#241d18" fontSize="16" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
          From an ancient orchard fruit to a modern symbol of innovation worldwide
        </text>
        <rect x="20" y="20" width="760" height="410" fill="none" stroke="#a47926" strokeWidth="1.4" opacity="0.6" />
      </svg>
    </div>
  );
}

/**
 * Illustrated monogram / bust plate for characters without a cropped photo slice
 * (Snow White, The Evil Queen, Bill Gates).
 */
export function CharacterEmblemPlate({
  characterId,
  alt,
}: {
  characterId: string;
  alt: string;
}) {
  if (characterId === 'snow-white') {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#efe8da] p-4" role="img" aria-label={alt}>
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect x="8" y="8" width="224" height="164" fill="#faf6ee" stroke="#c8b38f" strokeWidth="1.5" />
          <circle cx="120" cy="86" r="56" fill="#e6efe9" stroke="#1f4b37" strokeWidth="1.2" opacity="0.7" />
          {/* Dark hair silhouette */}
          <path d="M84,96 Q84,48 120,48 Q156,48 156,96 Q152,110 144,104 L96,104 Q88,110 84,96 Z" fill="#241d18" />
          {/* Red bow */}
          <polygon points="104,50 120,58 104,64" fill="#8e1f1c" />
          <polygon points="136,50 120,58 136,64" fill="#8e1f1c" />
          <circle cx="120" cy="57" r="4" fill="#b42e2a" />
          {/* Modest face & collar */}
          <ellipse cx="120" cy="84" rx="22" ry="25" fill="#f7e5d0" stroke="#241d18" strokeWidth="1.6" />
          <circle cx="112" cy="82" r="2.2" fill="#241d18" />
          <circle cx="128" cy="82" r="2.2" fill="#241d18" />
          <path d="M114,94 Q120,99 126,94" stroke="#8e1f1c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M84,154 Q88,118 120,118 Q152,118 156,154 Z" fill="#233a5e" stroke="#241d18" strokeWidth="1.6" />
          <path d="M104,118 L120,132 L136,118" fill="#faf6ee" stroke="#a47926" strokeWidth="1.4" />
          {/* Two-tone apple held beside */}
          <g transform="translate(174, 128) scale(0.45)">
            <path d="M0,-26 C-15,-34 -34,-26 -35,-2 C-36,22 -16,38 0,34 Z" fill="#8e1f1c" stroke="#241d18" strokeWidth="3" />
            <path d="M0,-26 C15,-34 34,-26 35,-2 C36,22 16,38 0,34 Z" fill="#f3e7cf" stroke="#241d18" strokeWidth="3" />
          </g>
        </svg>
      </div>
    );
  }

  if (characterId === 'the-evil-queen') {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#ede4d8] p-4" role="img" aria-label={alt}>
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect x="8" y="8" width="224" height="164" fill="#faf6ee" stroke="#c8b38f" strokeWidth="1.5" />
          <circle cx="120" cy="86" r="56" fill="#ece2ec" stroke="#623254" strokeWidth="1.2" opacity="0.8" />
          {/* High regal collar */}
          <path d="M74,112 Q86,62 120,66 Q154,62 166,112 L152,154 L88,154 Z" fill="#4f2745" stroke="#241d18" strokeWidth="1.6" />
          {/* Dark cowl */}
          <path d="M90,94 Q90,52 120,52 Q150,52 150,94 Z" fill="#241d18" />
          {/* Gold crown */}
          <polygon points="98,56 104,34 114,48 120,28 126,48 136,34 142,56" fill="#c79a38" stroke="#241d18" strokeWidth="1.6" />
          {/* Face */}
          <ellipse cx="120" cy="84" rx="20" ry="24" fill="#f2e1cf" stroke="#241d18" strokeWidth="1.6" />
          <path d="M108,76 L116,78" stroke="#241d18" strokeWidth="1.6" />
          <path d="M132,76 L124,78" stroke="#241d18" strokeWidth="1.6" />
          <circle cx="112" cy="83" r="2" fill="#241d18" />
          <circle cx="128" cy="83" r="2" fill="#241d18" />
          <path d="M113,95 Q120,92 127,95" stroke="#6b1412" strokeWidth="1.8" fill="none" />
          {/* Cloak */}
          <path d="M84,154 Q88,116 120,118 Q152,116 156,154 Z" fill="#5e2d4f" stroke="#241d18" strokeWidth="1.6" />
          <circle cx="120" cy="128" r="6" fill="#c79a38" stroke="#241d18" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#eae6dd] p-4" role="img" aria-label={alt}>
      <svg viewBox="0 0 240 180" className="h-full w-full">
        <rect x="8" y="8" width="224" height="164" fill="#faf6ee" stroke="#c8b38f" strokeWidth="1.5" />
        <circle cx="120" cy="86" r="56" fill="#e6ebee" stroke="#364c5f" strokeWidth="1.2" opacity="0.8" />
        {/* Hair */}
        <path d="M92,78 Q94,46 120,46 Q146,46 148,78 L142,68 Q120,56 98,68 Z" fill="#7c6858" stroke="#241d18" strokeWidth="1.5" />
        {/* Face */}
        <ellipse cx="120" cy="84" rx="22" ry="25" fill="#f3dfc9" stroke="#241d18" strokeWidth="1.6" />
        {/* Glasses */}
        <rect x="103" y="76" width="14" height="11" rx="2" fill="none" stroke="#241d18" strokeWidth="1.8" />
        <rect x="123" y="76" width="14" height="11" rx="2" fill="none" stroke="#241d18" strokeWidth="1.8" />
        <line x1="117" y1="81" x2="123" y2="81" stroke="#241d18" strokeWidth="1.6" />
        <circle cx="110" cy="81" r="1.8" fill="#241d18" />
        <circle cx="130" cy="81" r="1.8" fill="#241d18" />
        <path d="M113,96 Q120,101 127,96" stroke="#241d18" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {/* Neat sweater & collar */}
        <path d="M84,154 Q88,118 120,118 Q152,118 156,154 Z" fill="#324f68" stroke="#241d18" strokeWidth="1.6" />
        <polygon points="110,118 120,132 130,118" fill="#faf6ee" stroke="#241d18" strokeWidth="1.2" />
        {/* Small laptop/window badge */}
        <rect x="164" y="114" width="38" height="28" rx="3" fill="#ebe3d2" stroke="#241d18" strokeWidth="1.6" />
        <rect x="170" y="120" width="26" height="16" fill="#1f4b37" />
      </svg>
    </div>
  );
}

/**
 * Botanical illustrated apple medallions for the 16 concepts in Section 3.
 */
export function SymbolAppleIllustration({
  symbol,
  size = 'md',
}: {
  symbol: SymbolConcept;
  size?: 'md' | 'lg';
}) {
  const palette: Record<SymbolConcept['colorTone'], { body: string; accent: string; bg: string }> = {
    apple: { body: '#8e1f1c', accent: '#f2c3b8', bg: '#f6eae8' },
    forest: { body: '#1f4b37', accent: '#b7d4c2', bg: '#e9f0eb' },
    gold: { body: '#b38328', accent: '#f3e1ab', bg: '#f6f0de' },
    amber: { body: '#a65a24', accent: '#f1d0b0', bg: '#f6ede4' },
    plum: { body: '#5f2d4f', accent: '#e3c7da', bg: '#f2eaf0' },
    slate: { body: '#2f495c', accent: '#c3d5e2', bg: '#e9eff3' },
  };

  const colors = palette[symbol.colorTone];
  const dims = size === 'lg' ? 'h-32 w-32' : 'h-20 w-20';

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border border-[#dfd4be] ${dims}`}
      style={{ backgroundColor: colors.bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-[78%] w-[78%]">
        {/* Stem & leaf */}
        <path d="M50,24 C51,14 55,9 61,7" stroke="#4d321c" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path
          d="M52,18 C61,9 72,11 74,18 C65,24 56,23 52,18 Z"
          fill="#1f4b37"
          stroke="#241d18"
          strokeWidth="1.5"
        />

        {symbol.appleMotif === 'two-tone' ? (
          <>
            <path
              d="M50,28 C38,20 18,30 18,54 C18,78 36,90 50,84 Z"
              fill={colors.body}
              stroke="#241d18"
              strokeWidth="2.2"
            />
            <path
              d="M50,28 C62,20 82,30 82,54 C82,78 64,90 50,84 Z"
              fill="#faf6ee"
              stroke="#241d18"
              strokeWidth="2.2"
            />
          </>
        ) : symbol.appleMotif === 'cut-seeds' ? (
          <>
            <path
              d="M50,28 C34,18 16,30 18,56 C20,80 38,90 50,84 C62,90 80,80 82,56 C84,30 66,18 50,28 Z"
              fill="#f8f1e2"
              stroke={colors.body}
              strokeWidth="4.5"
            />
            <ellipse cx="43" cy="56" rx="4" ry="7" fill="#4d321c" transform="rotate(-14 43 56)" />
            <ellipse cx="57" cy="56" rx="4" ry="7" fill="#4d321c" transform="rotate(14 57 56)" />
            <circle cx="50" cy="48" r="2.2" fill="#4d321c" />
          </>
        ) : (
          <>
            <path
              d="M50,28 C34,18 16,30 18,56 C20,80 38,90 50,84 C62,90 80,80 82,56 C84,30 66,18 50,28 Z"
              fill={colors.body}
              stroke="#241d18"
              strokeWidth="2.2"
            />
            <path
              d="M34,40 Q28,54 34,68"
              stroke={colors.accent}
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </>
        )}

        {/* Small engraved inner emblem unique to concept */}
        {symbol.appleMotif === 'crown' && (
          <polygon points="40,56 43,45 48,52 50,42 52,52 57,45 60,56" fill="#e8c873" />
        )}
        {symbol.appleMotif === 'falling' && (
          <path d="M50,40 L50,68 M42,60 L50,68 L58,60" stroke="#faf6ee" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        )}
        {symbol.appleMotif === 'light' && (
          <circle cx="50" cy="55" r="8" fill="#f7e5ab" />
        )}
        {symbol.appleMotif === 'golden' && (
          <path d="M50,40 L53,51 L64,51 L55,58 L58,69 L50,62 L42,69 L45,58 L36,51 L47,51 Z" fill="#fff2c2" opacity="0.85" />
        )}
        {symbol.appleMotif === 'cross' && (
          <path d="M40,46 L60,66 M60,46 L40,66" stroke="#faf6ee" strokeWidth="2.6" strokeLinecap="round" />
        )}
        {symbol.appleMotif === 'twin' && (
          <>
            <circle cx="43" cy="56" r="7" fill="none" stroke="#faf6ee" strokeWidth="2.2" />
            <circle cx="57" cy="56" r="7" fill="none" stroke="#faf6ee" strokeWidth="2.2" />
          </>
        )}
        {symbol.appleMotif === 'hourglass' && (
          <polygon points="41,44 59,44 50,55 59,68 41,68 50,55" fill="#faf6ee" opacity="0.85" />
        )}
        {symbol.appleMotif === 'scales' && (
          <path d="M50,43 L50,68 M37,49 L63,49 M39,60 L43,49 L47,60 Z M53,60 L57,49 L61,60 Z" stroke="#faf6ee" strokeWidth="1.8" fill="none" />
        )}
        {symbol.appleMotif === 'compass' && (
          <>
            <circle cx="50" cy="56" r="11" fill="none" stroke="#faf6ee" strokeWidth="2" />
            <polygon points="50,47 53,56 50,65 47,56" fill="#faf6ee" />
          </>
        )}
        {symbol.appleMotif === 'mirror' && (
          <ellipse cx="50" cy="55" rx="9" ry="13" fill="#faf6ee" opacity="0.7" />
        )}
        {symbol.appleMotif === 'sprout' && (
          <path d="M50,67 L50,48 M50,54 Q40,50 42,43 Q48,43 50,52 M50,52 Q60,48 58,41 Q52,41 50,50" stroke="#faf6ee" strokeWidth="2" fill="none" />
        )}
      </svg>
    </div>
  );
}
