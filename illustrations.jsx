// Illustrations: polaroid-based couple + decorative elements
const PALETTE = {
  cream: '#FBF3EC',
  creamDeep: '#F5E6D8',
  blush: '#F7C8C9',
  blushDeep: '#E89B9D',
  rose: '#D96C75',
  roseDeep: '#B14A56',
  pink: '#FFD6DC',
  gold: '#D4A574',
  goldDeep: '#A67B4C',
  ink: '#3A2329',
  inkSoft: '#6B4A52',
  green: '#8FAE7A',
  greenDeep: '#5F7D4E',
  sky: '#CFE3EE',
  sand: '#F3E3C7',
};

const POLAROID_SRC = 'assets/couple-polaroid.png';

// ── Polaroid: the couple shown as a taped polaroid photo ───────────────────
// The source image IS already a polaroid illustration with "1 Month!" caption.
// We crop off that caption and use it as-is. Add optional tape on top.
function Polaroid({ size = 280, rotate = 0, tape = true, caption = null }) {
  // Source image: 862x904, with polaroid caption at the bottom ~120px
  // We'll display the top ~780px of the image (hiding the "1 Month!" caption).
  const w = size;
  const naturalAspect = 862 / 780; // visible aspect after cropping caption
  const h = w / naturalAspect;
  return (
    <div style={{
      position: 'relative',
      width: w, height: h,
      transform: `rotate(${rotate}deg)`,
      transformOrigin: 'center',
      filter: 'drop-shadow(0 14px 26px rgba(58,35,41,0.35))',
    }}>
      {tape && (
        <div style={{
          position: 'absolute',
          top: -10, left: '50%',
          transform: 'translateX(-50%) rotate(-3deg)',
          width: w * 0.28, height: 22,
          background: 'linear-gradient(180deg, #F0DEB4 0%, #E4CF9A 100%)',
          opacity: 0.85,
          border: '1px solid rgba(58,35,41,0.15)',
          zIndex: 2,
        }}/>
      )}
      <div style={{
        width: w, height: h, overflow: 'hidden',
      }}>
        <img src={POLAROID_SRC} alt="us"
             style={{
               width: '100%',
               height: 'auto',
               display: 'block',
             }}/>
      </div>
    </div>
  );
}

// ── Couple: side-by-side polaroid, keeps same signature as before ──────────
// Used in scenes where CartoonJayesh + CartoonIshita used to sit side-by-side.
// The scenes pass `size` — we map that to a reasonable polaroid size.
function CartoonJayesh({ size = 200 }) {
  // When called solo, render a polaroid. Scenes often render Jayesh AND Ishita
  // adjacent — we detect that by using a display:none trick? simpler: just
  // render the full polaroid here and make CartoonIshita invisible/filler so
  // we don't double-render.
  return <Polaroid size={size * 1.6} rotate={-2}/>;
}
function CartoonIshita({ size = 200 }) {
  // Render an invisible spacer so pre-existing layouts (flex gap, absolute
  // positioning expectations) don't break catastrophically.
  return <div style={{ width: 0, height: 0 }}/>;
}

// ── Heart ──────────────────────────────────────────────────────────────────
function Heart({ size = 40, color = PALETTE.rose, outline = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <path d="M 20 34 C 20 34, 4 24, 4 14 C 4 8, 9 4, 14 4 C 17 4, 19 6, 20 8 C 21 6, 23 4, 26 4 C 31 4, 36 8, 36 14 C 36 24, 20 34, 20 34 Z"
            fill={color} stroke={outline ? PALETTE.ink : 'none'} strokeWidth="1.5"/>
      <ellipse cx="14" cy="12" rx="3" ry="2" fill="white" opacity="0.6"/>
    </svg>
  );
}

// ── Lily ───────────────────────────────────────────────────────────────────
function Lily({ size = 120, petalColor = PALETTE.blush, centerColor = PALETTE.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ overflow: 'visible' }}>
      {[0, 60, 120, 180, 240, 300].map((rot, i) => (
        <g key={i} transform={`rotate(${rot} 60 60)`}>
          <path d="M 60 60 Q 50 30 60 10 Q 70 30 60 60"
                fill={petalColor} stroke={PALETTE.ink} strokeWidth="1.5"
                opacity={0.92}/>
          <path d="M 60 60 Q 58 35 60 15" stroke={PALETTE.roseDeep} strokeWidth="1" fill="none" opacity="0.4"/>
        </g>
      ))}
      {[0, 72, 144, 216, 288].map((rot, i) => (
        <g key={i} transform={`rotate(${rot} 60 60)`}>
          <line x1="60" y1="60" x2="60" y2="48" stroke={PALETTE.goldDeep} strokeWidth="1.5"/>
          <circle cx="60" cy="46" r="2.5" fill={centerColor}/>
        </g>
      ))}
      <circle cx="60" cy="60" r="5" fill={PALETTE.goldDeep}/>
    </svg>
  );
}

