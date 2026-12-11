'use client';

import { useEffect, useRef } from 'react';

/* «Плюшевое» TVORCHI — как пушистые синие буквы на стене студии,
   на фоне трёх пастельных волн оттуда же.

   Каждая буква — отдельный маленький SVG с «меховым» фильтром.
   Двигаем не сам SVG, а обёртки-спаны CSS-трансформациями: браузер
   один раз рисует мех и дальше просто двигает готовую картинку на GPU.
   Иначе фильтр пересчитывался бы каждый кадр и телефон бы грелся.

   Слои движения (каждый на своей обёртке, чтобы трансформации не спорили):
   .pl-l     — появление: буква «плюхается» на стену (один раз)
   .pl-lean  — наклон к курсору
   .pl-wob   — постоянное покачивание, у каждой буквы свой ритм
   .pl-boing — «желе» при наведении, тапе и время от времени само по себе */

const PAD = 16; // запас по бокам под ворс
const LETTERS = [
  { ch: 'T', w: 182, dx: -4 },
  { ch: 'V', w: 200, dx: 0 },
  { ch: 'O', w: 218, dx: 0 },
  { ch: 'R', w: 191, dx: 0 },
  { ch: 'C', w: 186, dx: 0 },
  { ch: 'H', w: 212, dx: 0 },
  { ch: 'I', w: 84, dx: 0 },
];
const TOTAL = LETTERS.reduce((s, l) => s + l.w, 0) + PAD * 2;

/* В сезон Halloween буква «O» становится тыквой-фонарём:
   дырку буквы заливаем, сверху хвостик, на «лице» вырезанные глаза и улыбка. */
function Pumpkin({ cx }: { cx: number }) {
  return (
    <g className="pl-pumpkin">
      <ellipse cx={cx} cy={146} rx={72} ry={74} fill="#F26F21" filter="url(#plushFur)" />
      <path d={`M${cx - 4} 58 C ${cx - 6} 40, ${cx + 2} 26, ${cx + 16} 20 L ${cx + 20} 30 C ${cx + 10} 36, ${cx + 8} 46, ${cx + 10} 60 Z`} fill="#3DAA5C" />
      <g className="pl-face" fill="#2B1A4F">
        <path d={`M${cx - 52} 128 L ${cx - 22} 104 L ${cx - 14} 140 Z`} />
        <path d={`M${cx + 52} 128 L ${cx + 22} 104 L ${cx + 14} 140 Z`} />
        <path d={`M${cx - 6} 152 L ${cx} 140 L ${cx + 6} 152 Z`} />
        <path d={`M${cx - 62} 168 Q ${cx} 222 ${cx + 62} 168 L ${cx + 44} 178 L ${cx + 30} 166 L ${cx + 14} 182 L ${cx} 168 L ${cx - 14} 182 L ${cx - 30} 166 L ${cx - 44} 178 Z`} />
      </g>
    </g>
  );
}

/* Зимой на буквах лежит пушистый снег. Для каждой буквы — свои «шапки»:
   у V и H их две (на кончиках), у остальных одна. x — смещение от центра, w — ширина. */
const SNOW_CAPS: Record<string, { x: number; w: number; y: number }[]> = {
  T: [{ x: -2, w: 176, y: 52 }],
  V: [{ x: -62, w: 70, y: 52 }, { x: 62, w: 70, y: 52 }],
  O: [{ x: 0, w: 122, y: 50 }],
  R: [{ x: -8, w: 140, y: 52 }],
  C: [{ x: -8, w: 116, y: 50 }],
  H: [{ x: -64, w: 66, y: 52 }, { x: 64, w: 66, y: 52 }],
  I: [{ x: 0, w: 68, y: 52 }],
};
function capPath(cx: number, w: number, y: number): string {
  const l = cx - w / 2, r = cx + w / 2, b = w / 8;
  // пухлый верх из «комочков» и неровный низ с двумя каплями
  return `M${l} ${y + 6}
    C ${l - 4} ${y - 8}, ${l + b} ${y - 16}, ${l + 2 * b} ${y - 12}
    C ${l + 3 * b} ${y - 22}, ${cx - b} ${y - 22}, ${cx} ${y - 16}
    C ${cx + b} ${y - 24}, ${r - 2 * b} ${y - 20}, ${r - b} ${y - 12}
    C ${r} ${y - 14}, ${r + 6} ${y - 4}, ${r} ${y + 6}
    C ${r - b} ${y + 12}, ${r - 2 * b} ${y + 8}, ${r - 2.6 * b} ${y + 10}
    C ${r - 3 * b} ${y + 24}, ${r - 3.8 * b} ${y + 24}, ${r - 4 * b} ${y + 10}
    C ${cx - b} ${y + 12}, ${l + 3 * b} ${y + 8}, ${l + 2.4 * b} ${y + 10}
    C ${l + 2 * b} ${y + 20}, ${l + 1.2 * b} ${y + 20}, ${l + b} ${y + 9}
    C ${l + b / 2} ${y + 10}, ${l} ${y + 9}, ${l} ${y + 6} Z`;
}
function SnowCaps({ ch, cx }: { ch: string; cx: number }) {
  const caps = SNOW_CAPS[ch] ?? [];
  return (
    <g className="pl-snow">
      {caps.map((c, i) => (
        <g key={i}>
          <path d={capPath(cx + c.x, c.w, c.y + 5)} fill="#B9D8F2" />
          <path d={capPath(cx + c.x, c.w, c.y)} fill="#FFFFFF" filter="url(#plushFur)" />
        </g>
      ))}
    </g>
  );
}

