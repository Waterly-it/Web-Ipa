/* ═══════════════════════════════════════════════════════════
   Digital Human Body Explorer — Stylesheet
   Colour rule: 60-30-10
   60% → bg + surface  (#F7F5F0 warm linen, white)
   30% → secondary     (#D4E4DB sage green, soft cards)
   10% → accent        (#5B8C6F muted forest, CTAs)
   ═══════════════════════════════════════════════════════════ */

/* ── Reset & Base ── */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  /* 60 % — backgrounds */
  --bg:        #F7F5F0;
  --bg-white:  #FFFFFF;

  /* 30 % — secondary surfaces */
  --surface:   #D4E4DB;
  --surface-2: #E8F0EC;
  --surface-3: #C9D5CE;

  /* 10 % — accent */
  --accent:    #5B8C6F;
  --accent-dk: #477058;
  --accent-lt: #7BAF91;

  /* Neutrals */
  --ink:       #2C3E35;
  --ink-soft:  #5A6E63;
  --ink-muted: #8A9A90;
  --border:    #D0D8D3;

  /* Utility */
  --radius:    12px;
  --radius-sm: 8px;
  --radius-lg: 20px;
  --shadow:    0 2px 12px rgba(44,62,53,.06);
  --shadow-md: 0 4px 24px rgba(44,62,53,.08);
  --shadow-lg: 0 8px 40px rgba(44,62,53,.10);
  --transition: .25s cubic-bezier(.4,0,.2,1);
  --font:      'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-mono: 'Cascadia Code', 'Fira Code', monospace;
  --wrap:      1200px;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
}

body {
  font-family: var(--font);
  color: var(--ink);
  background: var(--bg);
  line-height: 1.65;
  overflow-x: hidden;
}

img { display: block; max-width: 100%; }
a   { color: var(--accent); text-decoration: none; transition: color var(--transition); }
a:hover { color: var(--accent-dk); }

.wrap {
  width: min(var(--wrap), 100% - 48px);
  margin-inline: auto;
}

/* ── Navigation ── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(247,245,240,.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  transition: background var(--transition), box-shadow var(--transition);
}
.nav--scrolled { box-shadow: var(--shadow); }
.nav__wrap {
  width: min(var(--wrap), 100% - 48px);
  margin-inline: auto;
  display: flex; align-items: center; justify-content: space-between;
  height: 64px;
}
.nav__brand {
  font-weight: 700; font-size: 1.125rem; color: var(--ink);
  letter-spacing: -.01em;
}
.nav__brand:hover { color: var(--accent); }
.nav__links {
  display: flex; gap: 8px; list-style: none;
}
.nav__links a {
  display: block; padding: 8px 16px; border-radius: var(--radius-sm);
  font-size: .875rem; font-weight: 500; color: var(--ink-soft);
  transition: all var(--transition);
}
.nav__links a:hover { color: var(--accent); background: var(--surface-2); }

/* Mobile toggle */
.nav__toggle {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 8px;
}
.nav__toggle span {
  display: block; width: 22px; height: 2px; background: var(--ink);
  border-radius: 2px; transition: all var(--transition);
}

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 14px 28px; border: none; border-radius: var(--radius);
  font-family: var(--font); font-size: .9375rem; font-weight: 600;
  cursor: pointer; transition: all var(--transition);
  text-decoration: none; line-height: 1;
}
.btn--primary {
  background: var(--accent); color: #fff;
  box-shadow: 0 2px 8px rgba(91,140,111,.2);
}
.btn--primary:hover {
  background: var(--accent-dk); color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(91,140,111,.3);
}
.btn--primary:active { transform: translateY(0); }

.btn--outline {
  background: transparent; color: var(--accent);
  border: 2px solid var(--accent);
}
.btn--outline:hover {
  background: var(--accent); color: #fff;
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: .4; cursor: not-allowed; transform: none !important;
}

/* ── Hero ── */
.hero {
  position: relative;
  min-height: 100vh; min-height: 100dvh;
  display: flex; flex-direction: column; justify-content: space-between;
  background: linear-gradient(160deg, var(--surface-2) 0%, var(--bg) 50%, var(--surface) 100%);
  overflow: hidden;
  padding-top: 64px;
}
.hero__bg {
  position: absolute; inset: 0; pointer-events: none;
}
.hero__particles {
  position: absolute; inset: 0;
}
.hero__particles .particle {
  position: absolute; border-radius: 50%;
  background: var(--accent-lt);
  opacity: 0; animation: particleFade 4s ease-in-out infinite;
}
@keyframes particleFade {
  0%, 100% { opacity: 0; transform: translateY(0) scale(.8); }
  50%      { opacity: .18; transform: translateY(-30px) scale(1); }
}

