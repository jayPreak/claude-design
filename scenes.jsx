// Scenes for the anniversary video — uses Polaroid photo throughout

// ── Scene 1: Opener ────────────────────────────────────────────────────────
function SceneOpener({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const hearts = Array.from({ length: 14 }).map((_, i) => {
          const seed = i * 37;
          const x = 80 + (seed * 71) % 1760;
          const delay = (i % 7) * 0.18;
          const t = Math.max(0, localTime - delay);
          const y = 1100 - t * 180 - ((seed * 13) % 80);
          const sway = Math.sin(t * 1.6 + i) * 20;
          const opacity = clamp(Math.min(t * 1.5, 1) * (1 - Math.max(0, (localTime - duration + 0.8)) / 0.8), 0, 0.85);
          const size = 22 + (i % 4) * 6;
          const color = [PALETTE.rose, PALETTE.blush, PALETTE.blushDeep, PALETTE.roseDeep][i % 4];
          return (
            <div key={i} style={{
              position: 'absolute', left: x + sway, top: y,
              opacity, transform: `rotate(${Math.sin(t + i) * 12}deg)`,
            }}>
              <Heart size={size} color={color} outline={false}/>
            </div>
          );
        });

        const titleT = Easing.easeOutBack(clamp(localTime / 0.9, 0, 1));
        const subT = Easing.easeOutCubic(clamp((localTime - 0.8) / 0.6, 0, 1));
        const exitT = clamp((localTime - (duration - 0.8)) / 0.8, 0, 1);
        const globalOpacity = 1 - Easing.easeInCubic(exitT);

        const coupleIn = Easing.easeOutBack(clamp((localTime - 1.4) / 1.2, 0, 1));
        const coupleExit = Easing.easeInCubic(exitT);
        const sway = Math.sin(localTime * 1.2) * 2;
        const float = Math.sin(localTime * 1.5) * 6;

        return (
          <div style={{
            position: 'absolute', inset: 0, opacity: globalOpacity,
            background: `linear-gradient(160deg, ${PALETTE.cream} 0%, ${PALETTE.pink} 100%)`,
          }}>
            {hearts}

            <div style={{
              position: 'absolute', top: 90, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22, letterSpacing: '0.35em',
              color: PALETTE.roseDeep,
              opacity: subT * 0.85,
              textTransform: 'uppercase',
            }}>
              {C.opener_date}
            </div>

            <div style={{
              position: 'absolute', top: 150, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 260, lineHeight: 1,
              color: PALETTE.roseDeep,
              transform: `scale(${0.6 + titleT * 0.4})`,
              opacity: titleT,
              fontWeight: 700,
            }}>
              {C.opener_title_big}
            </div>

            <div style={{
              position: 'absolute', top: 420, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 60, fontStyle: 'italic',
              color: PALETTE.ink,
              opacity: subT,
              transform: `translateY(${(1-subT) * 20}px)`,
            }}>
              {C.opener_sub}
            </div>

            {/* Polaroid center-bottom */}
            <div style={{
              position: 'absolute', left: '50%', top: 540,
              transform: `translateX(-50%) scale(${coupleIn}) translateY(${float}px)`,
              opacity: coupleIn * (1 - coupleExit),
            }}>
              <Polaroid size={380} rotate={sway}/>
            </div>

            {/* Heart above polaroid */}
            <div style={{
              position: 'absolute', left: '50%', top: 510,
              transform: `translateX(-50%) scale(${1 + Math.sin(localTime * 3) * 0.15})`,
              opacity: coupleIn,
            }}>
              <Heart size={56} color={PALETTE.rose}/>
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 2: Alibaug ───────────────────────────────────────────────────────
function SceneAlibaug({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.8, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.8)) / 0.8, 0, 1));
        const op = entry * (1 - exit);

        const w1 = Math.sin(localTime * 1.2) * 6;
        const w2 = Math.sin(localTime * 1.5 + 1) * 8;
        const w3 = Math.sin(localTime * 1.0 + 2) * 5;

        const sunY = 300 - entry * 40 + Math.sin(localTime * 0.6) * 6;
        const polSlide = Easing.easeOutBack(clamp((localTime - 0.4) / 1.1, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: `linear-gradient(180deg, ${PALETTE.pink} 0%, ${PALETTE.blush} 35%, ${PALETTE.sand} 65%, ${PALETTE.cream} 100%)`,
            }}/>

            <div style={{ position: 'absolute', left: 1440, top: sunY }}><Sun size={140}/></div>

            <div style={{ position: 'absolute', left: 40, bottom: 220 }}><Palm size={240}/></div>
            <div style={{ position: 'absolute', right: 40, bottom: 220, transform: 'scaleX(-1)' }}><Palm size={220}/></div>

            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 280 }}><Wave width={1920} height={90} color={PALETTE.sky} offset={w1} opacity={0.7}/></div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 230 }}><Wave width={1920} height={80} color="#B8D9E8" offset={w2} opacity={0.85}/></div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 180 }}><Wave width={1920} height={70} color="#94C5DA" offset={w3} opacity={0.95}/></div>

            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: 0, height: 200,
              background: `linear-gradient(180deg, ${PALETTE.sand} 0%, #E8D0A8 100%)`,
            }}/>

            {/* Polaroid flying in from left */}
            <div style={{
              position: 'absolute',
              left: '50%', top: 560,
              transform: `translateX(-50%) translateX(${(1 - polSlide) * -400}px) rotate(${-5 + polSlide * 3}deg) scale(${0.85 + polSlide * 0.15})`,
              opacity: polSlide,
            }}>
              <Polaroid size={360}/>
            </div>

            <div style={{
              position: 'absolute', top: 100, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 110, fontWeight: 700,
              color: PALETTE.roseDeep,
              opacity: entry,
              transform: `rotate(-2deg)`,
            }}>
              {C.alibaug_title}
            </div>
            <div style={{
              position: 'absolute', top: 230, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 34, fontStyle: 'italic',
              color: PALETTE.inkSoft,
              opacity: entry * 0.9,
              padding: '0 200px',
            }}>
              {C.alibaug_sub}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 3: Food ──────────────────────────────────────────────────────────