export default function Plush({ halloween = false, winter = false }: { halloween?: boolean; winter?: boolean }) {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const word = wordRef.current;
    if (!word) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letters = Array.from(word.querySelectorAll<HTMLElement>('.pl-l'));
    const boings = letters.map((l) => l.querySelector<HTMLElement>('.pl-boing')!);
    const leans = letters.map((l) => l.querySelector<HTMLElement>('.pl-lean')!);

    const boing = (i: number) => {
      const el = boings[i];
      if (!el || el.classList.contains('is-boing')) return;
      el.classList.add('is-boing');
      el.addEventListener('animationend', () => el.classList.remove('is-boing'), { once: true });
    };

    // наведение и тап — буква пружинит
    const handlers = letters.map((l, i) => {
      const h = () => boing(i);
      l.addEventListener('pointerenter', h);
      l.addEventListener('click', h);
      return h;
    });
    const unbind = () =>
      letters.forEach((l, i) => {
        l.removeEventListener('pointerenter', handlers[i]);
        l.removeEventListener('click', handlers[i]);
      });

    if (reduce) return unbind;

    // сами по себе: каждые пару секунд «оживает» случайная буква
    const timer = window.setInterval(() => boing(Math.floor(Math.random() * letters.length)), 2200);

    // наклон к курсору: буквы тянутся в сторону указателя
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        letters.forEach((l, i) => {
          const r = l.getBoundingClientRect();
          const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 500));
          const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400));
          leans[i].style.transform = `translate(${dx * 10}px, ${dy * 8}px) rotate(${dx * 7}deg)`;
        });
      });
    };
    const onLeave = () => leans.forEach((el) => (el.style.transform = ''));
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      unbind();
    };
  }, []);

  return (
    <div className={`plush${halloween ? ' plush--halloween' : ''}${winter ? ' plush--winter' : ''}`}>
      <svg className="plush-waves" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80 C 180 20, 360 140, 540 80 S 900 20, 1080 80 S 1360 140, 1440 70" />
        <path d="M0 140 C 200 80, 380 200, 560 140 S 920 80, 1100 140 S 1380 200, 1440 130" />
        <path d="M0 200 C 220 150, 400 250, 600 200 S 940 150, 1120 200 S 1380 250, 1440 190" />
      </svg>

      {/* общий «мех» для всех букв */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="plushFur" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="9" result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2 1" result="spots" />
            <feComposite in="spots" in2="d" operator="in" result="sp" />
            <feMerge>
              <feMergeNode in="d" />
              <feMergeNode in="sp" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="plush-word" ref={wordRef} role="img" aria-label="TVORCHI">
        {LETTERS.map((l, i) => {
          const box = l.w + PAD * 2;
          return (
            <span
              key={l.ch}
              className="pl-l"
              aria-hidden="true"
              style={{
                width: `${(box / TOTAL) * 100}%`,
                marginLeft: i === 0 ? 0 : `${((-PAD * 2) / TOTAL) * 100}%`,
                animationDelay: `${120 + i * 90}ms`,
                ['--wob' as string]: `${2.4 + (i % 3) * 0.45}s`,
                ['--wob-delay' as string]: `${-i * 0.37}s`,
              }}
            >
              <span className="pl-lean">
                <span className="pl-wob">
                  <span className="pl-boing">
                    <svg viewBox={`0 0 ${box} 300`} aria-hidden="true" overflow="visible">
                      <text
                        className={`plush-glyph${halloween && l.ch === 'O' ? ' plush-glyph--pumpkin' : ''}`}
                        x={box / 2 + l.dx}
                        y="240"
                        textAnchor="middle"
                        filter="url(#plushFur)"
                      >
                        {l.ch}
                      </text>
                      {halloween && l.ch === 'O' && <Pumpkin cx={box / 2} />}
                      {winter && <SnowCaps ch={l.ch} cx={box / 2 + l.dx} />}
                    </svg>
                  </span>
                </span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