.hero__grid {
  position: relative; z-index: 2;
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr);
  gap: 44px;
  align-items: center;
  padding: 48px 0 28px;
}
.hero__content {
  min-width: 0;
}
.hero__tag {
  display: inline-block;
  padding: 6px 16px; border-radius: 100px;
  background: var(--surface);
  font-size: .8125rem; font-weight: 600; color: var(--accent-dk);
  letter-spacing: .04em; text-transform: uppercase;
  margin-bottom: 20px;
}
.hero__title {
  font-size: clamp(2.25rem, 3.9vw, 3.5rem);
  font-weight: 800; line-height: 1.1;
  letter-spacing: -.03em;
  color: var(--ink);
  margin-bottom: 18px;
}
.hero__amp {
  display: inline-block;
  color: var(--accent);
  font-style: italic;
  padding: 0 .12em;
}
.hero__accent { color: var(--accent); }
.hero__desc {
  font-size: clamp(1rem, 1.2vw, 1.125rem);
  max-width: 480px; color: var(--ink-soft);
  line-height: 1.7; margin-bottom: 32px;
}
.hero__actions { display: flex; gap: 14px; flex-wrap: wrap; }

/* Hero Dual Anatomy Showcase (non-overlapping grid) */
.hero__showcase {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 20px;
  align-items: stretch;
  min-width: 0;
}
.hero__card {
  background: rgba(255, 255, 255, .86);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}
.hero__card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-lt);
}
.hero__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px;
}
.hero__card-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 12px;
  border-radius: 100px;
  background: var(--surface-2);
  color: var(--accent-dk);
  font-size: .75rem;
  font-weight: 700;
  letter-spacing: .02em;
}
.hero__card-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
.hero__card-link {
  font-size: .75rem;
  font-weight: 600;
  color: var(--ink-soft);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  transition: color var(--transition), background var(--transition);
}
.hero__card-link:hover {
  color: var(--accent-dk);
  background: var(--surface-2);
}
.hero__frame {
  position: relative;
  width: 100%;
  height: clamp(240px, 34vh, 320px);
  background: var(--bg-white);
  border: 1px solid var(--surface);
  border-radius: var(--radius);
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: zoom-in;
  appearance: none;
  font-family: inherit;
}
.hero__frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform .35s cubic-bezier(.4,0,.2,1);
}
.hero__frame:hover img,
.hero__frame:focus-visible img {
  transform: scale(1.03);
}
.hero__frame:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.hero__zoom-hint {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 100px;
  background: rgba(44, 62, 53, .78);
  color: #fff;
  font-size: .6875rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--transition), transform var(--transition);
  pointer-events: none;
}
.hero__frame:hover .hero__zoom-hint,
.hero__frame:focus-visible .hero__zoom-hint {
  opacity: 1;
  transform: translateY(0);
}

.hero__scroll {
  position: relative; z-index: 2;
  margin-inline: auto;
  padding-bottom: 24px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  color: var(--ink-muted); font-size: .75rem; letter-spacing: .06em;
  text-transform: uppercase;
}
.hero__scroll-line {
  width: 1px; height: 40px; background: var(--border);
  position: relative; overflow: hidden;
}
.hero__scroll-line::after {
  content: ''; position: absolute; top: -100%; left: 0;
  width: 1px; height: 100%; background: var(--accent);
  animation: scrollLine 2s ease-in-out infinite;
}
@keyframes scrollLine {
  0%   { top: -100%; }
  100% { top: 100%; }
}

/* ── Sections ── */
.section {
  padding: 100px 0;
}
.section--saraf  { background: var(--bg-white); }
.section--gerak  { background: var(--bg); }
.section--hubungan { background: var(--bg-white); }
.section--diagram  { background: var(--surface-2); }
.section--kuis     { background: var(--bg-white); }

.section__header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 56px;
}
.section__number {
  display: inline-block;
  font-size: .875rem; font-weight: 700;
  color: var(--accent);
  background: var(--surface);
  padding: 4px 14px; border-radius: 100px;
  margin-bottom: 16px;
  letter-spacing: .08em;
}
.section__title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 800; letter-spacing: -.02em;
  line-height: 1.15; margin-bottom: 14px;
  color: var(--ink);
}
.section__subtitle {
  font-size: 1.0625rem; color: var(--ink-soft);
  line-height: 1.7;
}

/* ── Cards ── */
.cards {
  display: grid; gap: 24px;
  margin-bottom: 48px;
}
.cards--three {
  grid-template-columns: repeat(3, 1fr);
}

.card {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 32px 28px;
  transition: all var(--transition);
  position: relative;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--accent-lt);
}
.card--gerak { background: var(--bg-white); }
.section--saraf .card { background: var(--bg); }

