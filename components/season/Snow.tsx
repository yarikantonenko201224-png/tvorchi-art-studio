/* Снегопад: лёгкие снежинки, только CSS. Позиции детерминированы,
   чтобы сервер и браузер рисовали одно и то же. */

const FLAKES = Array.from({ length: 34 }, (_, i) => {
  const r = (k: number) => ((i * 9301 + k * 49297) % 233280) / 233280;
  return {
    x: r(1) * 100,
    size: 8 + Math.round(r(2) * 18),
    dur: 9 + r(3) * 10,
    delay: -r(4) * 18,
    sway: 20 + r(5) * 50,
    star: i % 3 === 0,
    o: 0.45 + r(6) * 0.5,
  };
});

export function Flake({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a} 20 20)`}>
            <path d="M20 3v34" />
            <path d="M14 8l6 5 6-5M14 32l6-5 6 5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Snow({ count = 34, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`snow ${className}`} aria-hidden="true">
      {FLAKES.slice(0, count).map((f, i) => (
        <span
          key={i}
          className={f.star ? 'snow-f snow-f--star' : 'snow-f'}
          style={{
            left: `${f.x}%`,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            opacity: f.o,
            ['--sway' as string]: `${f.sway}px`,
            ['--s' as string]: `${f.size}px`,
          }}
        >
          {f.star ? <Flake size={f.size + 6} /> : <i />}
        </span>
      ))}
    </div>
  );
}
