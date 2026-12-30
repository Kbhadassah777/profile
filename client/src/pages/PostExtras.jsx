import { useState, useEffect } from 'react'

// Opt-in extras for posts with `interactive: true`.
// Nothing here changes the post's own text.

export function ReadingProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      setPct(max > 0 ? (el.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="post-progress" style={{ width: `${pct}%` }} aria-hidden="true" />
}

export function SectionNav({ sections }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter(Boolean)
    if (!els.length) return
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '0px 0px -70% 0px' }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [sections])

  function jump(e, id) {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }

  return (
    <nav className="post-sections" aria-label="Sections">
      <span className="post-sections__label">jump to</span>
      <div className="post-sections__list">
        {sections.map(s => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={e => jump(e, s.id)}
            className={`post-sections__chip ${active === s.id ? 'active' : ''}`}
          >
            {s.text}
          </a>
        ))}
      </div>
    </nav>
  )
}

// ── Annotated-paper viewer (embeds the PDF from Google Drive) ───────────────

export function NotesViewer({ id, label }) {
  const [open, setOpen] = useState(false)
  // Served from the site itself (client/public/notes/) so it can't be blocked
  // by Google sign-in or tracking protection the way a Drive thumbnail can.
  const thumb = `${import.meta.env.BASE_URL}notes/${id}.webp`
  const preview = `https://drive.google.com/file/d/${id}/preview`
  const full = `https://drive.google.com/file/d/${id}/view?usp=sharing`

  return (
    <div className={`notes-viewer ${open ? 'open' : ''}`}>
      {!open ? (
        <button className="notes-viewer__cover" onClick={() => setOpen(true)} aria-label={`Open my annotated copy of ${label}`}>
          <span className="notes-viewer__sheet notes-viewer__sheet--back" aria-hidden="true" />
          <span className="notes-viewer__sheet notes-viewer__sheet--mid" aria-hidden="true" />
          <span className="notes-viewer__sheet notes-viewer__sheet--front">
            <img src={thumb} alt={`First page of ${label} with my handwritten notes`} loading="lazy" />
            <span className="notes-viewer__tape" aria-hidden="true" />
          </span>
          <span className="notes-viewer__meta">
            <span className="notes-viewer__kicker">annotated copy</span>
            <span className="notes-viewer__title">{label}</span>
            <span className="notes-viewer__cta">flip through it here →</span>
          </span>
        </button>
      ) : (
        <div className="notes-viewer__frame-wrap">
          <div className="notes-viewer__bar">
            <span className="notes-viewer__kicker">{label} · annotated</span>
            <span className="notes-viewer__actions">
              <a href={full} target="_blank" rel="noopener noreferrer">open full screen ↗</a>
              <button onClick={() => setOpen(false)}>close ×</button>
            </span>
          </div>
          <iframe
            src={preview}
            title={`${label}, annotated PDF`}
            className="notes-viewer__frame"
            allow="autoplay"
            loading="lazy"
          />
        </div>
      )}
    </div>
  )
}

// ── Desk backdrop: blueprint grid, drifting colour, margin doodles ──────────

const DOODLES = [
  { ch: '?',  x: 6,  y: 14, r: -12, s: 64 },
  { ch: '→',  x: 88, y: 22, r: 8,   s: 48 },
  { ch: 'think', x: 4, y: 46, r: -8, s: 26 },
  { ch: '?',  x: 91, y: 52, r: 14,  s: 80 },
  { ch: 'ask?', x: 87, y: 80, r: -6, s: 28 },
  { ch: '∴',  x: 8,  y: 78, r: 0,   s: 44 },
  { ch: '✓',  x: 93, y: 92, r: 10,  s: 40 },
]

export function DeskBackdrop() {
  return (
    <div className="desk-backdrop" aria-hidden="true">
      <span className="desk-backdrop__glow desk-backdrop__glow--blue" />
      <span className="desk-backdrop__glow desk-backdrop__glow--pink" />
      {DOODLES.map((d, i) => (
        <span
          key={i}
          className="desk-backdrop__doodle"
          style={{ left: `${d.x}%`, top: `${d.y}%`, fontSize: d.s, '--r': `${d.r}deg`, '--d': `${i * 1.3}s` }}
        >
          {d.ch}
        </span>
      ))}
    </div>
  )
}