function SceneFood({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.6, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.7)) / 0.7, 0, 1));
        const op = entry * (1 - exit);
        const t = localTime;

        return (
          <div style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(ellipse at center, ${PALETTE.cream} 0%, ${PALETTE.creamDeep} 100%)`,
            opacity: op,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `radial-gradient(circle, ${PALETTE.blush} 2px, transparent 2px)`,
              backgroundSize: '50px 50px', opacity: 0.4,
            }}/>

            <div style={{
              position: 'absolute', top: 70, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 140, fontWeight: 700,
              color: PALETTE.roseDeep,
              transform: `rotate(-1.5deg)`,
              opacity: entry,
            }}>
              {C.food_title}
            </div>

            <div style={{
              position: 'absolute', top: 240, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 32, fontStyle: 'italic',
              color: PALETTE.inkSoft,
              opacity: clamp((t - 0.5) / 0.5, 0, 1),
              padding: '0 280px',
              lineHeight: 1.3,
            }}>
              {C.food_sub}
            </div>

            {/* Polaroid center */}
            {(() => {
              const appear = clamp((t - 0.3) / 0.8, 0, 1);
              const bop = Math.sin(t * 2.5) * 5;
              return (
                <div style={{
                  position: 'absolute', left: '50%', top: 440,
                  transform: `translateX(-50%) scale(${Easing.easeOutBack(appear)}) translateY(${bop}px)`,
                  opacity: appear,
                }}>
                  <Polaroid size={340} rotate={2}/>
                </div>
              );
            })()}

            {/* Sushi orbiting left */}
            {[0, 1, 2].map(i => {
              const appear = clamp((t - 0.4 - i * 0.2) / 0.6, 0, 1);
              const bounce = Math.sin(t * 2.5 + i) * 12;
              return (
                <div key={`sushi-${i}`} style={{
                  position: 'absolute',
                  left: 140 + i * 90,
                  top: 430 + bounce + (i % 2) * 60,
                  transform: `scale(${Easing.easeOutBack(appear)}) rotate(${(i - 1) * 15}deg)`,
                  opacity: appear,
                }}>
                  <Sushi size={110}/>
                </div>
              );
            })}

            {/* Missal left of polaroid */}
            {(() => {
              const appear = clamp((t - 0.6) / 0.7, 0, 1);
              return (
                <div style={{
                  position: 'absolute', left: 420, top: 780,
                  transform: `scale(${Easing.easeOutBack(appear) * 1.5}) rotate(${Math.sin(t) * 3}deg)`,
                  opacity: appear,
                }}>
                  <MissalPav size={160}/>
                </div>
              );
            })()}

            {/* Sushi right */}
            {[0, 1, 2].map(i => {
              const appear = clamp((t - 0.6 - i * 0.2) / 0.6, 0, 1);
              const bounce = Math.sin(t * 2.5 + i + 3) * 12;
              return (
                <div key={`sushi2-${i}`} style={{
                  position: 'absolute',
                  left: 1520 - i * 90,
                  top: 420 + bounce + (i % 2) * 60,
                  transform: `scale(${Easing.easeOutBack(appear)}) rotate(${(i - 0.5) * 20}deg)`,
                  opacity: appear,
                }}>
                  <Sushi size={110}/>
                </div>
              );
            })}

            {/* Missal right */}
            {(() => {
              const appear = clamp((t - 1.0) / 0.7, 0, 1);
              return (
                <div style={{
                  position: 'absolute', right: 420, top: 780,
                  transform: `scale(${Easing.easeOutBack(appear) * 1.5}) rotate(${Math.sin(t+1) * 3}deg)`,
                  opacity: appear,
                }}>
                  <MissalPav size={160}/>
                </div>
              );
            })()}

            {/* Hearts above polaroid */}
            {[0,1,2].map(i => {
              const delay = 0.6 + i * 0.15;
              const appear = clamp((t - delay) / 0.5, 0, 1);
              const float = Math.sin(t * 2 + i) * 10;
              return (
                <div key={i} style={{
                  position: 'absolute',
                  left: `calc(50% + ${(i - 1) * 60}px)`,
                  top: 380 + float,
                  transform: `translateX(-50%) scale(${appear})`,
                  opacity: appear * 0.9,
                }}>
                  <Heart size={28 + (i % 2) * 10} color={i % 2 ? PALETTE.rose : PALETTE.blushDeep}/>
                </div>
              );
            })}
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 4: Crowds ────────────────────────────────────────────────────────
function SceneCrowds({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.7, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.7)) / 0.7, 0, 1));
        const op = entry * (1 - exit);
        const scroll = localTime * 60;

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op,
            background: `linear-gradient(180deg, #FFE8D6 0%, ${PALETTE.blush} 50%, ${PALETTE.pink} 100%)` }}>

            <div style={{ position: 'absolute', bottom: 400, left: 0, right: 0, height: 200 }}>
              <svg width="100%" height="200" viewBox="0 0 1920 200" preserveAspectRatio="none">
                <path d="M 0 200 L 0 80 L 80 80 L 80 50 L 180 50 L 180 90 L 280 90 L 280 30 L 380 30 L 380 70 L 500 70 L 500 100 L 620 100 L 620 40 L 750 40 L 750 80 L 880 80 L 880 20 L 1000 20 L 1000 60 L 1120 60 L 1120 90 L 1260 90 L 1260 40 L 1400 40 L 1400 70 L 1540 70 L 1540 100 L 1680 100 L 1680 30 L 1820 30 L 1820 80 L 1920 80 L 1920 200 Z"
                      fill={PALETTE.roseDeep} opacity="0.4"/>
                {Array.from({length: 60}).map((_, i) => (
                  <rect key={i} x={(i * 31) % 1900 + 10} y={120 + ((i*7) % 60)} width="4" height="6" fill={PALETTE.gold} opacity={0.8}/>
                ))}
              </svg>
            </div>

            {/* String lights */}
            <div style={{ position: 'absolute', top: 40, left: 0, right: 0 }}>
              <svg width="100%" height="120" viewBox="0 0 1920 120" preserveAspectRatio="none">
                <path d="M 0 20 Q 480 80 960 20 T 1920 20" stroke={PALETTE.ink} strokeWidth="1.5" fill="none"/>
                {Array.from({length: 24}).map((_, i) => {
                  const x = i * 80 + 40;
                  const y = 20 + Math.sin((x / 1920) * Math.PI * 2 - Math.PI) * 40 + 40;
                  const flicker = 0.7 + 0.3 * Math.sin(localTime * 3 + i);
                  return (
                    <g key={i}>
                      <line x1={x} y1={y-5} x2={x} y2={y+5} stroke={PALETTE.ink} strokeWidth="1"/>
                      <circle cx={x} cy={y + 8} r="6" fill={PALETTE.gold} opacity={flicker}/>
                      <circle cx={x} cy={y + 8} r="12" fill={PALETTE.gold} opacity={flicker * 0.3}/>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Crowd silhouettes */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 400, overflow: 'hidden' }}>
              {Array.from({length: 14}).map((_, i) => {
                const x = ((i * 180) + scroll) % 2100 - 100;
                const height = 280 + (i % 4) * 30;
                const isFront = i % 3 === 0;
                return (
                  <div key={i} style={{ position: 'absolute', left: x, bottom: 0, opacity: isFront ? 0.5 : 0.3 }}>
                    <svg width="100" height={height} viewBox={`0 0 100 ${height}`}>
                      <circle cx="50" cy="40" r="28" fill={PALETTE.inkSoft}/>
                      <path d={`M 20 80 Q 20 110 25 130 L 25 ${height} L 75 ${height} L 75 130 Q 80 110 80 80 Q 80 70 50 70 Q 20 70 20 80 Z`}
                            fill={PALETTE.inkSoft}/>
                    </svg>
                  </div>
                );
              })}
            </div>

            {/* Polaroid center */}
            {(() => {
              const bob = Math.sin(localTime * 2.5) * 4;
              const wobble = Math.sin(localTime * 1.5) * 2;
              return (
                <div style={{
                  position: 'absolute', left: '50%', bottom: 80,
                  transform: `translateX(-50%) translateY(${bob}px) rotate(${wobble}deg)`,
                  opacity: entry,
                }}>
                  <Polaroid size={360}/>
                </div>
              );
            })()}

            {/* Shopping bags */}
            <div style={{ position: 'absolute', bottom: 120, left: 320 + Math.sin(localTime * 2) * 10, transform: `rotate(${Math.sin(localTime * 2) * 8}deg)` }}>
              <ShoppingBag size={80} color={PALETTE.rose}/>
            </div>
            <div style={{ position: 'absolute', bottom: 130, right: 340 + Math.sin(localTime * 2 + 1) * 10, transform: `rotate(${Math.sin(localTime * 2 + 1) * 8}deg)` }}>
              <ShoppingBag size={80} color={PALETTE.gold}/>
            </div>

            <div style={{
              position: 'absolute', top: 180, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 96, fontWeight: 700,
              color: PALETTE.roseDeep,
              opacity: entry,
              transform: `rotate(1deg)`,
              lineHeight: 1,
            }}>
              {C.crowds_title}
            </div>
            <div style={{
              position: 'absolute', top: 300, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 30, fontStyle: 'italic',
              color: PALETTE.inkSoft,
              opacity: entry * 0.9,
              padding: '0 280px',
              lineHeight: 1.3,
            }}>
              {C.crowds_sub}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 5: Callback "I don't wanna talk to you" ──────────────────────────
function SceneCallback({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.6, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.7)) / 0.7, 0, 1));
        const op = entry * (1 - exit);

        const polIn = Easing.easeOutBack(clamp(localTime / 0.8, 0, 1));
        const bubbleIn = Easing.easeOutBack(clamp((localTime - 0.8) / 0.5, 0, 1));
        const punchline = Easing.easeOutCubic(clamp((localTime - 2.3) / 0.7, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op,
            background: `linear-gradient(160deg, ${PALETTE.cream} 0%, ${PALETTE.pink} 100%)` }}>

            <div style={{
              position: 'absolute', top: 80, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 18, letterSpacing: '0.3em',
              color: PALETTE.roseDeep, textTransform: 'uppercase',
              opacity: entry,
            }}>
              {C.callback_kicker}
            </div>

            {/* Polaroid on left */}
            <div style={{
              position: 'absolute', left: 260, top: 320,
              transform: `scale(${polIn}) rotate(-4deg)`,
              opacity: polIn,
            }}>
              <Polaroid size={380}/>
            </div>

            {/* Big speech bubble */}
            <div style={{
              position: 'absolute', right: 180, top: 380,
              transform: `scale(${bubbleIn})`,
              opacity: bubbleIn,
              transformOrigin: 'bottom left',
            }}>
              <SpeechBubble width={620} height={170} text={C.callback_line} fontSize={64} tail="left"/>
            </div>

            {/* Punchline bottom */}
            <div style={{
              position: 'absolute', bottom: 120, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 48, fontStyle: 'italic',
              color: PALETTE.ink,
              opacity: punchline,
              transform: `translateY(${(1 - punchline) * 20}px)`,
              padding: '0 240px',
              lineHeight: 1.3,
            }}>
              {C.callback_punch}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 6: Apology — lilies bloom ────────────────────────────────────────
function SceneApology({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.8, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.8)) / 0.8, 0, 1));
        const op = entry * (1 - exit);

        const lilyBloom = Easing.easeOutBack(clamp((localTime - 0.3) / 1.2, 0, 1));
        const polIn = Easing.easeOutBack(clamp((localTime - 0.8) / 1.0, 0, 1));
        const sorryIn = Easing.easeOutCubic(clamp((localTime - 1.4) / 0.8, 0, 1));
        const textIn = Easing.easeOutCubic(clamp((localTime - 2.4) / 0.8, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op,
            background: `radial-gradient(ellipse at 50% 45%, #FFF0F0 0%, ${PALETTE.pink} 60%, ${PALETTE.blush} 100%)` }}>

            {/* Floating petals */}
            {Array.from({length: 18}).map((_, i) => {
              const seed = i * 29;
              const x = (seed * 53) % 1920;
              const y = 100 + (seed * 31) % 800 + Math.sin(localTime * 0.8 + i) * 30;
              const rot = localTime * 20 + i * 18;
              const opacity = 0.3 + (i % 3) * 0.15;
              return (
                <div key={i} style={{
                  position: 'absolute', left: x, top: y,
                  transform: `rotate(${rot}deg)`, opacity,
                }}>
                  <svg width="24" height="32" viewBox="0 0 24 32">
                    <path d="M 12 2 Q 2 10 12 30 Q 22 10 12 2 Z" fill={PALETTE.blush}/>
                  </svg>
                </div>
              );
            })}

            {/* Lilies in corners */}
            {[
              {x: 120, y: 120, s: 0.55, d: 0.3},
              {x: 1620, y: 140, s: 0.55, d: 0.5},
              {x: 80, y: 720, s: 0.65, d: 0.7},
              {x: 1620, y: 760, s: 0.6, d: 0.4},
              {x: 260, y: 380, s: 0.4, d: 0.9},
              {x: 1500, y: 420, s: 0.45, d: 1.0},
            ].map((l, i) => {
              const b = Easing.easeOutBack(clamp((localTime - l.d) / 1.0, 0, 1));
              return (
                <div key={i} style={{
                  position: 'absolute', left: l.x, top: l.y,
                  transform: `scale(${b * l.s}) rotate(${i * 23 + Math.sin(localTime + i) * 5}deg)`,
                  opacity: b * 0.85,
                }}>
                  <Lily size={200} petalColor={i % 2 ? PALETTE.pink : "#FFEFF0"}/>
                </div>
              );
            })}

            {/* "I'm sorry" handwritten */}
            <div style={{
              position: 'absolute', top: 100, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 220, fontWeight: 700,
              color: PALETTE.roseDeep,
              opacity: sorryIn,
              transform: `translateY(${(1 - sorryIn) * 30}px) rotate(-3deg)`,
              lineHeight: 0.9,
            }}>
              {C.apology_big}
            </div>

            {/* Polaroid in center with lily beside it */}
            <div style={{
              position: 'absolute', left: '50%', top: 330,
              transform: `translateX(-50%) scale(${polIn}) rotate(3deg)`,
              opacity: polIn,
            }}>
              <Polaroid size={320}/>
            </div>
            {/* Lily on polaroid */}
            <div style={{
              position: 'absolute', left: 'calc(50% + 160px)', top: 300,
              transform: `scale(${Easing.easeOutBack(lilyBloom)}) rotate(${Math.sin(localTime)*5}deg)`,
              opacity: lilyBloom,
            }}>
              <Lily size={180} petalColor="#FFEFF0"/>
            </div>

            <div style={{
              position: 'absolute', bottom: 60, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 30, fontStyle: 'italic',
              color: PALETTE.ink,
              opacity: textIn,
              lineHeight: 1.35,
              padding: '0 280px',
              transform: `translateY(${(1-textIn) * 20}px)`,
            }}>
              {C.apology_text}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 7: Sri Lanka ─────────────────────────────────────────────────────