.card__icon {
  font-size: 2rem;
  width: 56px; height: 56px;
  display: flex; align-items: center; justify-content: center;
  background: var(--surface);
  border-radius: var(--radius);
  margin-bottom: 20px;
}
.card__title {
  font-size: 1.25rem; font-weight: 700;
  margin-bottom: 10px; color: var(--ink);
}
.card__desc {
  font-size: .9375rem; color: var(--ink-soft);
  line-height: 1.65; margin-bottom: 16px;
}
.card__list {
  list-style: none; margin-bottom: 16px;
  display: flex; flex-direction: column; gap: 8px;
}
.card__list li {
  font-size: .875rem; color: var(--ink-soft);
  padding-left: 20px; position: relative;
}
.card__list li::before {
  content: '';
  position: absolute; left: 0; top: 7px;
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent-lt);
}
.card__detail {
  display: flex; gap: 16px; margin-bottom: 16px;
}
.detail-item {
  flex: 1;
  background: var(--surface-2);
  border-radius: var(--radius-sm);
  padding: 12px;
  text-align: center;
}
.detail-item__label {
  display: block; font-size: .75rem; font-weight: 600;
  color: var(--ink-muted); text-transform: uppercase;
  letter-spacing: .06em; margin-bottom: 4px;
}
.detail-item__value {
  display: block; font-size: .875rem; font-weight: 600;
  color: var(--accent-dk);
}
.card__example {
  font-size: .8125rem; color: var(--ink-muted);
  padding: 12px 16px; border-radius: var(--radius-sm);
  background: var(--surface-2);
  border-left: 3px solid var(--accent-lt);
  line-height: 1.55;
}

/* ── Interactive Box ── */
.interactive-box {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
  margin-top: 8px;
}
.interactive-box--gerak { background: var(--surface-2); border-color: transparent; }
.interactive-box--scenario { background: var(--surface-2); border-color: transparent; }

.interactive-box__title {
  font-size: 1.125rem; font-weight: 700;
  margin-bottom: 28px; text-align: center;
  color: var(--ink);
}

/* Function Flow */
.function-flow {
  display: flex; align-items: stretch; gap: 12px;
}
.function-step {
  flex: 1;
  display: flex; gap: 14px;
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 18px;
  cursor: pointer;
  transition: all var(--transition);
}
.function-step--active {
  border-color: var(--accent);
  background: var(--surface-2);
  box-shadow: 0 0 0 3px rgba(91,140,111,.12);
}
.function-step:hover { border-color: var(--accent-lt); }
.function-step__num {
  width: 32px; height: 32px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--accent); color: #fff;
  border-radius: 50%; font-size: .875rem; font-weight: 700;
}
.function-step__content h4 {
  font-size: .9375rem; font-weight: 700;
  margin-bottom: 6px; color: var(--ink);
}
.function-step__content p {
  font-size: .8125rem; color: var(--ink-soft); line-height: 1.55;
}
.function-arrow {
  display: flex; align-items: center;
  font-size: 1.25rem; color: var(--accent); font-weight: 700;
}

/* Collab Demo */
.interactive-box--gerak .interactive-box__title {
  margin-bottom: 10px;
}
.collab-demo__subtitle {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 24px;
  font-size: .9375rem;
  color: var(--ink-soft);
  line-height: 1.6;
}
.collab-demo {
  max-width: 860px;
  margin-inline: auto;
}
.collab-demo__btn {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  width: 100%;
  padding: 15px 24px;
  background: var(--accent);
  color: #fff;
  border: none; border-radius: var(--radius);
  font-family: var(--font); font-size: 1rem; font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(91,140,111,.18);
}
.collab-demo__btn:hover {
  background: var(--accent-dk);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(91,140,111,.26);
}
.collab-demo__btn:active { transform: translateY(0); }
.collab-demo__btn.active { background: var(--accent-dk); }

