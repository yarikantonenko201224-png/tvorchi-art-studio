import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/home/Reveal';
import Capy from '@/components/Capy';
import Snow, { Flake } from '@/components/season/Snow';
import Countdown from '@/components/events/Countdown';
import WinterPicker from '@/components/events/WinterPicker';
import WinterShiftButton from '@/components/events/WinterShiftButton';
import { WINTER_CAMP as W, winterDaysFor } from '@/lib/events';
import { nowKyivLocal } from '@/lib/content';
import { STUDIO } from '@/lib/data';
import '@/components/events/events.css';
import '@/components/events/winter.css';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'TVORCHI Winter Camp 24.12–08.01 · зимовий табір у Кременчуці',
  description:
    'Зимовий табір для дітей 5–10 років у Кременчуці: три тематичні зміни Christmas Magic, New Year Factory і Winter Wonderland. 09:00–13:00, Раківка та Молодіжний, від 350 ₴/день за абонементом.',
  openGraph: { title: 'TVORCHI Winter Camp', description: W.subtitle, images: [W.poster] },
};

const DIRECT = 'https://ig.me/m/tvorchi_artstudio_';
const WD = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

export default function WinterCampPage() {
  const now = nowKyivLocal();
  const today = now.slice(0, 10);
  const over = now > W.endsAt;
  const started = now >= W.startsAt;

  return (
    <div className="wc">
      <Reveal />

      {/* ---------- первый экран ---------- */}
      <section className="wc-hero">
        <Snow />
        <div className="wc-lights" aria-hidden="true">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0 6 Q 600 66 1200 6" /></svg>
          {Array.from({ length: 14 }, (_, i) => { const t = 0.04 + i * 0.0708; const y = (1 - t) * (1 - t) * 6 + 2 * t * (1 - t) * 66 + t * t * 6; return <i key={i} style={{ left: `${t * 100}%`, top: `${y + 2}px`, ['--d' as string]: `${(i % 4) * 0.5}s` }} />; })}
        </div>
        <div className="wrap wc-hero-grid">
          <div className="wc-hero-text">
            <Link href="/anonsy" className="ev-back ev-back--ink">← Усі події</Link>
            <div className="wc-cloud">
              <span className="wc-brand">TVORCHI</span>
              <h1 className="wc-logo" aria-label="TVORCHI Winter Camp">
                <span className="wc-logo-w">{'WINTER'.split('').map((c, i) => <i key={i} style={{ ['--i' as string]: i }}>{c}</i>)}</span>
                <span className="wc-logo-c">{'CAMP'.split('').map((c, i) => <i key={i} style={{ ['--i' as string]: i + 6 }}>{c}</i>)}</span>
              </h1>
              <p className="wc-sub">{W.subtitle}</p>
              <span className="wc-date"><span aria-hidden="true">📅</span>{W.dates.replace('–', '—')}</span>
              <p className="wc-where">Раківка / Молодіжний</p>
            </div>
            {!over && !started && <Countdown to="2026-12-24T09:00:00+02:00" doneText="Табір уже стартував!" />}
            <div className="ev-cta">
              <a className="btn" href="#zapys">{over ? 'Табір завершився' : 'Обрати дні'}</a>
              <a className="btn btn--ghost" href={DIRECT} target="_blank" rel="noopener">Написати в Direct</a>
            </div>
          </div>
          <a className="wc-poster" href={W.poster} target="_blank" rel="noopener" aria-label="Відкрити афішу">
            <span className="wc-poster-snow" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={W.poster} alt={W.posters[0].alt} width={1023} height={1280} />
            <span className="wc-poster-capy" aria-hidden="true"><Capy size={130} winter mood="wink" /></span>
          </a>
        </div>
        <svg className="wc-drift" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C 140 18, 260 70, 420 44 S 700 8, 880 40 S 1160 80, 1300 38 S 1420 34, 1440 40 V90 H0Z" />
        </svg>
      </section>

      {/* ---------- формат ---------- */}
      <section className="wrap wc-sec wc-facts-sec">
        <ul className="wc-facts">
          <li data-reveal><span aria-hidden="true">⏰</span><b>{W.time}</b><small>у дні табору</small></li>
          <li data-reveal style={{ ['--rv-delay' as string]: '.06s' }}><span aria-hidden="true">🧒</span><b>{W.age}</b><small>для дітей</small></li>
          <li data-reveal style={{ ['--rv-delay' as string]: '.12s' }}><span aria-hidden="true">🎟️</span><b>від {W.priceFrom} ₴/день</b><small>за абонементом</small></li>
          <li data-reveal style={{ ['--rv-delay' as string]: '.18s' }}><span aria-hidden="true">🗓️</span><b>Уся зміна</b><small>або окремі дні на вибір</small></li>
        </ul>
      </section>

      {/* ---------- що чекає ---------- */}
      <section className="wrap wc-sec">
        <div className="wc-head" data-reveal>
          <h2 className="t-h2">Цієї зими ми підготували <em>особливі канікули</em></h2>
          <span className="t-hand">творчість, квести й нові друзі ↓</span>
        </div>
        <ul className="wc-acts">
          {W.activities.map((a, i) => (
            <li key={a.title} data-reveal style={{ ['--rv-delay' as string]: `${i * 0.07}s`, ['--tilt' as string]: `${[-1.5, 1, -0.5, 1.5, -1][i]}deg` }}>
              <span className="wc-act-ico" aria-hidden="true">{a.icon}</span>
              <b>{a.title}</b>
              <small>{a.text}</small>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- зміни ---------- */}
      <section className="wc-sec wc-shifts-sec">
        <Snow count={16} className="wc-snow-soft" />
        <div className="wrap">
          <div className="wc-head" data-reveal>
            <h2 className="t-h2">Три тематичні зміни</h2>
            <span className="t-hand">кожна зі своєю атмосферою</span>
          </div>
          <div className="wc-tickets">
            {W.shifts.map((s, i) => {
              const mol = s.days.filter((d) => winterDaysFor('molodizhny').includes(d));
              return (
                <article key={s.id} className="wc-ticket" data-reveal style={{ ['--tone' as string]: s.tone, ['--soft' as string]: s.soft, ['--rv-delay' as string]: `${i * 0.1}s` }}>
                  <div className="wc-ticket-top">
                    <span className="wc-ticket-ico" aria-hidden="true">{s.icon}</span>
                    <span className="wc-ticket-n">Зміна {i + 1}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="wc-ticket-dates">{s.dates}</p>
                  <ul className="wc-ticket-days">
                    {s.days.map((d) => {
                      const dt = new Date(`${d}T12:00:00`);
                      return (
                        <li key={d} className={d < today ? 'is-past' : ''}>
                          <small>{WD[dt.getDay()]}</small><b>{dt.getDate()}</b>
                          {mol.includes(d) && <i title="є і на Молодіжному" />}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="wc-ticket-note"><i /> також на Молодіжному</p>
                  {!over && <WinterShiftButton id={s.id}>Записатися на зміну →</WinterShiftButton>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- запис ---------- */}
      <section className="wc-sec wc-book" id="zapys">
        <div className="wrap wc-book-grid">
          <div className="wc-book-side" data-reveal>
            <h2 className="t-h2">Забронювати місце</h2>
            <p className="wc-book-hot"><span aria-hidden="true">❄</span> Кількість місць обмежена!</p>
            <p className="wc-book-lead">
              Оберіть локацію й дні, а ми зателефонуємо, підтвердимо місце та розповімо про абонемент.
            </p>
            <div className="wc-places-info">
              <div><b>📍 Раківка</b><span>усі дні табору: 24.12–08.01</span><small>вул. Білаша, 2Г</small></div>
              <div><b>📍 Молодіжний</b><span>пн, ср, пт: 25.12 · 28.12 · 30.12 · 04.01 · 06.01 · 08.01</span><small>вул. Лесі Українки, 37А</small></div>
            </div>
            <p className="ev-or">
              Або напишіть у <a href={DIRECT} target="_blank" rel="noopener">Direct</a>: допоможемо обрати зручні дати.
              Телефон <a href={STUDIO.phoneHref}>{STUDIO.phone}</a>.
            </p>
            <span className="wc-book-capy" aria-hidden="true"><Capy size={170} winter /></span>
          </div>
          {over ? (
            <div className="wc-done"><h3>Цьогорічний Winter Camp завершився</h3><p>Дякуємо всім, хто був з нами! Наступні пригоди шукайте в <Link href="/anonsy">анонсах</Link>.</p></div>
          ) : (
            <WinterPicker today={today} />
          )}
        </div>
      </section>

      {/* ---------- афіші ---------- */}
      <section className="wrap wc-sec">
        <div className="wc-head" data-reveal>
          <h2 className="t-h2">Афіші табору</h2>
          <span className="t-hand">натисніть, щоб відкрити</span>
        </div>
        <div className="wc-posters">
          {W.posters.map((p, i) => (
            <a key={p.src} href={p.src} target="_blank" rel="noopener" className="wc-pst" data-reveal style={{ ['--tilt' as string]: `${[-2, 1.5, -1, 2, -1.5][i]}deg`, ['--rv-delay' as string]: `${i * 0.06}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" />
            </a>
          ))}
        </div>
        <p className="wc-flakes" aria-hidden="true"><Flake size={22} /><Flake size={16} /><Flake size={26} /></p>
      </section>
    </div>
  );
}
