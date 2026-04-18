// tweaks.jsx — Tweaks panel (in-design controls)

const { useState: useStateT, useEffect: useEffectT } = React;

const PALETTES = [
  { key: 'warm-cream',     name: 'Warm cream',    bg: '#f7f1e8', accent: '#6b1f2a' },
  { key: 'sand-olive',     name: 'Sand & olive',  bg: '#efe8db', accent: '#4a5238' },
  { key: 'ivory-ink',      name: 'Ivory & ink',   bg: '#f4f1ea', accent: '#1a1714' },
  { key: 'rose-terracotta',name: 'Rose clay',     bg: '#f6ece5', accent: '#b04a3a' },
];
const FONT_PAIRS = [
  { key: 'fraunces-instrument', name: 'Fraunces + Instrument' },
  { key: 'playfair-dm',         name: 'Playfair + DM Sans' },
  { key: 'cormorant-eb',        name: 'Cormorant + EB' },
  { key: 'fraunces-dm',         name: 'Fraunces + DM Sans' },
];
const HERO_STYLES = [
  { key: 'editorial-split', name: 'Editorial split' },
  { key: 'fullbleed',       name: 'Full-bleed centre' },
  { key: 'minimal',         name: 'Minimal wordmark' },
  { key: 'inset',           name: 'Burgundy inset' },
];
const SERVICE_LAYOUTS = [
  { key: 'card-grid', name: 'Card grid' },
  { key: 'list',      name: 'Editorial list' },
  { key: 'feature',   name: 'Feature rows' },
];

function TweaksPanel({ tweaks, setTweaks, visible }) {
  function up(patch) {
    const next = { ...tweaks, ...patch };
    setTweaks(next);
    // persist via host protocol
    try {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
    } catch (e) {}
  }

  if (!visible) return null;

  return (
    <div className="tweaks">
      <div className="tweaks-head">
        <div className="t">Tweaks</div>
        <div className="mono" style={{color:'var(--ink-mute)'}}>LIVE</div>
      </div>
      <div className="tweaks-body">
        <div className="tweaks-group">
          <div className="tweaks-label">Palette</div>
          <div className="tweaks-swatch-row">
            {PALETTES.map(p => (
              <button
                key={p.key}
                className={`tweaks-swatch ${tweaks.palette === p.key ? 'on' : ''}`}
                title={p.name}
                onClick={() => up({ palette: p.key })}
                style={{ background: p.bg, boxShadow: `inset 0 -10px 0 ${p.accent}` }}
              />
            ))}
          </div>
        </div>

        <div className="tweaks-group">
          <div className="tweaks-label">Font pairing</div>
          <div className="tweaks-row">
            {FONT_PAIRS.map(f => (
              <button
                key={f.key}
                className={`tweaks-chip ${tweaks.fontPair === f.key ? 'on' : ''}`}
                onClick={() => up({ fontPair: f.key })}
              >{f.name}</button>
            ))}
          </div>
        </div>

        <div className="tweaks-group">
          <div className="tweaks-label">Hero style</div>
          <div className="tweaks-row">
            {HERO_STYLES.map(h => (
              <button
                key={h.key}
                className={`tweaks-chip ${tweaks.heroStyle === h.key ? 'on' : ''}`}
                onClick={() => up({ heroStyle: h.key })}
              >{h.name}</button>
            ))}
          </div>
        </div>

        <div className="tweaks-group">
          <div className="tweaks-label">Service layout</div>
          <div className="tweaks-row">
            {SERVICE_LAYOUTS.map(s => (
              <button
                key={s.key}
                className={`tweaks-chip ${tweaks.serviceLayout === s.key ? 'on' : ''}`}
                onClick={() => up({ serviceLayout: s.key })}
              >{s.name}</button>
            ))}
          </div>
        </div>

        <div className="tweaks-group">
          <div className="tweaks-label">Mode</div>
          <div className="tweaks-toggle">
            <span>Dark mode</span>
            <div className={`tweaks-switch ${tweaks.dark ? 'on' : ''}`} onClick={() => up({ dark: !tweaks.dark })}/>
          </div>
        </div>

        <div className="tweaks-group">
          <div className="tweaks-label">Sections</div>
          <div className="tweaks-toggle">
            <span>Our story</span>
            <div className={`tweaks-switch ${tweaks.showStory ? 'on' : ''}`} onClick={() => up({ showStory: !tweaks.showStory })}/>
          </div>
          <div className="tweaks-toggle">
            <span>Branches</span>
            <div className={`tweaks-switch ${tweaks.showBranches ? 'on' : ''}`} onClick={() => up({ showBranches: !tweaks.showBranches })}/>
          </div>
          <div className="tweaks-toggle">
            <span>Testimonials</span>
            <div className={`tweaks-switch ${tweaks.showTestimonials ? 'on' : ''}`} onClick={() => up({ showTestimonials: !tweaks.showTestimonials })}/>
          </div>
          <div className="tweaks-toggle">
            <span>Journal</span>
            <div className={`tweaks-switch ${tweaks.showJournal ? 'on' : ''}`} onClick={() => up({ showJournal: !tweaks.showJournal })}/>
          </div>
        </div>
      </div>
    </div>
  );
}

window.TweaksPanel = TweaksPanel;
