// app.jsx — main app, mounts everything

const { useState: useStateA, useEffect: useEffectA } = React;

function App() {
  const [tweaks, setTweaks] = useStateA(window.TWEAKS);
  const [lang, setLang] = useStateA('en');
  const [bookOpen, setBookOpen] = useStateA(false);
  const [bookBranch, setBookBranch] = useStateA('');
  const [editMode, setEditMode] = useStateA(false);

  // apply data attributes to <html> for CSS theming
  useEffectA(() => {
    const html = document.documentElement;
    html.setAttribute('data-palette', tweaks.palette);
    html.setAttribute('data-font', tweaks.fontPair);
    html.setAttribute('data-dark', String(tweaks.dark));
    document.body.setAttribute('lang', lang);
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, [tweaks, lang]);

  // edit-mode protocol
  useEffectA(() => {
    function onMsg(e) {
      if (!e.data || !e.data.type) return;
      if (e.data.type === '__activate_edit_mode') setEditMode(true);
      if (e.data.type === '__deactivate_edit_mode') setEditMode(false);
    }
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // translator helper — returns English or Arabic value
  function t(en, ar) { return lang === 'ar' ? ar : en; }

  function openBook(branchId) {
    if (typeof branchId === 'string') setBookBranch(branchId);
    setBookOpen(true);
  }
  function closeBook() { setBookOpen(false); }

  return (
    <>
      <Nav lang={lang} setLang={setLang} onBook={() => openBook()} t={t}/>
      <Hero style={tweaks.heroStyle.replace('editorial-split','editorial')} onBook={() => openBook()} t={t}/>
      <Ticker/>
      {tweaks.showStory && <Story t={t}/>}
      <Services layout={tweaks.serviceLayout} onBook={() => openBook()} t={t}/>
      {tweaks.showBranches && <Branches onBook={openBook} t={t}/>}
      {tweaks.showTestimonials && <Testimonials t={t}/>}
      {tweaks.showJournal && <Journal t={t}/>}
      <BookingBanner onBook={() => openBook()} t={t}/>
      <Footer t={t}/>
      <BookingModal
        open={bookOpen}
        onClose={closeBook}
        initialBranch={bookBranch}
        t={t}
        lang={lang}
      />
      <TweaksPanel tweaks={tweaks} setTweaks={setTweaks} visible={editMode}/>
    </>
  );
}

// fix: Hero style key mapping (editorial-split -> editorial)
const _origApp = App;

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