/* Anatomical Arm Stage */
.arm-stage {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  margin-bottom: 20px;
}
.arm-stage__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding: 12px 18px;
  background: #FAFBF9;
  border-bottom: 1px solid var(--surface-2);
}
.arm-state-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .8125rem;
  color: var(--ink-soft);
}
.arm-state-badge strong {
  color: var(--ink);
  font-weight: 700;
}
.arm-state-badge__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 3px rgba(91,140,111,.18);
  transition: background var(--transition), box-shadow var(--transition);
}
.arm-stage.is-bent .arm-state-badge__dot {
  background: #D95B48;
  box-shadow: 0 0 0 3px rgba(217,91,72,.2);
}
.arm-stage__legend {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.arm-legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .75rem;
  font-weight: 600;
  color: var(--ink-soft);
}
.arm-legend-chip__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.arm-legend-chip--contract .arm-legend-chip__dot { background: #D95B48; }
.arm-legend-chip--relax .arm-legend-chip__dot    { background: var(--accent-lt); }

/* Responsive proportional anatomy canvas (820 x 430) */
.arm-diagram {
  position: relative;
  width: 100%;
  aspect-ratio: 820 / 430;
  background-color: #FAFDFB;
  background-image:
    radial-gradient(rgba(91, 140, 111, .14) 1px, transparent 1px);
  background-size: 22px 22px;
  overflow: hidden;
  container-type: inline-size;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.arm-diagram:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -3px;
}

/* SVG guides & leader lines */
.arm-diagram__guides {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}
.arm-arc {
  fill: none;
  stroke: var(--accent-lt);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke .45s ease, opacity .45s ease;
}
.arm-arc--track {
  stroke-dasharray: 5 5;
  opacity: .75;
}
.arm-arc--arrow {
  opacity: .85;
}
.arm-diagram.bent .arm-arc {
  stroke: var(--accent);
  opacity: 1;
}
.arm-leader {
  fill: none;
  stroke: #9FB0A6;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke .3s ease, stroke-width .3s ease;
}
.arm-leader-dot {
  fill: var(--accent);
  stroke: #FFFFFF;
  stroke-width: 1.5;
  transition: fill .3s ease, r .3s ease;
}
.arm-leader-dot--bisep,
.arm-leader-dot--trisep {
  fill: #D95B48;
}
.arm-leader-group {
  transition: opacity .35s ease;
}
.arm-leader-group--bent { opacity: 0; }
.arm-diagram.bent .arm-leader-group--straight { opacity: 0; }
.arm-diagram.bent .arm-leader-group--bent     { opacity: 1; }

/* Anatomical image parts — clean transparent PNGs with subtle contour drop-shadow */
.arm-part {
  position: absolute;
  pointer-events: none;
  transition: transform .65s cubic-bezier(.4, 0, .2, 1), filter .3s ease;
}
.arm-part__img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 3px 6px rgba(44, 62, 53, .12));
  transition: filter .3s ease;
}

/* 1. Tulang Lengan Atas (Humerus) */
.arm-part--upper {
  left: 41.2%;
  top: 61.9%;
  width: 34.4cqw;
  z-index: 2;
  transform: translate(-50%, -50%) rotate(-34.4deg) scaleX(-1);
}

