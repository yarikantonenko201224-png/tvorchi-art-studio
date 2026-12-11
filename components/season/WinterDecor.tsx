import Link from 'next/link';

/* Новогодние декорации главного экрана (только зимой).
   Всё — собственные SVG-рисунки в цветах бренда, анимации на CSS. */

const BULB = ['#F26F21', '#2F7FD0', '#FBD668', '#F73FA6', '#45C8C8', '#7BC74D'];

/* Гирлянда-«фестоны» по верху первого экрана */
export function TopGarland() {
  const N = 9; // фестонов
  const W = 1440;
  const step = W / N;
  let d = 'M0 0';
  const bulbs: { x: number; y: number }[] = [];
  for (let k = 0; k < N; k++) {
    const x0 = k * step, x1 = (k + 1) * step;
    d += ` Q ${x0 + step / 2} 74 ${x1} 0`;
    [0.2, 0.4, 0.6, 0.8].forEach((t) => {
      const x = x0 + t * step;
      const y = 2 * (1 - t) * t * 74; // кривая Q с вершиной 74
      bulbs.push({ x, y });
    });
  }
  return (
    <div className="wd-top" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 80`} preserveAspectRatio="none">
        <path d={d} />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="wd-tb"
          style={{ left: `${(b.x / W) * 100}%`, top: `${(b.y / 80) * 100}%`, ['--c' as string]: BULB[i % BULB.length], ['--d' as string]: `${(i % 5) * 0.38}s` }}
        />
      ))}
    </div>
  );
}

/* Ёлочные шары на ниточках по краям */
const BAUBLES = [
  { x: '2.5%', len: 70, r: 26, c: '#C8102E', d: 0 },
  { x: '7%', len: 130, r: 20, c: '#2F7FD0', d: -1.2 },
  { x: '11.5%', len: 40, r: 16, c: '#FBD668', d: -2.1 },
  { x: '88%', len: 56, r: 18, c: '#7BC74D', d: -0.6 },
  { x: '92.5%', len: 120, r: 26, c: '#F26F21', d: -1.7 },
  { x: '97%', len: 74, r: 18, c: '#F73FA6', d: -2.6 },
];
export function Baubles() {
  return (
    <div className="wd-baubles" aria-hidden="true">
      {BAUBLES.map((b, i) => (
        <span key={i} className="wd-bauble" style={{ left: b.x, ['--len' as string]: `${b.len}px`, animationDelay: `${b.d}s` }}>
          <i className="wd-string" />
          <svg viewBox="0 0 60 70" width={b.r * 2} height={b.r * 2.33}>
            <rect x="23" y="0" width="14" height="10" rx="2" fill="#C9A34A" />
            <circle cx="30" cy="38" r="28" fill={b.c} />
            <path d="M4 32 Q 30 44 56 32" stroke="#fff" strokeOpacity=".55" strokeWidth="4" fill="none" />
            <path d="M6 46 Q 30 58 54 46" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" fill="none" />
            <ellipse cx="20" cy="26" rx="6" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 20 26)" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/* Сани с оленями пролетают по небу */
export function Sleigh() {
  return (
    <div className="wd-sleigh" aria-hidden="true">
      <svg viewBox="0 0 260 70" width="260" height="70">
        <g fill="#1E3A5F">
          {[0, 52].map((x) => (
            <g key={x} transform={`translate(${x} 0)`} className="wd-deer">
              <path d="M18 38 C 18 30, 26 26, 36 27 L 44 22 L 48 26 L 42 32 C 44 38, 40 44, 32 44 L 28 56 L 24 56 L 25 44 L 20 44 L 16 56 L 12 56 L 15 42 C 12 42, 10 40, 10 38 Z" />
              <path d="M44 22 L 42 12 M44 18 L 50 14 M42 14 L 38 8 M46 20 L 52 20" stroke="#1E3A5F" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
          <path d="M100 40 L 120 40 M60 34 L 120 40" stroke="#1E3A5F" strokeWidth="1.6" />
          <path d="M118 30 C 118 22, 130 20, 142 22 L 196 22 C 204 22, 208 30, 204 38 L 200 46 L 128 46 C 120 46, 118 40, 118 30 Z" />
          <path d="M120 52 L 210 52 C 220 52, 224 44, 220 40" stroke="#1E3A5F" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <path d="M140 48 v4 M190 48 v4" stroke="#1E3A5F" strokeWidth="3" />
          <circle cx="166" cy="12" r="9" />
          <path d="M150 22 C 152 14, 160 10, 168 10 C 178 10, 182 16, 182 22 Z" />
          <path d="M158 6 L 176 2 L 172 10 Z" fill="#C8102E" />
          <rect x="178" y="10" width="20" height="14" rx="3" fill="#F26F21" />
          <path d="M188 10 v14 M178 17 h20" stroke="#FBD668" strokeWidth="2" />
        </g>
        <g className="wd-trail" fill="#FBD668">
          <circle cx="226" cy="44" r="2.4" /><circle cx="238" cy="40" r="1.8" /><circle cx="248" cy="46" r="1.4" /><circle cx="256" cy="42" r="1" />
        </g>
      </svg>
    </div>
  );
}

/* Мерцающие звёздочки на фоне */
const STARS = [
  { x: '6%', y: '34%', s: 14 }, { x: '16%', y: '8%', s: 10 }, { x: '30%', y: '40%', s: 9 },
  { x: '52%', y: '6%', s: 12 }, { x: '71%', y: '38%', s: 10 }, { x: '84%', y: '12%', s: 14 },
  { x: '95%', y: '30%', s: 9 }, { x: '42%', y: '30%', s: 8 },
];
export function Twinkles() {
  return (
    <div className="wd-twinkles" aria-hidden="true">
      {STARS.map((s, i) => (
        <svg key={i} viewBox="0 0 20 20" width={s.s} height={s.s} style={{ left: s.x, top: s.y, animationDelay: `${-i * 0.7}s` }}>
          <path d="M10 0 C 11 7, 13 9, 20 10 C 13 11, 11 13, 10 20 C 9 13, 7 11, 0 10 C 7 9, 9 7, 10 0 Z" fill="#F7B733" />
        </svg>
      ))}
    </div>
  );
}

function Tree() {
  const lights = [
    [96, 78], [118, 92], [140, 104], [76, 126], [104, 138], [134, 148], [162, 156],
    [60, 182], [92, 194], [124, 202], [158, 206], [188, 206],
  ];
  return (
    <svg className="wd-tree" viewBox="0 0 240 300" aria-hidden="true">
      <defs>
        <linearGradient id="wdTree" x1="0" x2="1">
          <stop offset="0" stopColor="#1F7A45" /><stop offset=".55" stopColor="#2E9E5B" /><stop offset="1" stopColor="#1B6B3D" />
        </linearGradient>
      </defs>
      <rect x="108" y="236" width="24" height="34" rx="4" fill="#7A4A2A" />
      <path d="M120 34 L 52 120 Q 70 116 80 122 L 36 186 Q 58 180 72 188 L 18 250 Q 120 236 222 250 L 168 188 Q 182 180 204 186 L 160 122 Q 170 116 188 120 Z" fill="url(#wdTree)" />
      {/* снег на ветках */}
      <path d="M60 116 Q 80 112 92 120 Q 106 112 120 118 Q 136 110 150 120 Q 164 112 180 116 Q 168 124 152 124 Q 136 128 120 124 Q 102 128 88 124 Q 72 126 60 116 Z" fill="#fff" opacity=".95" />
      <path d="M42 182 Q 66 176 82 186 Q 100 176 120 184 Q 140 176 158 186 Q 176 176 198 182 Q 182 192 160 192 Q 140 196 120 192 Q 96 196 78 192 Q 58 192 42 182 Z" fill="#fff" opacity=".95" />
      <path d="M22 248 Q 60 236 120 240 Q 180 236 218 248 Q 190 258 120 256 Q 50 258 22 248 Z" fill="#fff" />
      {/* гирлянда-нитка */}
      <path d="M86 84 Q 120 106 152 98 M64 134 Q 112 160 178 150 M44 196 Q 120 220 200 200" stroke="#FBD668" strokeWidth="2.2" fill="none" strokeDasharray="1 5" strokeLinecap="round" />
      <g className="wd-tree-lights">
        {lights.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={BULB[i % BULB.length]} style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
        ))}
      </g>
      {/* шары */}
      <g className="wd-tree-balls">
        <circle cx="108" cy="100" r="7" fill="#C8102E" /><circle cx="148" cy="134" r="8" fill="#2F7FD0" />
        <circle cx="84" cy="160" r="8" fill="#F26F21" /><circle cx="140" cy="176" r="7" fill="#FBD668" />
        <circle cx="70" cy="222" r="9" fill="#2F7FD0" /><circle cx="112" cy="226" r="8" fill="#F73FA6" /><circle cx="176" cy="226" r="9" fill="#C8102E" />
      </g>
      {/* звезда */}
      <g className="wd-star">
        <circle cx="120" cy="30" r="22" fill="#FFE08A" opacity=".45" />
        <path d="M120 8 L 126 24 L 143 24 L 129 34 L 134 50 L 120 40 L 106 50 L 111 34 L 97 24 L 114 24 Z" fill="#FBD668" stroke="#E0A400" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Gifts() {
  return (
    <svg className="wd-gifts" viewBox="0 0 170 90" aria-hidden="true">
      <g className="wd-gift wd-gift--1">
        <rect x="4" y="34" width="62" height="52" rx="6" fill="#C8102E" />
        <rect x="0" y="26" width="70" height="14" rx="4" fill="#E2443A" />
        <rect x="30" y="26" width="10" height="60" fill="#FBD668" />
        <path d="M35 26 C 22 8, 10 18, 22 26 Z M35 26 C 48 8, 60 18, 48 26 Z" fill="#FBD668" />
      </g>
      <g className="wd-gift wd-gift--2">
        <rect x="74" y="50" width="48" height="36" rx="5" fill="#2F7FD0" />
        <rect x="70" y="44" width="56" height="11" rx="4" fill="#4C96E0" />
        <rect x="93" y="44" width="10" height="42" fill="#fff" />
        <path d="M98 44 C 88 30, 80 38, 88 44 Z M98 44 C 108 30, 116 38, 108 44 Z" fill="#fff" />
      </g>
      <g className="wd-gift wd-gift--3">
        <rect x="128" y="62" width="38" height="24" rx="4" fill="#F26F21" />
        <rect x="125" y="56" width="44" height="9" rx="3" fill="#FF8A3D" />
        <rect x="143" y="56" width="8" height="30" fill="#2F7FD0" />
      </g>
    </svg>
  );
}

function Snowman() {
  return (
    <svg className="wd-snowman" viewBox="0 0 160 220" aria-hidden="true">
      <ellipse cx="80" cy="208" rx="58" ry="10" fill="#C9E2F7" />
      <circle cx="80" cy="160" r="50" fill="#FFFFFF" stroke="#CFE3F5" strokeWidth="3" />
      <circle cx="80" cy="96" r="36" fill="#FFFFFF" stroke="#CFE3F5" strokeWidth="3" />
      <circle cx="80" cy="46" r="27" fill="#FFFFFF" stroke="#CFE3F5" strokeWidth="3" />
      <path d="M58 150 a40 40 0 0 0 30 52" stroke="#E4F0FB" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* руки-веточки: одна машет */}
      <path d="M48 92 L 14 74 M26 80 L 18 66 M26 80 L 12 84" stroke="#7A4A2A" strokeWidth="4" strokeLinecap="round" fill="none" />
      <g className="wd-snowman-wave">
        <path d="M112 92 L 146 66 M136 74 L 138 58 M136 74 L 152 76" stroke="#7A4A2A" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* пуговицы */}
      <circle cx="80" cy="88" r="4" fill="#1B1230" /><circle cx="80" cy="104" r="4" fill="#1B1230" />
      <circle cx="80" cy="146" r="5" fill="#1B1230" /><circle cx="80" cy="166" r="5" fill="#1B1230" />
      {/* лицо */}
      <circle cx="70" cy="42" r="3.6" fill="#1B1230" /><circle cx="90" cy="42" r="3.6" fill="#1B1230" />
      <path d="M80 48 L 104 54 L 80 55 Z" fill="#F26F21" />
      <path d="M68 58 Q 80 66 92 58" stroke="#1B1230" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="0.5 5" />
      <circle cx="64" cy="52" r="5" fill="#F7A6B8" opacity=".7" /><circle cx="96" cy="52" r="5" fill="#F7A6B8" opacity=".7" />
      {/* шарф */}
      <path d="M52 66 C 66 76, 94 76, 108 66 L 110 76 C 94 86, 66 86, 50 76 Z" fill="#C8102E" />
      <path d="M92 78 L 104 80 L 100 112 L 88 110 Z" fill="#C8102E" className="wd-snowman-scarf" />
      <path d="M90 102 h12 M90 107 h11" stroke="#FBD668" strokeWidth="3" />
      {/* шапка */}
      <path d="M54 30 C 54 4, 106 4, 106 30 Z" fill="#2F7FD0" />
      <rect x="50" y="24" width="60" height="11" rx="5.5" fill="#FFFFFF" />
      <circle cx="80" cy="4" r="9" fill="#FFFFFF" stroke="#CFE3F5" strokeWidth="2" />
    </svg>
  );
}

/* Заснеженная полянка внизу первого экрана: ёлка с подарками, снеговик, указатель на Winter Camp */
export function WinterGround({ campHref, campOn }: { campHref: string; campOn: boolean }) {
  return (
    <div className="wd-ground">
      <svg className="wd-pines-svg" viewBox="0 0 1440 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g className="wd-pines" transform="translate(0 0)"><g transform="translate(120 6) scale(0.7)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(260 0) scale(0.9)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(980 -4) scale(0.8)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(1130 10) scale(0.6)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(1330 4) scale(0.85)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(560 8) scale(0.55)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g><g transform="translate(760 -6) scale(0.65)"><path d="M0 0 L -18 30 L -10 30 L -24 54 L -12 54 L -28 80 L 28 80 L 12 54 L 24 54 L 10 30 L 18 30 Z" /><path className="wd-pine-snow" d="M0 0 L -9 15 Q 0 12 9 15 Z" /></g></g>
      </svg>
      <svg className="wd-hills" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path className="wd-hill-back" d="M0 70 C 180 20, 380 60, 560 44 S 900 10, 1100 40 S 1360 70, 1440 50 V140 H0Z" />
        <path className="wd-hill-front" d="M0 96 C 220 64, 420 108, 640 88 S 1040 60, 1240 90 S 1400 100, 1440 92 V140 H0Z" />
      </svg>
      <div className="wrap wd-ground-row">
        <div className="wd-left">
          <Snowman />
          <span className="wd-say t-hand" aria-hidden="true">з Новим роком!</span>
          <span className="wd-canes" aria-hidden="true"><svg viewBox="0 0 30 90" aria-hidden="true"><path d="M8 88 V 24 A 11 11 0 0 1 30 24" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d="M8 88 V 24 A 11 11 0 0 1 30 24" fill="none" stroke="#C8102E" strokeWidth="8" strokeLinecap="round" strokeDasharray="7 7" /></svg><svg viewBox="0 0 30 90" style={{ height: 60 }} aria-hidden="true"><path d="M8 88 V 24 A 11 11 0 0 1 30 24" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d="M8 88 V 24 A 11 11 0 0 1 30 24" fill="none" stroke="#C8102E" strokeWidth="8" strokeLinecap="round" strokeDasharray="7 7" /></svg></span>
        </div>
        {campOn && (
          <Link href={campHref} className="wd-sign" aria-label="Winter Camp, 24 грудня – 8 січня">
            <span className="wd-sign-board"><b>Winter Camp</b><small>24.12 – 08.01 →</small></span>
            <span className="wd-sign-post" aria-hidden="true" />
          </Link>
        )}
        <div className="wd-right">
          <Tree />
          <Gifts />
        </div>
      </div>
    </div>
  );
}