// ── Wave ───────────────────────────────────────────────────────────────────
function Wave({ width = 400, height = 60, color = PALETTE.sky, offset = 0, opacity = 1 }) {
  const path = `M 0 ${height/2}
                Q ${width*0.125} ${height/2 - 15 + offset} ${width*0.25} ${height/2}
                T ${width*0.5} ${height/2}
                T ${width*0.75} ${height/2}
                T ${width} ${height/2}
                L ${width} ${height} L 0 ${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', opacity }}>
      <path d={path} fill={color}/>
    </svg>
  );
}

// ── Palm tree ──────────────────────────────────────────────────────────────
function Palm({ size = 200 }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 200 280">
      <path d="M 95 280 Q 92 200 98 130 Q 100 100 102 90" stroke={PALETTE.goldDeep} strokeWidth="8" fill="none" strokeLinecap="round"/>
      {[0,1,2,3,4,5].map(i => (
        <ellipse key={i} cx={96 + i*0.8} cy={260 - i*25} rx="6" ry="2" fill={PALETTE.ink} opacity="0.3"/>
      ))}
      <circle cx="92" cy="95" r="6" fill={PALETTE.goldDeep} stroke={PALETTE.ink} strokeWidth="1"/>
      <circle cx="104" cy="98" r="5" fill={PALETTE.goldDeep} stroke={PALETTE.ink} strokeWidth="1"/>
      {[
        { rot: -70 }, { rot: -30 }, { rot: 0 }, { rot: 40 }, { rot: 75 },
        { rot: -110 }, { rot: 110 },
      ].map((l, i) => (
        <g key={i} transform={`translate(100 90) rotate(${l.rot})`}>
          <path d="M 0 0 Q 30 -10 70 -5 Q 60 0 70 5 Q 30 10 0 0 Z"
                fill={PALETTE.green} stroke={PALETTE.greenDeep} strokeWidth="1.5"/>
          <path d="M 5 0 L 65 0" stroke={PALETTE.greenDeep} strokeWidth="1" opacity="0.6"/>
        </g>
      ))}
    </svg>
  );
}

// ── Sushi ──────────────────────────────────────────────────────────────────
function Sushi({ size = 100 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <ellipse cx="50" cy="60" rx="35" ry="28" fill={PALETTE.ink}/>
      <ellipse cx="50" cy="60" rx="28" ry="22" fill="#FBFBF4" stroke={PALETTE.ink} strokeWidth="1.5"/>
      {[[40,55],[55,52],[48,65],[60,62],[38,68],[55,70]].map(([x,y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2" ry="1.5" fill="white" stroke={PALETTE.ink} strokeWidth="0.5"/>
      ))}
      <ellipse cx="50" cy="40" rx="30" ry="8" fill={PALETTE.blushDeep} stroke={PALETTE.ink} strokeWidth="1.5"/>
      <path d="M 30 38 Q 40 36 50 38 Q 60 36 70 38" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <g transform="translate(20 20)">
        <path d="M 0 -6 L 1.5 -1.5 L 6 0 L 1.5 1.5 L 0 6 L -1.5 1.5 L -6 0 L -1.5 -1.5 Z" fill={PALETTE.gold}/>
      </g>
    </svg>
  );
}

// ── Missal Pav ─────────────────────────────────────────────────────────────
function MissalPav({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <ellipse cx="60" cy="85" rx="45" ry="12" fill={PALETTE.ink} opacity="0.2"/>
      <path d="M 15 70 Q 15 95 60 95 Q 105 95 105 70 Z" fill="#F5F5F5" stroke={PALETTE.ink} strokeWidth="2"/>
      <ellipse cx="60" cy="70" rx="45" ry="8" fill="#E8E8E8" stroke={PALETTE.ink} strokeWidth="2"/>
      <ellipse cx="60" cy="68" rx="40" ry="6" fill="#C54A2E"/>
      {[[40,66],[55,65],[70,67],[80,66],[48,68],[68,68]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#8B3020"/>
      ))}
      <g stroke={PALETTE.gold} strokeWidth="1" fill="none">
        <path d="M 35 64 Q 45 60 55 64"/><path d="M 55 62 Q 65 58 75 62"/>
        <path d="M 70 64 Q 80 61 85 64"/><path d="M 40 66 Q 50 63 58 66"/>
      </g>
      <path d="M 40 50 Q 38 40 42 35 Q 40 28 44 22" stroke={PALETTE.ink} strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round"/>
      <path d="M 60 48 Q 58 38 62 33 Q 60 26 64 20" stroke={PALETTE.ink} strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round"/>
      <path d="M 78 50 Q 76 40 80 35" stroke={PALETTE.ink} strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round"/>
      <ellipse cx="20" cy="78" rx="14" ry="10" fill={PALETTE.sand} stroke={PALETTE.ink} strokeWidth="1.5"/>
      <path d="M 20 70 L 20 86" stroke={PALETTE.goldDeep} strokeWidth="1.2" opacity="0.5"/>
    </svg>
  );
}

// ── Shopping bag ───────────────────────────────────────────────────────────
function ShoppingBag({ size = 80, color = PALETTE.rose }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <path d="M 22 28 Q 22 18 40 18 Q 58 18 58 28" stroke={PALETTE.ink} strokeWidth="2.5" fill="none"/>
      <rect x="18" y="28" width="44" height="46" rx="3" fill={color} stroke={PALETTE.ink} strokeWidth="2.5"/>
      <path d="M 30 40 L 50 40" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
    </svg>
  );
}

// ── Sun ────────────────────────────────────────────────────────────────────
function Sun({ size = 120, color = PALETTE.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      {[0,45,90,135,180,225,270,315].map((rot, i) => (
        <g key={i} transform={`rotate(${rot} 60 60)`}>
          <line x1="60" y1="20" x2="60" y2="8" stroke={color} strokeWidth="4" strokeLinecap="round"/>
        </g>
      ))}
      <circle cx="60" cy="60" r="28" fill={color} stroke={PALETTE.ink} strokeWidth="2"/>
      <circle cx="52" cy="55" r="2" fill={PALETTE.ink}/>
      <circle cx="68" cy="55" r="2" fill={PALETTE.ink}/>
      <path d="M 52 65 Q 60 72 68 65" stroke={PALETTE.ink} strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ── Star ───────────────────────────────────────────────────────────────────
function Star({ size = 20, color = PALETTE.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20">
      <path d="M 10 0 L 12 7 L 20 8 L 14 13 L 16 20 L 10 16 L 4 20 L 6 13 L 0 8 L 8 7 Z" fill={color}/>
    </svg>
  );
}

// ── Speech bubble ──────────────────────────────────────────────────────────
function SpeechBubble({ width = 280, height = 100, text, fontSize = 22, tail = 'left' }) {
  const tailPath = tail === 'left'
    ? `M 40 ${height} L 30 ${height + 20} L 65 ${height} Z`
    : `M ${width-40} ${height} L ${width-30} ${height+20} L ${width-65} ${height} Z`;
  return (
    <svg width={width} height={height + 25} viewBox={`0 0 ${width} ${height+25}`} style={{ overflow: 'visible' }}>
      <rect x="2" y="2" width={width-4} height={height-4} rx="20"
            fill="white" stroke={PALETTE.ink} strokeWidth="2.5"/>
      <path d={tailPath} fill="white" stroke={PALETTE.ink} strokeWidth="2.5" strokeLinejoin="round"/>
      <foreignObject x="14" y="8" width={width - 28} height={height - 16}>
        <div style={{
          fontFamily: 'Caveat, cursive',
          fontSize,
          color: PALETTE.ink,
          textAlign: 'center',
          lineHeight: 1.15,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: '100%', height: '100%',
        }}>{text}</div>
      </foreignObject>
    </svg>
  );
}

// ── Paper plane ────────────────────────────────────────────────────────────
function PaperPlane({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      <path d="M 5 30 L 55 8 L 45 55 L 30 38 L 5 30 Z" fill="#FFF" stroke={PALETTE.ink} strokeWidth="2"/>
      <path d="M 5 30 L 30 38 L 55 8" fill="none" stroke={PALETTE.ink} strokeWidth="2"/>
      <path d="M 30 38 L 35 52" stroke={PALETTE.ink} strokeWidth="1.5"/>
    </svg>
  );
}

// ── Confetti ───────────────────────────────────────────────────────────────
function Confetti({ color, shape = 'rect', size = 10 }) {
  if (shape === 'circle') return <svg width={size} height={size}><circle cx={size/2} cy={size/2} r={size/2 - 1} fill={color}/></svg>;
  if (shape === 'heart') return <Heart size={size} color={color} outline={false}/>;
  return <svg width={size} height={size * 0.4}><rect width={size} height={size * 0.4} fill={color} rx="1"/></svg>;
}

Object.assign(window, {
  PALETTE,
  Polaroid,
  CartoonJayesh, CartoonIshita,
  Heart, Lily, Wave, Palm,
  Sushi, MissalPav, ShoppingBag, Sun, Star,
  SpeechBubble, PaperPlane, Confetti,
});