/* 2. Tulang Lengan Bawah (Radius & Ulna) — anchored at exact elbow pivot */
.arm-part--lower-pivot {
  left: 57.07%;
  top: 61.86%;
  width: 0;
  height: 0;
  z-index: 2;
  transform: rotate(0deg);
}
.arm-diagram.bent .arm-part--lower-pivot {
  transform: rotate(-58deg);
}
.arm-part__lower-bone {
  position: absolute;
  left: -2.4cqw;
  top: -10.45cqw;
  width: 29.27cqw;
  height: 17.41cqw;
}
.arm-part__img--lower {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 3. Otot Bisep (upper front of humerus) */
.arm-part--bisep {
  left: 43.0%;
  top: 48.2%;
  width: 31.8cqw;
  z-index: 3;
  transform: translate(-50%, -50%) rotate(-8deg) scale(1.03, 0.74);
}
.arm-diagram.bent .arm-part--bisep {
  transform: translate(-50%, -57%) rotate(-13deg) scale(0.88, 1.08);
}

/* 4. Otot Trisep (underside of humerus) */
.arm-part--trisep {
  left: 41.6%;
  top: 72.2%;
  width: 29.0cqw;
  z-index: 3;
  transform: translate(-50%, -50%) rotate(-28deg) scale(0.93, 1.02);
}
.arm-diagram.bent .arm-part--trisep {
  transform: translate(-50%, -44%) rotate(-26deg) scale(1.05, 0.75);
}

/* 5. Sendi Siku (anatomical hinge highlight) */
.arm-part--joint {
  left: 57.07%;
  top: 61.86%;
  width: 5.4cqw;
  height: 5.4cqw;
  z-index: 4;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.arm-joint__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(91, 140, 111, .14);
  border: 2px dashed var(--accent);
  transition: transform .65s cubic-bezier(.4, 0, .2, 1), background .35s ease, box-shadow .35s ease;
}
.arm-joint__core {
  width: 26%;
  height: 26%;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid #FFFFFF;
  box-shadow: 0 1px 4px rgba(44,62,53,.28);
  position: relative;
  z-index: 1;
}
.arm-diagram.bent .arm-joint__ring {
  transform: rotate(-58deg) scale(1.08);
  background: rgba(91, 140, 111, .22);
  box-shadow: 0 0 0 6px rgba(91, 140, 111, .14);
}

/* Highlight contour glow when hovering a callout */
.arm-diagram[data-highlight="bisep"] .arm-part--bisep .arm-part__img,
.arm-diagram[data-highlight="trisep"] .arm-part--trisep .arm-part__img {
  filter: drop-shadow(0 0 8px rgba(217, 91, 72, .45)) saturate(1.12);
}
.arm-diagram[data-highlight="upper"] .arm-part--upper .arm-part__img,
.arm-diagram[data-highlight="lower"] .arm-part--lower-pivot .arm-part__img {
  filter: drop-shadow(0 0 8px rgba(91, 140, 111, .48)) contrast(1.06);
}
.arm-diagram[data-highlight="joint"] .arm-joint__ring {
  background: rgba(91, 140, 111, .3);
  box-shadow: 0 0 0 8px rgba(91, 140, 111, .18);
}

/* Floating Desktop Callouts */
.arm-callout {
  position: absolute;
  z-index: 6;
  background: rgba(255, 255, 255, .96);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: clamp(6px, 0.9cqw, 8px) clamp(9px, 1.3cqw, 12px);
  box-shadow: 0 3px 12px rgba(44, 62, 53, .08);
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition);
}
.arm-callout:hover {
  border-color: var(--accent);
  box-shadow: 0 5px 16px rgba(44, 62, 53, .12);
  transform: translateY(-1px);
}
.arm-callout__title {
  font-size: clamp(11px, 1.5cqw, 13px);
  font-weight: 700;
  color: var(--ink);
  line-height: 1.25;
  white-space: nowrap;
}
.arm-callout__sub {
  font-size: clamp(10px, 1.28cqw, 11.5px);
  color: var(--ink-soft);
  line-height: 1.25;
  white-space: nowrap;
}
.arm-callout__status {
  display: inline-block;
  align-self: flex-start;
  margin-top: 2px;
  padding: 2px 7px;
  border-radius: 100px;
  font-size: clamp(9.5px, 1.2cqw, 11px);
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
  transition: background .3s ease, color .3s ease;
}
.arm-callout__status--contract {
  background: #FCEAE6;
  color: #B43E2D;
}
.arm-callout__status--relax {
  background: var(--surface-2);
  color: var(--accent-dk);
}

.arm-callout--bisep  { left: 2.8%; top: 6.5%; }
.arm-callout--upper  { left: 2.2%; top: 53.5%; }
.arm-callout--trisep { left: 2.8%; top: 77.5%; }
.arm-callout--joint  { left: 57.07%; top: 79.5%; transform: translateX(-50%); text-align: center; }
.arm-callout--joint:hover { transform: translateX(-50%) translateY(-1px); }
.arm-callout--lower  { right: 2.4%; top: 7.5%; }