// ── Intent-Sim demo: when the imagined replies agree but real people don't ──

const QUESTION = 'Who won the US Open?'

const IMAGINED = [
  'the men\'s singles', 'men\'s tennis, this year', 'the men\'s final', 'men\'s singles champion',
  'this year\'s men\'s winner', 'the men\'s title', 'men\'s singles, latest', 'the men\'s tennis one',
  'men\'s winner, this year', 'the men\'s singles final',
]

const REAL = [
  { text: 'the women\'s singles', group: 'women' },
  { text: 'the men\'s final', group: 'men' },
  { text: 'golf, obviously', group: 'golf' },
  { text: 'women\'s, this year', group: 'women' },
  { text: 'last year\'s men\'s', group: 'past' },
  { text: 'the men\'s singles', group: 'men' },
  { text: 'the golf US Open', group: 'golf' },
  { text: 'the doubles', group: 'doubles' },
  { text: 'women\'s tennis', group: 'women' },
  { text: 'the 2019 one', group: 'past' },
]

const GROUP_LABEL = { men: "men's tennis", women: "women's tennis", golf: 'golf', past: 'a past year', doubles: 'doubles' }

export function IntentSimDemo() {
  const [step, setStep] = useState(0) // 0 idle · 1 imagined shown · 2 real shown
  const [revealed, setRevealed] = useState(0)

  useEffect(() => {
    if (step === 0) return
    const total = step === 1 ? IMAGINED.length : REAL.length
    if (revealed >= total) return
    const t = setTimeout(() => setRevealed(r => r + 1), 110)
    return () => clearTimeout(t)
  }, [step, revealed])

  function go(next) { setStep(next); setRevealed(0) }

  const groups = [...new Set(REAL.map(r => r.group))]
  const doneRevealing = step === 1 ? revealed >= IMAGINED.length : step === 2 ? revealed >= REAL.length : false

  return (
    <div className="intent-sim" aria-live="polite">
      <div className="intent-sim__head">
        <span className="intent-sim__kicker">try it · Intent-Sim</span>
        <p className="intent-sim__q">"{QUESTION}"</p>
      </div>

      <div className="intent-sim__steps">
        <button className={`intent-sim__step ${step === 1 ? 'active' : ''}`} onClick={() => go(1)}>
          1 · let the model imagine 10 replies
        </button>
        <button className={`intent-sim__step ${step === 2 ? 'active' : ''}`} onClick={() => go(2)} disabled={step === 0}>
          2 · now ask 10 real people
        </button>
      </div>

      <div className="intent-sim__grid">
        {step === 0 && <p className="intent-sim__empty">start with step 1</p>}
        {step === 1 && IMAGINED.slice(0, revealed).map((t, i) => (
          <span key={i} className="intent-sim__reply intent-sim__reply--men">{t}</span>
        ))}
        {step === 2 && REAL.slice(0, revealed).map((r, i) => (
          <span key={i} className={`intent-sim__reply intent-sim__reply--${r.group}`}>{r.text}</span>
        ))}
      </div>

      <div className={`intent-sim__verdict ${doneRevealing ? 'show' : ''}`}>
        {step === 1 && (
          <>
            <span className="intent-sim__meter"><span style={{ width: '100%' }} className="intent-sim__meter-fill intent-sim__meter-fill--men" /></span>
            <p><b>1 meaning, 10 / 10 agree.</b> the model is sure, so it answers without asking.</p>
          </>
        )}
        {step === 2 && (
          <>
            <span className="intent-sim__meter">
              {groups.map(g => (
                <span
                  key={g}
                  className={`intent-sim__meter-fill intent-sim__meter-fill--${g}`}
                  style={{ width: `${(REAL.filter(r => r.group === g).length / REAL.length) * 100}%` }}
                  title={GROUP_LABEL[g]}
                />
              ))}
            </span>
            <p><b>{groups.length} meanings.</b> real people disagree, so it should have asked. from the outside, step 1 looked fine.</p>
          </>
        )}
      </div>

      {step === 2 && doneRevealing && (
        <button className="intent-sim__replay" onClick={() => go(1)}>replay ↺</button>
      )}
    </div>
  )
}
