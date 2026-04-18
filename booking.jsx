// booking.jsx — multi-step booking modal

const { useState: useStateB, useEffect: useEffectB, useMemo } = React;

function buildDates(n = 14) {
  const out = [];
  const now = new Date();
  const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  for (let i = 0; i < n; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push({
      key: d.toISOString().slice(0,10),
      dw: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : weekdays[d.getDay()],
      dn: d.getDate(),
      mo: d.toLocaleDateString('en', {month: 'short'}),
    });
  }
  return out;
}

const TIMES = ['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'];
// pretend a few are unavailable per-day
function unavailFor(dateKey) {
  const seed = [...dateKey].reduce((a,c)=>a+c.charCodeAt(0), 0);
  const blocked = new Set();
  blocked.add(TIMES[seed % TIMES.length]);
  blocked.add(TIMES[(seed * 3) % TIMES.length]);
  return blocked;
}

function BookingModal({ open, onClose, initialBranch, t, lang }) {
  const [step, setStep] = useStateB(0);
  const [branch, setBranch] = useStateB(initialBranch || '');
  const [service, setService] = useStateB('');
  const [date, setDate] = useStateB('');
  const [time, setTime] = useStateB('');
  const [form, setForm] = useStateB({ name: '', phone: '', notes: '' });
  const [done, setDone] = useStateB(false);

  useEffectB(() => {
    if (initialBranch) setBranch(initialBranch);
  }, [initialBranch]);

  useEffectB(() => {
    if (!open) {
      // reset on close
      setTimeout(() => {
        setStep(0); setService(''); setDate(''); setTime(''); setDone(false);
        setForm({ name: '', phone: '', notes: '' });
      }, 300);
    }
  }, [open]);

  const dates = useMemo(() => buildDates(14), []);
  const unavail = useMemo(() => date ? unavailFor(date) : new Set(), [date]);

  const steps = [
    { key: 'branch', label: t('Branch', 'الفرع') },
    { key: 'service', label: t('Service', 'الخدمة') },
    { key: 'time', label: t('Date & time', 'التاريخ والوقت') },
    { key: 'details', label: t('Your details', 'تفاصيلك') },
  ];

  const canNext = [
    !!branch,
    !!service,
    !!date && !!time,
    form.name.trim().length > 1 && form.phone.replace(/\D/g,'').length >= 7,
  ][step];

  const branchObj = BRANCHES.find(b => b.id === branch);
  const serviceObj = SERVICES.find(s => s.id === service);
  const dateObj = dates.find(d => d.key === date);

  function submit() {
    setDone(true);
    setStep(4);
    // (In a real site: open WhatsApp with pre-filled message)
    const msg = encodeURIComponent(
      `Hi Mary Foot Spa — I'd like to book:\n` +
      `• Branch: ${branchObj?.name}\n` +
      `• Service: ${serviceObj?.name} (${serviceObj?.dur}, ${serviceObj?.price})\n` +
      `• When: ${dateObj?.dw} ${dateObj?.dn} ${dateObj?.mo} at ${time}\n` +
      `• Name: ${form.name}\n` +
      `• Phone: ${form.phone}\n` +
      (form.notes ? `• Notes: ${form.notes}\n` : '')
    );
    window.__bookingWhatsappUrl = `https://wa.me/971503866683?text=${msg}`;
  }

  return (
    <div className={`book-scrim ${open ? 'open' : ''}`} onClick={onClose}>
      <div className="book-modal" onClick={e => e.stopPropagation()} style={{position: 'relative'}}>
        <button className="book-close" onClick={onClose} aria-label="Close">✕</button>
        <aside className="book-aside">
          <div>
            <div className="book-aside-tag">{t('Booking', 'الحجز')}</div>
            <div className="book-aside-title">
              {t(<>An hour <span className="italic">for you.</span></>, <>ساعة <span className="italic">لك.</span></>)}
            </div>
          </div>
          <ol className="book-steps">
            {steps.map((s, i) => (
              <li key={s.key} className={step === i ? 'active' : step > i ? 'done' : ''}>
                <span className="n">{step > i ? '✓' : i + 1}</span>
                <span className="lbl">{s.label}</span>
              </li>
            ))}
          </ol>
          <div style={{marginTop: 'auto', fontFamily: 'var(--f-mono)', fontSize: 10, letterSpacing: '0.15em', opacity: .7, textTransform: 'uppercase'}}>
            {t('Confirm on WhatsApp · no card required', 'تأكيد عبر واتساب · بدون بطاقة')}
          </div>
        </aside>
        <div className="book-body">
          {!done && step === 0 && (
            <>
              <div className="book-step-head">
                <span className="eyebrow">{t('Step 1 of 4', 'خطوة 1 من 4')}</span>
                <h3 className="display">
                  {t(<>Which <span className="italic">room?</span></>, <>أي <span className="italic">غرفة؟</span></>)}
                </h3>
              </div>
              <div className="book-options">
                {BRANCHES.map(b => (
                  <button
                    key={b.id}
                    className={`book-option ${branch === b.id ? 'selected' : ''}`}
                    onClick={() => setBranch(b.id)}
                  >
                    <div>
                      <div className="t">{b.name}</div>
                      <div className="s">{b.address} · {t('Open daily, 10 – 23', 'يوميًا، 10 – 23')}</div>
                    </div>
                    <div className="m">★ {b.rating}</div>
                  </button>
                ))}
              </div>
            </>
          )}

          {!done && step === 1 && (
            <>
              <div className="book-step-head">
                <span className="eyebrow">{t('Step 2 of 4', 'خطوة 2 من 4')}</span>
                <h3 className="display">
                  {t(<>Which <span className="italic">ritual?</span></>, <>أي <span className="italic">طقس؟</span></>)}
                </h3>
              </div>
              <div className="book-options">
                {SERVICES.map(s => (
                  <button
                    key={s.id}
                    className={`book-option ${service === s.id ? 'selected' : ''}`}
                    onClick={() => setService(s.id)}
                  >
                    <div>
                      <div className="t">{s.name}</div>
                      <div className="s">{s.desc}</div>
                    </div>
                    <div className="m">{s.dur} · {s.price}</div>
                  </button>
                ))}
              </div>
            </>
          )}

          {!done && step === 2 && (
            <>
              <div className="book-step-head">
                <span className="eyebrow">{t('Step 3 of 4', 'خطوة 3 من 4')}</span>
                <h3 className="display">
                  {t(<>When shall we <span className="italic">hold it?</span></>, <>متى <span className="italic">نحجز؟</span></>)}
                </h3>
              </div>
              <div>
                <div className="tweaks-label" style={{marginBottom: 10}}>{t('Pick a day', 'اختر اليوم')}</div>
                <div className="book-dates">
                  {dates.map(d => (
                    <button
                      key={d.key}
                      className={`book-date ${date === d.key ? 'selected' : ''}`}
                      onClick={() => { setDate(d.key); setTime(''); }}
                    >
                      <div className="dw">{d.dw}</div>
                      <div className="dn">{d.dn}</div>
                      <div className="dw">{d.mo}</div>
                    </button>
                  ))}
                </div>
                {date && (
                  <>
                    <div className="tweaks-label" style={{margin: '18px 0 10px'}}>{t('Pick a time', 'اختر الوقت')}</div>
                    <div className="book-times">
                      {TIMES.map(tm => {
                        const blocked = unavail.has(tm);
                        return (
                          <button
                            key={tm}
                            className={`book-time ${time === tm ? 'selected' : ''} ${blocked ? 'unavail' : ''}`}
                            onClick={() => !blocked && setTime(tm)}
                            disabled={blocked}
                          >
                            {tm}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          {!done && step === 3 && (
            <>
              <div className="book-step-head">
                <span className="eyebrow">{t('Step 4 of 4', 'خطوة 4 من 4')}</span>
                <h3 className="display">
                  {t(<>Your <span className="italic">details.</span></>, <>بياناتك.</>)}
                </h3>
              </div>
              <div className="book-fields">
                <div className="book-field">
                  <label>{t('Name', 'الاسم')}</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={t('Layla', 'ليلى')}/>
                </div>
                <div className="book-field">
                  <label>{t('Mobile (we confirm on WhatsApp)', 'رقم الجوال (نؤكد عبر واتساب)')}</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+971 5x xxx xxxx"/>
                </div>
                <div className="book-field">
                  <label>{t('Anything we should know? (optional)', 'هل هناك ما نعرفه؟ (اختياري)')}</label>
                  <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder={t('Preferred therapist, pressure, anything sensitive…', 'معالج مفضل، ضغط، أي شيء حساس…')}/>
                </div>
              </div>
            </>
          )}

          {done && (
            <div className="book-success">
              <div className="check">✓</div>
              <h3 className="display">
                {t(<>We <span className="italic">have you.</span></>, <>لقد <span className="italic">حجزنا لك.</span></>)}
              </h3>
              <p>
                {t(
                  'We will send a short WhatsApp note within the hour to confirm. No card needed.',
                  'سنرسل رسالة واتساب خلال ساعة للتأكيد. بدون بطاقة.'
                )}
              </p>
              <div className="summary">
                <div className="r"><span className="k">{t('Branch','الفرع')}</span><span className="v">{branchObj?.name}</span></div>
                <div className="r"><span className="k">{t('Service','الخدمة')}</span><span className="v">{serviceObj?.name}</span></div>
                <div className="r"><span className="k">{t('When','الوقت')}</span><span className="v">{dateObj?.dw} {dateObj?.dn} {dateObj?.mo} · {time}</span></div>
                <div className="r"><span className="k">{t('Price','السعر')}</span><span className="v">{serviceObj?.price}</span></div>
                <div className="r"><span className="k">{t('Name','الاسم')}</span><span className="v">{form.name}</span></div>
              </div>
              <div style={{display:'flex', gap: 10, marginTop: 8}}>
                <a className="btn btn-primary btn-arrow" href={window.__bookingWhatsappUrl} target="_blank" rel="noreferrer">
                  {t('Open in WhatsApp', 'افتح في واتساب')}
                </a>
                <button className="btn btn-ghost" onClick={onClose}>{t('Done', 'تم')}</button>
              </div>
            </div>
          )}

          {!done && (
            <div className="book-footer">
              <div className="book-summary">
                {branchObj && <>{branchObj.name}</>}
                {serviceObj && <> · {serviceObj.name}</>}
                {date && time && <> · {dateObj?.dw} {dateObj?.dn} · {time}</>}
                {!branchObj && t('Pick a branch to start.', 'اختر فرعًا للبدء.')}
              </div>
              <div className="book-nav">
                {step > 0 && (
                  <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                    {t('Back', 'رجوع')}
                  </button>
                )}
                {step < 3 && (
                  <button
                    className="btn btn-primary btn-arrow"
                    onClick={() => canNext && setStep(step + 1)}
                    disabled={!canNext}
                    style={{opacity: canNext ? 1 : .4}}
                  >
                    {t('Continue', 'متابعة')}
                  </button>
                )}
                {step === 3 && (
                  <button
                    className="btn btn-primary btn-arrow"
                    onClick={() => canNext && submit()}
                    disabled={!canNext}
                    style={{opacity: canNext ? 1 : .4}}
                  >
                    {t('Confirm booking', 'تأكيد الحجز')}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.BookingModal = BookingModal;