/* Mobile numbered pins (hidden on desktop) */
.arm-pin {
  display: none;
  position: absolute;
  z-index: 6;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--ink);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
  align-items: center;
  justify-content: center;
  border: 2px solid #FFFFFF;
  box-shadow: 0 2px 6px rgba(44, 62, 53, .28);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: top .65s cubic-bezier(.4, 0, .2, 1), left .65s cubic-bezier(.4, 0, .2, 1);
}
.arm-pin--1 { left: 41%; top: 34%; background: #D95B48; }
.arm-pin--2 { left: 25%; top: 62%; background: var(--accent-dk); }
.arm-pin--3 { left: 40%; top: 82%; background: #D95B48; }
.arm-pin--4 { left: 57%; top: 73%; background: var(--accent); }
.arm-pin--5 { left: 74%; top: 52%; background: var(--accent-dk); }
.arm-diagram.bent .arm-pin--5 { left: 72%; top: 26%; }

/* Mobile legend (hidden on desktop) */
.arm-mobile-legend {
  display: none;
  list-style: none;
  padding: 14px 16px 16px;
  border-top: 1px solid var(--surface-2);
  background: #FAFBF9;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.arm-mobile-legend li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: .78rem;
  color: var(--ink-soft);
  line-height: 1.35;
}
.arm-mobile-legend li strong {
  display: block;
  color: var(--ink);
  font-size: .8125rem;
}
.arm-mobile-legend__num {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--accent);
  color: #FFFFFF;
  font-size: .6875rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1px;
}
.arm-mobile-legend li:nth-child(1) .arm-mobile-legend__num,
.arm-mobile-legend li:nth-child(3) .arm-mobile-legend__num {
  background: #D95B48;
}
.arm-mobile-legend__status {
  display: inline-block;
  margin-top: 3px;
  padding: 2px 7px;
  border-radius: 100px;
  font-size: .64rem;
  font-weight: 700;
  white-space: nowrap;
}

/* Collab steps */
.collab-demo__steps {
  display: flex; gap: 14px;
}
.collab-step {
  flex: 1;
  display: flex; align-items: center; gap: 10px;
  padding: 14px 16px;
  background: var(--bg-white);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  transition: all var(--transition);
}
.collab-step--active {
  border-color: var(--accent);
  background: var(--bg-white);
  box-shadow: 0 3px 12px rgba(91,140,111,.12);
}
.collab-step__icon { font-size: 1.25rem; flex-shrink: 0; }
.collab-step__text {
  font-size: .8125rem; color: var(--ink-soft); line-height: 1.45;
}

/* ── Compare section ── */
.compare {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 24px;
  align-items: start;
  margin-bottom: 48px;
}
.compare__card {
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 32px 28px;
  transition: all var(--transition);
}
.compare__card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
.compare__card--sadar  { border-top: 4px solid var(--accent); }
.compare__card--refleks { border-top: 4px solid #C49B6F; }
.compare__badge {
  display: inline-block;
  padding: 4px 14px; border-radius: 100px;
  font-size: .75rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .06em;
  margin-bottom: 14px;
}
.compare__card--sadar .compare__badge {
  background: var(--surface); color: var(--accent-dk);
}
.compare__card--refleks .compare__badge {
  background: #F5EDE3; color: #8B6E47;
}
.compare__title {
  font-size: 1.125rem; font-weight: 700;
  margin-bottom: 10px; color: var(--ink);
}
.compare__desc {
  font-size: .9375rem; color: var(--ink-soft);
  line-height: 1.6; margin-bottom: 20px;
}
.compare__path {
  display: flex; align-items: center; gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.path-node {
  padding: 6px 12px;
  background: var(--surface-2);
  border-radius: var(--radius-sm);
  font-size: .75rem; font-weight: 600;
  color: var(--ink-soft);
  white-space: nowrap;
}
.path-node--highlight {
  background: var(--accent); color: #fff;
}
.compare__card--refleks .path-node--highlight {
  background: #C49B6F;
}
.path-arrow {
  font-size: .75rem; color: var(--ink-muted); font-weight: 700;
}
.compare__examples {
  list-style: none;
  display: flex; flex-direction: column; gap: 8px;
}
.compare__examples li {
  font-size: .875rem; color: var(--ink-soft);
  padding: 8px 14px;
  background: var(--surface-2);
  border-radius: var(--radius-sm);
  position: relative;
  padding-left: 30px;
}
.compare__examples li::before {
  content: '✓';
  position: absolute; left: 10px; top: 8px;
  color: var(--accent); font-weight: 700;
  font-size: .8125rem;
}
.compare__card--refleks .compare__examples li::before {
  color: #C49B6F;
}
.compare__vs {
  align-self: center;
  font-size: 1rem; font-weight: 800;
  color: var(--ink-muted);
  background: var(--surface);
  width: 48px; height: 48px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
}

/* ── Scenario picker ── */
.scenario-picker {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}
.scenario-btn {
  display: flex; align-items: center; gap: 12px;
  padding: 16px 20px;
  background: var(--bg-white);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  cursor: pointer;
  font-family: var(--font); font-size: .9375rem; font-weight: 500;
  color: var(--ink-soft);
  transition: all var(--transition);
  text-align: left;
}
.scenario-btn:hover {
  border-color: var(--accent-lt);
  background: var(--surface-2);
  transform: translateY(-2px);
}
.scenario-btn.active {
  border-color: var(--accent);
  background: var(--surface-2);
  color: var(--ink);
  box-shadow: 0 0 0 3px rgba(91,140,111,.1);
}
.scenario-btn__emoji { font-size: 1.5rem; }

.scenario-result {
  background: var(--bg-white);
  border-radius: var(--radius);
  padding: 24px;
  min-height: 100px;
  transition: all var(--transition);
}
.scenario-result__hint {
  text-align: center;
  color: var(--ink-muted);
  font-size: .9375rem;
}
.scenario-result__type {
  display: inline-block;
  padding: 4px 12px; border-radius: 100px;
  font-size: .75rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .06em;
  margin-bottom: 12px;
}
.scenario-result__type--sadar  { background: var(--surface); color: var(--accent-dk); }
.scenario-result__type--refleks { background: #F5EDE3; color: #8B6E47; }
.scenario-result__title {
  font-size: 1.0625rem; font-weight: 700;
  margin-bottom: 8px; color: var(--ink);
}
.scenario-result__text {
  font-size: .9375rem; color: var(--ink-soft); line-height: 1.65;
}

/* ── Flow Diagram ── */
.flow-diagram {
  max-width: 900px; margin: 0 auto;
}
.flow-diagram__track {
  display: flex; align-items: center;
  gap: 0;
  margin-bottom: 32px;
  overflow-x: auto;
  padding: 8px 0;
}
.flow-node {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 16px 14px;
  background: var(--bg-white);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  cursor: pointer;
  font-family: var(--font); font-size: .8125rem; font-weight: 600;
  color: var(--ink-soft);
  transition: all var(--transition);
  min-width: 100px;
  flex-shrink: 0;
}
.flow-node:hover {
  border-color: var(--accent-lt);
  transform: translateY(-2px);
}
.flow-node--active {
  border-color: var(--accent);
  background: var(--surface-2);
  color: var(--ink);
  box-shadow: 0 0 0 3px rgba(91,140,111,.1);
}
.flow-node__icon { font-size: 1.5rem; }
.flow-node__label { white-space: nowrap; text-align: center; }

.flow-line {
  flex: 1; min-width: 24px; height: 3px;
  background: var(--border);
  position: relative; border-radius: 2px;
  overflow: hidden;
}
.flow-line__pulse {
  position: absolute; top: 0; left: -30%; bottom: 0;
  width: 30%; background: var(--accent);
  border-radius: 2px;
  animation: flowPulse 2s ease-in-out infinite;
}
@keyframes flowPulse {
  0%   { left: -30%; }
  100% { left: 100%; }
}

.flow-detail {
  min-height: 120px;
}
.flow-detail__card {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
  padding: 24px;
  animation: fadeSlide .3s ease;
}
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.flow-detail__title {
  font-size: 1.0625rem; font-weight: 700;
  margin-bottom: 8px; color: var(--ink);
}
.flow-detail__text {
  font-size: .9375rem; color: var(--ink-soft);
  line-height: 1.7;
}

/* ── Quiz ── */
.quiz {
  max-width: 680px;
  margin: 0 auto;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
}
.quiz__progress {
  height: 6px; background: var(--surface);
  border-radius: 100px; overflow: hidden;
  margin-bottom: 14px;
}
.quiz__progress-bar {
  height: 100%;
  background: var(--accent);
  border-radius: 100px;
  width: 20%;
  transition: width .4s ease;
}
.quiz__counter {
  font-size: .8125rem; color: var(--ink-muted);
  font-weight: 600; margin-bottom: 24px;
  text-align: center;
}
.quiz__question {
  font-size: 1.125rem; font-weight: 700;
  color: var(--ink); line-height: 1.5;
  margin-bottom: 20px;
}
.quiz__options {
  display: flex; flex-direction: column; gap: 10px;
  margin-bottom: 20px;
}
.quiz__option {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 20px;
  background: var(--bg-white);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  cursor: pointer;
  font-family: var(--font); font-size: .9375rem;
  color: var(--ink-soft);
  transition: all var(--transition);
  text-align: left; width: 100%;
}
.quiz__option:hover:not(:disabled) {
  border-color: var(--accent-lt);
  background: var(--surface-2);
}
.quiz__option-letter {
  width: 32px; height: 32px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--surface);
  border-radius: 50%;
  font-size: .8125rem; font-weight: 700;
  color: var(--accent-dk);
  transition: all var(--transition);
}
.quiz__option.correct {
  border-color: #5B8C6F;
  background: rgba(91,140,111,.08);
  color: var(--ink);
}
.quiz__option.correct .quiz__option-letter {
  background: #5B8C6F; color: #fff;
}
.quiz__option.wrong {
  border-color: #C47070;
  background: rgba(196,112,112,.06);
  color: var(--ink);
}
.quiz__option.wrong .quiz__option-letter {
  background: #C47070; color: #fff;
}
.quiz__option:disabled { cursor: default; }

.quiz__feedback {
  padding: 14px 18px;
  border-radius: var(--radius-sm);
  font-size: .875rem;
  line-height: 1.6;
  margin-bottom: 16px;
  display: none;
}
.quiz__feedback--correct {
  display: block;
  background: rgba(91,140,111,.08);
  color: #3D6B4F;
  border-left: 3px solid #5B8C6F;
}
.quiz__feedback--wrong {
  display: block;
  background: rgba(196,112,112,.06);
  color: #8B4545;
  border-left: 3px solid #C47070;
}

.quiz__actions { text-align: center; }

/* Quiz Result */
.quiz__result {
  text-align: center;
  padding: 24px 0;
}
.quiz__result-icon {
  font-size: 4rem; margin-bottom: 16px;
}
.quiz__result-title {
  font-size: 1.5rem; font-weight: 800;
  color: var(--ink); margin-bottom: 8px;
}
.quiz__result-text {
  font-size: 1rem; color: var(--ink-soft);
  margin-bottom: 20px; line-height: 1.6;
}
.quiz__result-score {
  font-size: 1.25rem; color: var(--accent-dk);
  margin-bottom: 24px;
}

/* ── Footer ── */
.footer {
  background: var(--ink);
  color: rgba(255,255,255,.65);
  padding: 48px 0;
}
.footer__inner {
  display: flex; justify-content: space-between; align-items: start;
  gap: 32px;
}
.footer__brand {
  font-size: 1.0625rem; font-weight: 700;
  color: #fff;
  margin-bottom: 8px; display: block;
}
.footer__copy {
  font-size: .8125rem; line-height: 1.6;
}
.footer__credit {
  font-size: .8125rem; line-height: 1.6;
  text-align: right;
}

/* ── Lightbox Modal ── */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.lightbox[hidden] {
  display: none;
}
.lightbox__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(44, 62, 53, .62);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.lightbox__dialog {
  position: relative;
  z-index: 1;
  width: min(760px, 100%);
  max-height: calc(100vh - 48px);
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: fadeSlide .22s ease;
}
.lightbox__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}
.lightbox__title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--ink);
}
.lightbox__close {
  width: 34px; height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-white);
  color: var(--ink-soft);
  font-size: .9375rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition);
}
.lightbox__close:hover {
  background: var(--surface);
  color: var(--ink);
}
.lightbox__body {
  padding: 20px;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-white);
}
.lightbox__body img {
  max-width: 100%;
  max-height: calc(100vh - 150px);
  width: auto;
  height: auto;
  object-fit: contain;
}