function SceneSriLanka({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 0.8, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.8)) / 0.8, 0, 1));
        const op = entry * (1 - exit);

        const w1 = Math.sin(localTime * 1.2) * 8;
        const w2 = Math.sin(localTime * 1.5 + 1) * 10;

        const planeProgress = clamp(localTime / duration, 0, 1);
        const planeX = -200 + planeProgress * 2200;
        const planeY = 200 + Math.sin(localTime * 2) * 20;

        const titleIn = Easing.easeOutCubic(clamp(localTime / 0.8, 0, 1));
        const polIn = Easing.easeOutBack(clamp((localTime - 0.6) / 1.0, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op,
            background: `linear-gradient(180deg, #FFCFBF 0%, #FFB4AE 30%, ${PALETTE.blush} 60%, #95C5CC 100%)` }}>

            {/* Stamp */}
            <div style={{
              position: 'absolute', top: 80, right: 120,
              border: `4px double ${PALETTE.roseDeep}`,
              padding: '14px 28px',
              transform: `rotate(${-8 + Math.sin(localTime) * 1}deg)`,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 20, letterSpacing: '0.25em',
              color: PALETTE.roseDeep, fontWeight: 700,
              textTransform: 'uppercase',
              background: 'rgba(255,255,255,0.3)',
              opacity: titleIn,
            }}>
              {C.sl_stamp}
            </div>

            <div style={{ position: 'absolute', left: 900, top: 280 }}><Sun size={160} color={PALETTE.rose}/></div>

            {/* Paper plane */}
            <div style={{
              position: 'absolute', left: planeX, top: planeY,
              transform: `rotate(${Math.sin(localTime * 2) * 8}deg)`,
            }}>
              <PaperPlane size={80}/>
              <svg style={{ position: 'absolute', right: 60, top: 20, width: 500, height: 60, overflow: 'visible' }}>
                <path d="M 0 30 Q 125 10 250 30 T 500 20" stroke={PALETTE.roseDeep} strokeWidth="2.5" strokeDasharray="8 8" fill="none" opacity="0.5"/>
              </svg>
            </div>

            <div style={{ position: 'absolute', left: 60, bottom: 260 }}><Palm size={280}/></div>
            <div style={{ position: 'absolute', right: 60, bottom: 240, transform: 'scaleX(-1)' }}><Palm size={260}/></div>

            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 180 }}><Wave width={1920} height={100} color="#7AAFB8" offset={w1} opacity={0.8}/></div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 130 }}><Wave width={1920} height={90} color="#5E96A1" offset={w2} opacity={0.95}/></div>

            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: `linear-gradient(180deg, ${PALETTE.sand} 0%, #E4C894 100%)` }}/>

            {/* Polaroid on sand */}
            <div style={{
              position: 'absolute', left: '50%', bottom: 60,
              transform: `translateX(-50%) scale(${polIn}) rotate(-3deg)`,
              opacity: polIn,
            }}>
              <Polaroid size={320}/>
            </div>

            <div style={{
              position: 'absolute', top: 380, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 130, fontWeight: 700,
              color: PALETTE.roseDeep,
              opacity: titleIn,
              transform: `translateY(${(1-titleIn) * 20}px)`,
              lineHeight: 1,
              textShadow: '0 3px 0 rgba(255,255,255,0.5)',
            }}>
              {C.sl_title}
            </div>
            <div style={{
              position: 'absolute', top: 550, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 34, fontStyle: 'italic',
              color: PALETTE.ink,
              opacity: titleIn * 0.9,
            }}>
              {C.sl_sub}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 8: Finale ────────────────────────────────────────────────────────
