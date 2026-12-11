'use client';

import { useEffect, useMemo, useState } from 'react';
import Capy from '@/components/Capy';
import { WINTER_CAMP as W, winterDaysFor, type WinterPlace } from '@/lib/events';
import { formatPhone } from '@/lib/format';
import { sendLead } from '@/lib/send-lead';

/* Запис у Winter Camp: локація → дні (вся зміна або окремі) → контакти.
   Картки змін вище на сторінці кидають подію wc-pick, щоб одразу обрати зміну. */

const WD = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const label = (d: string) => {
  const [, m, day] = d.split('-');
  return { wd: WD[new Date(`${d}T12:00:00`).getDay()], dm: `${day}.${m}` };
};

export function pickShift(id: string) {
  window.dispatchEvent(new CustomEvent('wc-pick', { detail: id }));
  const el = document.getElementById('zapys');
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: reduce ? 'auto' : 'smooth' });
}

export default function WinterPicker({ today }: { today: string }) {
  const [place, setPlace] = useState<WinterPlace>('rakivka');
  const [days, setDays] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | null>(null);
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const open = useMemo(() => new Set(winterDaysFor(place).filter((d) => d >= today)), [place, today]);
  const sel = new Set(days);

  // змінили локацію — прибираємо дні, яких там немає
  useEffect(() => setDays((ds) => ds.filter((d) => open.has(d))), [open]);

  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const sh = W.shifts.find((s) => s.id === id);
      if (sh) setDays(sh.days.filter((d) => open.has(d)));
    };
    window.addEventListener('wc-pick', on);
    return () => window.removeEventListener('wc-pick', on);
  }, [open]);

  const toggle = (d: string) => setDays((ds) => (ds.includes(d) ? ds.filter((x) => x !== d) : [...ds, d].sort()));
  const shiftDays = (id: string) => W.shifts.find((s) => s.id === id)!.days.filter((d) => open.has(d));
  const shiftFull = (id: string) => { const sd = shiftDays(id); return sd.length > 0 && sd.every((d) => sel.has(d)); };
  const toggleShift = (id: string) => {
    const sd = shiftDays(id);
    setDays((ds) => (shiftFull(id) ? ds.filter((d) => !sd.includes(d)) : [...new Set([...ds, ...sd])].sort()));
  };
  const allOpen = [...open].sort();
  const allOn = allOpen.length > 0 && allOpen.every((d) => sel.has(d));

  const nameOk = name.trim().length >= 2;
  const phoneOk = phone.replace(/\D/g, '').length === 12;
  const ok = days.length > 0 && nameOk && phoneOk && age !== null;
  const fullShifts = W.shifts.filter((s) => shiftFull(s.id) && shiftDays(s.id).length === s.days.filter((d) => winterDaysFor(place).includes(d)).length);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!ok || sending) return;
    setSending(true);
    await sendLead({
      source: 'camp',
      childName: name.trim(),
      childAge: age ?? undefined,
      phone,
      direction: W.title,
      payload: {
        camp: `${W.title}, ${W.dates}`,
        campPlace: W.places[place].title,
        days: days.map((d) => label(d).dm).join(', '),
        daysCount: days.length,
        shift: fullShifts.map((s) => s.title).join(', ') || 'окремі дні',
      },
    });
    setSending(false);
    setDone(true);
  }

  if (done) {
    return (
      <div className="wc-done" role="status">
        <Capy size={160} winter mood="wink" />
        <h3>Місце для {name.trim()} попередньо заброньовано!</h3>
        <p>
          {W.places[place].title}, {days.length} {days.length === 1 ? 'день' : days.length < 5 ? 'дні' : 'днів'}.
          Ми зателефонуємо, щоб підтвердити дні й розповісти про вартість абонемента. До зустрічі на Winter Camp!
        </p>
      </div>
    );
  }

  return (
    <form className="wc-pick" onSubmit={submit} noValidate>
      {/* 1. локація */}
      <div className="wc-step">
        <span className="wc-step-n">1</span>
        <div className="wc-step-body">
          <h3>Де зручніше?</h3>
          <div className="wc-places" role="radiogroup" aria-label="Локація">
            {(Object.keys(W.places) as WinterPlace[]).map((p) => (
              <button key={p} type="button" role="radio" aria-checked={place === p} className={`wc-place${place === p ? ' is-on' : ''}`} onClick={() => setPlace(p)}>
                <b>{W.places[p].title}</b>
                <span>{W.places[p].note}</span>
                <small>{W.places[p].address}</small>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. дні */}
      <div className="wc-step">
        <span className="wc-step-n">2</span>
        <div className="wc-step-body">
          <div className="wc-step-head">
            <h3>Оберіть дні</h3>
            <button type="button" className={`wc-all${allOn ? ' is-on' : ''}`} onClick={() => setDays(allOn ? [] : allOpen)}>
              {allOn ? 'Зняти все' : 'Усі дні табору'}
            </button>
          </div>
          <div className="wc-shifts-pick">
            {W.shifts.map((s) => (
              <div key={s.id} className="wc-shift-row" style={{ ['--tone' as string]: s.tone, ['--soft' as string]: s.soft }}>
                <button type="button" className={`wc-shift-btn${shiftFull(s.id) ? ' is-on' : ''}`} onClick={() => toggleShift(s.id)} disabled={!shiftDays(s.id).length}>
                  <span aria-hidden="true">{s.icon}</span>
                  <b>{s.title}</b>
                  <small>{shiftFull(s.id) ? 'уся зміна ✓' : 'уся зміна'}</small>
                </button>
                <div className="wc-days">
                  {s.days.map((d) => {
                    const l = label(d);
                    const avail = open.has(d);
                    const past = d < today;
                    return (
                      <button
                        key={d}
                        type="button"
                        className={`wc-day${sel.has(d) ? ' is-on' : ''}`}
                        disabled={!avail}
                        aria-pressed={sel.has(d)}
                        onClick={() => toggle(d)}
                        title={past ? 'Вже минуло' : !avail ? 'На Молодіжному в цей день табору немає' : undefined}
                      >
                        <small>{l.wd}</small>
                        <b>{l.dm}</b>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          {touched && !days.length && <span className="wc-err">Оберіть хоча б один день</span>}
          <p className="wc-sum" aria-live="polite">
            {days.length ? (
              <>Обрано <b>{days.length} {days.length === 1 ? 'день' : days.length < 5 ? 'дні' : 'днів'}</b> · {W.places[place].title} · {W.time}</>
            ) : (
              <>Натисніть «уся зміна» або окремі дні. {place === 'molodizhny' && 'На Молодіжному табір у понеділок, середу та п’ятницю.'}</>
            )}
          </p>
        </div>
      </div>

      {/* 3. дитина і контакти */}
      <div className="wc-step">
        <span className="wc-step-n">3</span>
        <div className="wc-step-body">
          <h3>Хто їде в табір?</h3>
          <div className="field">
            <label className="t-label" htmlFor="wcName">Ім’я дитини</label>
            <input id="wcName" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Наприклад, Марко" aria-invalid={touched && !nameOk} />
          </div>
          <div className="field">
            <span className="t-label">Вік</span>
            <div className="wc-ages" role="group" aria-label="Вік дитини">
              {W.ages.map((a) => (
                <button key={a} type="button" className="chip" aria-pressed={age === a} onClick={() => setAge(a)}>{a}</button>
              ))}
            </div>
            {touched && age === null && <span className="wc-err">Оберіть вік</span>}
          </div>
          <div className="field">
            <label className="t-label" htmlFor="wcPhone">Телефон батьків</label>
            <input id="wcPhone" className="input" type="tel" inputMode="tel" autoComplete="tel" value={phone} placeholder="+380 __ ___ __ __"
              onFocus={() => !phone && setPhone('+380')} onChange={(e) => setPhone(formatPhone(e.target.value))} aria-invalid={touched && !phoneOk} />
            {touched && !phoneOk && <span className="wc-err">Перевірте номер</span>}
          </div>
          <button className="btn btn--wide wc-submit" type="submit" disabled={sending}>
            {sending ? 'Надсилаємо…' : days.length ? `Забронювати ${days.length} ${days.length === 1 ? 'день' : days.length < 5 ? 'дні' : 'днів'}` : 'Забронювати місце'}
          </button>
          <p className="wc-fine">{W.price}. Точну суму назвемо по телефону.</p>
        </div>
      </div>
    </form>
  );
}