/* ── Reveal animation ── */
[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .6s ease, transform .6s ease;
}
[data-reveal].revealed {
  opacity: 1;
  transform: translateY(0);
}

/* ═══════════════════════════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════════════════════════ */
@media (max-width: 1040px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 40px 0 32px;
  }
  .hero__content {
    text-align: center;
    max-width: 640px;
    margin-inline: auto;
  }
  .hero__desc {
    margin-inline: auto;
  }
  .hero__actions {
    justify-content: center;
  }
  .hero__showcase {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 820px;
    width: 100%;
    margin-inline: auto;
  }
  .hero__frame {
    height: 280px;
  }
}

@media (max-width: 900px) {
  .cards--three { grid-template-columns: 1fr; }
  .compare { grid-template-columns: 1fr; }
  .compare__vs {
    justify-self: center;
  }
  .function-flow { flex-direction: column; }
  .function-arrow { transform: rotate(90deg); align-self: center; }
  .collab-demo__steps { flex-direction: column; }
  .scenario-picker { grid-template-columns: 1fr; }
  .flow-diagram__track { gap: 0; }
  .flow-node { min-width: 80px; padding: 12px 10px; }
  .flow-node__label { font-size: .7rem; }
}

@media (max-width: 680px) {
  .arm-callout,
  .arm-leaders {
    display: none;
  }
  .arm-pin {
    display: inline-flex;
  }
  .arm-mobile-legend {
    display: grid;
  }
  .arm-stage__bar {
    padding: 10px 14px;
  }
  .arm-diagram {
    aspect-ratio: 820 / 460;
  }
}

