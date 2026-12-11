/* Новогодняя гирлянда-лампочки вдоль верёвки на главной.
   Верёвка нарисована кривой Q(0,10)–(680,100)–(1360,10) в поле 1360×90,
   поэтому высоту каждой лампочки считаем по той же формуле. */

const COLORS = ['#F26F21', '#2F7FD0', '#FBD668', '#F73FA6', '#45C8C8'];
const TS = [0.06, 0.13, 0.27, 0.34, 0.43, 0.48, 0.6, 0.66, 0.76, 0.82, 0.9, 0.96];

export default function Lights() {
  return (
    <div className="xl-lights" aria-hidden="true">
      {TS.map((t, i) => {
        const y = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 100 + t * t * 10; // 0..90
        const tilt = (0.5 - t) * -40; // лампочки висят перпендикулярно провисанию
        return (
          <span
            key={t}
            className="xl-bulb"
            style={{
              left: `${t * 100}%`,
              top: `calc(var(--rope-top) + ${y}px)`,
              ['--c' as string]: COLORS[i % COLORS.length],
              ['--d' as string]: `${(i % 4) * 0.55}s`,
              transform: `translateX(-50%) rotate(${tilt}deg)`,
            }}
          >
            <i />
          </span>
        );
      })}
    </div>
  );
}
