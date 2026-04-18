// components.jsx — presentational pieces for the site

const { useState, useEffect, useRef } = React;

/* ---------- small utilities ---------- */
function Placeholder({ label, aspect, className, style, variant='stripe' }) {
  return (
    <div
      className={`ph ${variant === 'soft' ? 'soft' : ''} ${className || ''}`}
      style={{ aspectRatio: aspect, ...style }}
      aria-label={label}
    >
      <span className="ph-label">{label}</span>
    </div>
  );
}

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setTimeout(() => setShown(true), delay),
      { threshold: 0.12 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${shown ? 'in' : ''}`}>
      {children}
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav({ lang, setLang, onBook, t }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">Mary Foot Spa</span>
          <span className="brand-tag">Est. 2012 · UAE</span>
        </a>
        <div className="nav-links">
          <a className="nav-link" href="#services">{t('Services', 'الخدمات')}</a>
          <a className="nav-link" href="#branches">{t('Branches', 'الفروع')}</a>
          <a className="nav-link" href="#story">{t('Our Story', 'قصتنا')}</a>
          <a className="nav-link" href="#journal">{t('Journal', 'مذكرات')}</a>
        </div>
        <div className="nav-right">
          <div className="lang-toggle">
            <button className={lang==='en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang==='ar' ? 'active' : ''} onClick={() => setLang('ar')}>ع</button>
          </div>
          <button className="btn btn-primary btn-arrow" onClick={onBook}>
            {t('Book a visit', 'احجز زيارة')}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ---------- HERO variants ---------- */
function HeroEditorial({ onBook, t }) {
  return (
    <section className="hero container" id="top">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">{t('walk to better health', 'خطوة نحو صحة أفضل')}</div>
          <h1 className="display" style={{marginTop: 24}}>
            {t(
              <>A slower hour,<br/><span className="w-italic italic">for tired feet.</span></>,
              <>ساعة أبطأ،<br/><span className="w-italic italic">لأقدام متعبة.</span></>
            )}
          </h1>
          <p className="hero-lede">
            {t(
              'Six quiet rooms across the UAE — foot massage, reflexology, and full-body relaxation, practiced the same way we have practiced it since 2012.',
              'ست غرف هادئة في الإمارات — تدليك القدم، العلاج الانعكاسي، واسترخاء الجسم الكامل، بنفس الطريقة منذ 2012.'
            )}
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary btn-arrow" onClick={onBook}>
              {t('Book a visit', 'احجز زيارة')}
            </button>
            <a className="btn btn-ghost" href="#services">{t('See services', 'الخدمات')}</a>
          </div>
          <div className="hero-meta">
            <div>
              <div className="num">14</div>
              <div className="lbl">{t('years open', 'سنة')}</div>
            </div>
            <div>
              <div className="num">6</div>
              <div className="lbl">{t('branches', 'فروع')}</div>
            </div>
            <div>
              <div className="num">4.5★</div>
              <div className="lbl">{t('376 reviews', '376 تقييم')}</div>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <Placeholder label="Foot Spa — hero photo" aspect="4/5" style={{height:'100%'}}/>
          <div className="hero-art-caption">
            <div className="quote">
              {t('"My Thursdays start here."', '"خميسي يبدأ هنا."')}
              <div style={{fontFamily: 'var(--f-mono)', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 10, color: 'var(--ink-mute)', fontStyle:'normal'}}>
                {t('— regular, Al Wasl', '— زبونة، الوصل')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroFullbleed({ onBook, t }) {
  return (
    <section className="hero-fullbleed" id="top">
      <div className="hero-content container">
        <div className="eyebrow">{t('walk to better health', 'خطوة نحو صحة أفضل')}</div>
        <h1 className="display" style={{marginTop: 32}}>
          {t(
            <>A slower hour,<br/><span className="w-italic italic">for tired feet.</span></>,
            <>ساعة أبطأ،<br/><span className="w-italic italic">لأقدام متعبة.</span></>
          )}
        </h1>
        <p className="hero-lede" style={{margin: '32px auto 0', maxWidth: 560}}>
          {t(
            'Six quiet rooms across the UAE — foot, reflexology, body. Since 2012.',
            'ست غرف هادئة في الإمارات. منذ 2012.'
          )}
        </p>
        <div className="hero-cta" style={{justifyContent: 'center', marginTop: 40}}>
          <button className="btn btn-primary btn-arrow" onClick={onBook}>
            {t('Book a visit', 'احجز زيارة')}
          </button>
          <a className="btn btn-ghost" href="#services">{t('See services', 'الخدمات')}</a>
        </div>
      </div>
    </section>
  );
}

function HeroMinimal({ onBook, t }) {
  return (
    <section className="hero-minimal container" id="top">
      <div className="eyebrow" style={{marginBottom: 40}}>
        {t('Mary Foot Spa · Est. 2012 · UAE', 'ماري · منذ 2012 · الإمارات')}
      </div>
      <h1 className="display">
        {t(
          <>Walk to <span className="italic" style={{color:'var(--primary)', fontWeight:300}}>better</span> health.</>,
          <>خطوة نحو <span className="italic" style={{color:'var(--primary)', fontWeight:300}}>صحة</span> أفضل.</>
        )}
      </h1>
      <div className="hero-cta" style={{justifyContent: 'center', marginTop: 48}}>
        <button className="btn btn-primary btn-arrow" onClick={onBook}>
          {t('Book a visit', 'احجز زيارة')}
        </button>
        <a className="btn btn-ghost" href="#services">{t('See services', 'الخدمات')}</a>
      </div>
    </section>
  );
}

function HeroInset({ onBook, t }) {
  return (
    <section className="hero-inset" id="top">
      <div className="hero-inset-frame">
        <div>
          <div className="eyebrow">{t('walk to better health', 'خطوة نحو صحة أفضل')}</div>
          <h1 className="display" style={{marginTop: 24}}>
            {t(
              <>A slower hour,<br/><span className="w-italic italic">for tired feet.</span></>,
              <>ساعة أبطأ،<br/><span className="w-italic italic">لأقدام متعبة.</span></>
            )}
          </h1>
          <p className="hero-lede">
            {t(
              'Six quiet rooms across the UAE. Since 2012.',
              'ست غرف هادئة في الإمارات. منذ 2012.'
            )}
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary btn-arrow" onClick={onBook}>
              {t('Book a visit', 'احجز زيارة')}
            </button>
            <a className="btn btn-ghost" href="#services">{t('See services', 'الخدمات')}</a>
          </div>
          <div className="hero-meta">
            <div><div className="num">14</div><div className="lbl">{t('years', 'سنة')}</div></div>
            <div><div className="num">6</div><div className="lbl">{t('branches', 'فروع')}</div></div>
            <div><div className="num">4.5★</div><div className="lbl">{t('376 reviews', '376 تقييم')}</div></div>
          </div>
        </div>
        <Placeholder label="Inset hero photo" aspect="4/5"/>
      </div>
    </section>
  );
}

function Hero({ style, onBook, t }) {
  if (style === 'fullbleed') return <HeroFullbleed onBook={onBook} t={t}/>;
  if (style === 'minimal') return <HeroMinimal onBook={onBook} t={t}/>;
  if (style === 'inset') return <HeroInset onBook={onBook} t={t}/>;
  return <HeroEditorial onBook={onBook} t={t}/>;
}

/* ---------- TICKER ---------- */
function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((x, i) => (
          <React.Fragment key={i}>
            <span>{x}</span>
            <span className="dot">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ---------- STORY ---------- */
function Story({ t }) {
  return (
    <section className="story" id="story">
      <div className="container">
        <div className="section-num">{t('Chapter 01 · Our Story', 'الفصل 01 · قصتنا')}</div>
        <div className="story-grid">
          <Placeholder label="Room portrait — Al Wasl" aspect="3/4" className="story-art"/>
          <div className="story-copy">
            <p>
              {t(
                'Mary opened her first room on Al Wasl Road in 2012, with one reclining chair, a kettle, and a conviction that people walk too much and sit too long.',
                'افتتحت ماري أول غرفة لها في طريق الوصل عام 2012، بكرسي واحد، وغلاية، وقناعة بأن الناس يمشون كثيرًا ويجلسون طويلًا.'
              )}
            </p>
            <p className="italic">
              {t(
                'Fourteen years later, there are six quiet rooms, a family of therapists trained the same way, and a small sister lounge next door. The chair is still reclining.',
                'بعد أربعة عشر عامًا، ست غرف هادئة، وعائلة من المعالجين، وصالة صغيرة مجاورة. الكرسي لا يزال مستلقيًا.'
              )}
            </p>
            <p>
              {t(
                'We do not sell products. We do not offer upgrades at the till. An hour with us costs what it cost in 2018, and will cost the same tomorrow.',
                'لا نبيع منتجات. لا نقدم إضافات. ساعة معنا بسعر 2018، وستبقى كذلك غدًا.'
              )}
            </p>
            <div className="story-signature">
              <div>
                <div className="mono" style={{color: 'var(--ink-mute)'}}>
                  {t('Mary, Founder', 'ماري، المؤسسة')}
                </div>
                <div className="sig">Mary.</div>
              </div>
              <a href="#branches" className="btn btn-link">{t('See all branches →', 'عرض جميع الفروع →')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services({ layout, onBook, t }) {
  return (
    <section className="services" id="services" data-service-layout={layout}>
      <div className="container-wide">
        <div className="section-num">{t('Chapter 02 · Services', 'الفصل 02 · الخدمات')}</div>
        <div className="section-head">
          <h2 className="display">
            {t(
              <>Six unhurried <span className="italic">rituals.</span></>,
              <>ست طقوس <span className="italic">هادئة.</span></>
            )}
          </h2>
          <div className="aside">
            {t(
              'Same therapists, same hands, same prices as last year. Book any service at any branch.',
              'نفس المعالجين، نفس الأيدي، نفس الأسعار. احجز أي خدمة في أي فرع.'
            )}
          </div>
        </div>
        <div className="services-grid">
          {SERVICES.map(s => (
            layout === 'list' ? (
              <button className="service-card" key={s.id} onClick={onBook}>
                <div className="s-num">{s.num}</div>
                <div className="s-name">
                  {s.name.split(s.italic).map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && <span className="italic">{s.italic}</span>}
                    </React.Fragment>
                  ))}
                </div>
                <div className="s-desc">{s.desc}</div>
                <div className="s-dur">{s.dur}</div>
                <div className="s-price">{s.price}</div>
                <div className="s-arrow">→</div>
              </button>
            ) : layout === 'feature' ? (
              <div className="service-card" key={s.id}>
                <Placeholder label={s.italic} aspect="1" variant="soft" className="service-art"/>
                <div>
                  <div className="s-num">{s.num}</div>
                  <div className="s-name">{s.name}</div>
                  <div className="s-desc">{s.desc}</div>
                </div>
                <div className="s-foot">
                  <div className="s-dur">{s.dur}</div>
                  <div className="s-price">{s.price}</div>
                  <button className="btn btn-primary" onClick={onBook} style={{marginTop:8}}>{t('Book', 'احجز')}</button>
                </div>
              </div>
            ) : (
              <div className="service-card" key={s.id}>
                <div className="s-num">{s.num}</div>
                <div className="s-name">{s.name}</div>
                <div className="s-desc">{s.desc}</div>
                <div className="s-foot">
                  <div>
                    <div className="s-price">{s.price}</div>
                    <div className="s-dur">{s.dur}</div>
                  </div>
                  <button className="btn btn-link" onClick={onBook}>{t('Book', 'احجز')}</button>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BRANCHES ---------- */
function Branches({ onBook, t }) {
  return (
    <section className="branches" id="branches">
      <div className="container-wide">
        <div className="section-num">{t('Chapter 03 · Branches', 'الفصل 03 · الفروع')}</div>
        <div className="section-head">
          <h2 className="display">
            {t(
              <>Six rooms, <span className="italic">same hands.</span></>,
              <>ست غرف، <span className="italic">نفس الأيدي.</span></>
            )}
          </h2>
          <div className="aside">
            {t(
              'Dubai, Ajman and Abu Dhabi. Same training, same quiet, same prices.',
              'دبي وعجمان وأبوظبي. نفس التدريب، نفس الهدوء.'
            )}
          </div>
        </div>
        <div className="branches-grid">
          {BRANCHES.map(b => (
            <div className="branch" key={b.id} onClick={onBook}>
              <div className="branch-art ph" style={{aspectRatio: '16/10'}}>
                <span className="branch-pin">{b.pin} · {b.city}</span>
              </div>
              <div className="branch-body">
                <div className="branch-name">{b.name}</div>
                <div className="branch-addr">{b.address}</div>
                <div className="branch-meta">
                  <div className="branch-phone">{b.phone}</div>
                  <div className="branch-hours">★ {b.rating}</div>
                </div>
                <div className="branch-actions">
                  <button className="chip primary" onClick={(e)=>{e.stopPropagation(); onBook(b.id);}}>
                    {t('Book', 'احجز')}
                  </button>
                  <button className="chip" onClick={(e)=>e.stopPropagation()}>WhatsApp</button>
                  <button className="chip" onClick={(e)=>e.stopPropagation()}>{t('Map', 'خريطة')}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="sister-strip">
          <div>
            <div className="label">{t('Sister lounge', 'صالة شقيقة')}</div>
            <div className="name">{SISTER.name}</div>
          </div>
          <div style={{fontStyle:'italic', color:'var(--ink-soft)', maxWidth: 480}}>
            {t(SISTER.tag, 'صالتنا الشقيقة — غرفة أكثر هدوءًا بجوارنا.')}
          </div>
          <a href="#" className="btn btn-ghost btn-arrow" onClick={(e)=>e.preventDefault()}>
            {t('Visit Real Foot Lounge', 'زيارة الصالة')}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials({ t }) {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-num">{t('Chapter 04 · In their words', 'الفصل 04 · بكلماتهم')}</div>
        <div className="section-head">
          <h2 className="display">
            {t(
              <>What regulars <span className="italic">say.</span></>,
              <>ماذا يقولون.</>
            )}
          </h2>
          <div className="aside">
            {t(
              'Three hundred and seventy-six Google reviews. These three are our favourites.',
              '376 تقييم على جوجل. هذه الثلاثة المفضلة لدينا.'
            )}
          </div>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((x, i) => (
            <div className="testi" key={i}>
              <div className="testi-stars">★ ★ ★ ★ ★</div>
              <div className="testi-quote">{x.quote}</div>
              <div className="testi-author">
                <span className="testi-name">{x.name}</span>
                <span className="testi-branch">{x.branch}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="rating-big">
          <div className="num">4.5</div>
          <div className="meta">
            <div className="stars">★ ★ ★ ★ ★</div>
            <div className="count">{t('over 376 Google reviews, and counting.', 'أكثر من 376 تقييم على جوجل.')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- JOURNAL ---------- */
function Journal({ t }) {
  return (
    <section className="journal" id="journal">
      <div className="container-wide">
        <div className="section-num">{t('Chapter 05 · Journal', 'الفصل 05 · مذكرات')}</div>
        <div className="section-head">
          <h2 className="display">
            {t(
              <>Notes from <span className="italic">the room.</span></>,
              <>ملاحظات من <span className="italic">الغرفة.</span></>
            )}
          </h2>
          <div className="aside">
            {t('Short writing on feet, sleep, and slowing down. New pieces most months.', 'كتابات قصيرة عن القدمين، النوم، والبطء.')}
          </div>
        </div>
        <div className="journal-grid">
          {JOURNAL.map((j, i) => (
            <article className={`j-card ${j.large ? 'j-large' : ''}`} key={i}>
              <Placeholder label={j.cat} aspect={j.large ? '4/5' : '16/10'} variant="soft" className="j-art"/>
              <div className="j-body">
                <div className="j-meta">
                  <span className="cat">{j.cat}</span>
                  <span>{j.date}</span>
                  <span>· {j.readmin}</span>
                </div>
                <h3 className="j-title">{j.title}</h3>
                <p className="j-excerpt">{j.excerpt}</p>
                <div className="j-foot">{t('Read more →', 'اقرأ المزيد →')}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BOOKING BANNER ---------- */
function BookingBanner({ onBook, t }) {
  return (
    <section className="booking-banner">
      <div className="container">
        <div className="inner">
          <div>
            <div className="eyebrow" style={{color:'var(--accent)'}}>{t('Book a visit', 'احجز زيارة')}</div>
            <h2 className="display" style={{marginTop: 20}}>
              {t(
                <>An hour for <span className="italic">yourself,</span><br/>held open for you.</>,
                <>ساعة <span className="italic">لنفسك</span>،<br/>محجوزة لك.</>
              )}
            </h2>
            <p className="lede">
              {t(
                'Pick a branch, pick a time — we will confirm on WhatsApp within the hour.',
                'اختر الفرع، اختر الوقت — سنؤكد عبر واتساب خلال ساعة.'
              )}
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-arrow" onClick={onBook}>{t('Start booking', 'ابدأ الحجز')}</button>
              <a className="btn btn-ghost" href="https://wa.me/971503866683" style={{color:'var(--bg)', borderColor:'var(--bg)'}}>
                {t('WhatsApp us', 'واتساب')}
              </a>
            </div>
          </div>
          <div className="bb-aside">
            <div className="row"><span className="k">{t('Open', 'ساعات')}</span><span className="v">{t('Daily, 10 – 23', 'يوميًا، 10 – 23')}</span></div>
            <div className="row"><span className="k">{t('Branches', 'الفروع')}</span><span className="v">6</span></div>
            <div className="row"><span className="k">{t('Walk-ins', 'بدون حجز')}</span><span className="v">{t('welcome, subject to space', 'حسب التوفر')}</span></div>
            <div className="row"><span className="k">{t('Gift', 'هدية')}</span><span className="v">{t('vouchers available', 'قسائم متوفرة')}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-mark">Mary.</div>
            <div className="footer-tag">{t('walk to better health', 'خطوة نحو صحة أفضل')}</div>
          </div>
          <div className="footer-col">
            <h4>{t('Visit', 'زرنا')}</h4>
            <ul>
              {BRANCHES.slice(0, 4).map(b => <li key={b.id}><a href={`#${b.id}`}>{b.name}</a></li>)}
              <li><a href="#branches">{t('All branches →', 'كل الفروع')}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('Rooms', 'الخدمات')}</h4>
            <ul>
              {SERVICES.slice(0, 5).map(s => <li key={s.id}><a href="#services">{s.name}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('Elsewhere', 'تواصل')}</h4>
            <ul>
              <li><a href="#">@maryfootspa · Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="mailto:hello@maryfootspa.ae">hello@maryfootspa.ae</a></li>
              <li><a href="#">{t('Gift vouchers', 'قسائم هدية')}</a></li>
              <li><a href="#">{t('Careers', 'وظائف')}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2012 – 2026 Mary Foot Spa · UAE</div>
          <div className="socials">
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="TikTok">tk</a>
            <a href="#" aria-label="Mail">✉</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
          <div>{t('Designed in Dubai', 'صُمم في دبي')}</div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Nav, Hero, Ticker, Story, Services, Branches, Testimonials, Journal,
  BookingBanner, Footer, Placeholder, Reveal,
});