@media (max-width: 640px) {
  .wrap { width: min(var(--wrap), 100% - 32px); }

  .nav__links {
    display: none;
    position: absolute; top: 64px; left: 0; right: 0;
    background: rgba(247,245,240,.98);
    backdrop-filter: blur(16px);
    flex-direction: column; padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-md);
  }
  .nav__links.open { display: flex; }
  .nav__toggle { display: flex; }
  .nav__toggle[aria-expanded="true"] span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  .nav__toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
  .nav__toggle[aria-expanded="true"] span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }

  .hero__grid { padding: 32px 0 40px; gap: 28px; }
  .hero__title { font-size: 2.125rem; }
  .hero__desc { font-size: 1rem; margin-bottom: 24px; }
  .hero__actions { flex-direction: column; }
  .hero__actions .btn { width: 100%; }
  .hero__showcase {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .hero__frame {
    height: auto;
    aspect-ratio: 4 / 3.3;
    max-height: 290px;
  }
  .hero__scroll { display: none; }

  .section { padding: 64px 0; }
  .section__header { margin-bottom: 36px; }

  .card { padding: 24px 20px; }

  .interactive-box { padding: 24px 20px; }

  .quiz { padding: 24px 20px; }
  .quiz__question { font-size: 1rem; }

  .footer__inner { flex-direction: column; }
  .footer__credit { text-align: left; }
}

@media (max-width: 380px) {
  .flow-diagram__track {
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
  }
  .flow-line { min-width: 16px; }
}