function SceneFinale({ start, end, C }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const entry = Easing.easeOutCubic(clamp(localTime / 1.0, 0, 1));
        const exit = Easing.easeInCubic(clamp((localTime - (duration - 0.5)) / 0.5, 0, 1));
        const op = entry * (1 - exit);
        const t = localTime;

        const confettiPieces = Array.from({length: 50}).map((_, i) => {
          const seed = i * 47;
          const angle = (seed * 7) % 360;
          const distance = Math.min(t * 400, 500 + (seed % 200));
          const px = 960 + Math.cos(angle * Math.PI / 180) * distance;
          const py = 540 + Math.sin(angle * Math.PI / 180) * distance + t * t * 80;
          const rot = t * 180 + i * 30;
          const colors = [PALETTE.rose, PALETTE.blush, PALETTE.gold, PALETTE.blushDeep, PALETTE.pink];
          const color = colors[i % colors.length];
          const shapes = ['rect', 'circle', 'heart'];
          return (
            <div key={i} style={{
              position: 'absolute', left: px, top: py,
              transform: `rotate(${rot}deg)`,
              opacity: clamp(1 - (t - 0.5) / 2.5, 0, 1),
            }}>
              <Confetti color={color} shape={shapes[i % 3]} size={14}/>
            </div>
          );
        });

        const titleIn = Easing.easeOutBack(clamp(t / 1.2, 0, 1));
        const polIn = Easing.easeOutBack(clamp((t - 1.0) / 1.0, 0, 1));
        const signIn = Easing.easeOutCubic(clamp((t - 2.3) / 0.8, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op,
            background: `radial-gradient(ellipse at 50% 40%, ${PALETTE.cream} 0%, ${PALETTE.pink} 45%, ${PALETTE.blush} 100%)` }}>

            {confettiPieces}

            <div style={{
              position: 'absolute', top: 80, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 200, fontWeight: 700,
              color: PALETTE.roseDeep,
              transform: `scale(${titleIn}) rotate(-2deg)`,
              opacity: titleIn, lineHeight: 1,
            }}>
              {C.finale_big}
            </div>

            <div style={{
              position: 'absolute', top: 320, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 64,
              color: PALETTE.ink,
              opacity: titleIn,
              letterSpacing: '0.02em',
            }}>
              {C.finale_names}
            </div>

            {/* Big polaroid center */}
            <div style={{
              position: 'absolute', left: '50%', top: 430,
              transform: `translateX(-50%) scale(${polIn}) translateY(${Math.sin(t * 2) * 5}px) rotate(${Math.sin(t) * 2}deg)`,
              opacity: polIn,
            }}>
              <Polaroid size={420}/>
            </div>
            {/* Big heart on top */}
            <div style={{
              position: 'absolute', left: '50%', top: 400,
              transform: `translateX(-50%) scale(${polIn * (1 + Math.sin(t*3)*0.15)})`,
              opacity: polIn,
            }}>
              <Heart size={72} color={PALETTE.rose}/>
            </div>

            {/* Lilies */}
            <div style={{ position: 'absolute', left: 160, top: 680, transform: `rotate(${-15 + Math.sin(t)*3}deg)`, opacity: polIn }}>
              <Lily size={180} petalColor={PALETTE.pink}/>
            </div>
            <div style={{ position: 'absolute', right: 160, top: 700, transform: `rotate(${15 + Math.sin(t+1)*3}deg)`, opacity: polIn }}>
              <Lily size={180} petalColor="#FFEFF0"/>
            </div>

            <div style={{
              position: 'absolute', bottom: 60, left: 0, right: 0,
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 60,
              color: PALETTE.roseDeep,
              opacity: signIn,
              transform: `translateY(${(1 - signIn) * 20}px)`,
              fontWeight: 600,
            }}>
              {C.finale_sign}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

Object.assign(window, {
  SceneOpener, SceneAlibaug, SceneFood, SceneCrowds,
  SceneCallback, SceneApology, SceneSriLanka, SceneFinale,
});
