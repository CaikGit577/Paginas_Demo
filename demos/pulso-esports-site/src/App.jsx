import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassButton } from './components/liquid-glass/glass-button.tsx'
import ArenaScene from './ArenaScene.jsx'

const modes = [
  {
    id: 'fps',
    filter: 'FPS',
    title: 'FPS táctico',
    short: 'Lectura, calma y comunicación bajo presión.',
    detail: 'Para quienes disfrutan coordinar cada ronda, revisar decisiones y construir sinergia.',
    icon: 'target',
    color: 'mint',
  },
  {
    id: 'moba',
    filter: 'MOBA',
    title: 'MOBA',
    short: 'Estrategia colectiva, visión y ejecución.',
    detail: 'Para convertir la teoría del mapa en decisiones que se toman en equipo.',
    icon: 'orbit',
    color: 'violet',
  },
  {
    id: 'fgc',
    filter: 'FGC',
    title: 'Juegos de lucha',
    short: 'Duelo, disciplina y aprendizaje constante.',
    detail: 'Para practicar fundamentos, compartir matchups y crecer partida a partida.',
    icon: 'spark',
    color: 'orange',
  },
  {
    id: 'social',
    filter: 'Social',
    title: 'Juego social',
    short: 'El plan: buena compañía y una partida más.',
    detail: 'Para descubrir títulos, armar party y hacer del lobby un punto de encuentro.',
    icon: 'people',
    color: 'blue',
  },
]

const filters = ['Todos', 'FPS', 'MOBA', 'FGC', 'Social']
const interests = [
  { value: 'competir', label: 'Competir', note: 'Quiero jugar en equipo' },
  { value: 'crear', label: 'Crear', note: 'Quiero sumar ideas y contenido' },
  { value: 'colaborar', label: 'Colaborar', note: 'Quiero apoyar el proyecto' },
]
const games = ['FPS táctico', 'MOBA', 'Juegos de lucha', 'Juego social', 'Otro / por descubrir']

function Glyph({ name, className = '' }) {
  const shapes = {
    target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.2" /><path d="M12 1.8v3M22.2 12h-3M12 22.2v-3M1.8 12h3" /></>,
    orbit: <><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-36 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(36 12 12)" /><circle cx="12" cy="12" r="1.7" /></>,
    spark: <><path d="m13.2 2-8 11h6l-.5 9 8.1-12h-6.1l.5-8Z" /></>,
    people: <><path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" /><circle cx="10" cy="8" r="3.5" /><path d="M17 4.8a3.6 3.6 0 0 1 0 6.9M20 20v-1.5a3.5 3.5 0 0 0-2.6-3.4" /></>,
    arrow: <><path d="M4 12h15M13 5l7 7-7 7" /></>,
    moon: <><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" /><path d="M17.5 4v3M16 5.5h3" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>,
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="PULSO, volver al inicio">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-word">PULSO<span className="brand-slash">//</span></span>
    </a>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('pulso-theme') || 'dark' } catch { return 'dark' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [interest, setInterest] = useState('competir')
  const [game, setGame] = useState('FPS táctico')
  const [application, setApplication] = useState(null)
  const [copyMessage, setCopyMessage] = useState('')
  const dialogRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0b10' : '#f1f2ec')
    try { localStorage.setItem('pulso-theme', theme) } catch { /* The theme still works for this visit. */ }
  }, [theme])

  const visibleModes = useMemo(
    () => activeFilter === 'Todos' ? modes : modes.filter((mode) => mode.filter === activeFilter),
    [activeFilter],
  )

  function openJoin(nextInterest = 'competir', nextGame) {
    setInterest(nextInterest)
    if (nextGame) setGame(nextGame)
    setApplication(null)
    setCopyMessage('')
    dialogRef.current?.showModal()
  }

  function createMessage(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const tag = String(data.get('tag') || '').trim()
    const nextInterest = String(data.get('interest') || 'competir')
    const nextGame = String(data.get('game') || 'Otro / por descubrir')
    setInterest(nextInterest)
    setGame(nextGame)
    setApplication({
      tag,
      interest: interests.find((item) => item.value === nextInterest)?.label || 'Competir',
      game: nextGame,
    })
    setCopyMessage('')
  }

  const preparedMessage = application
    ? `Hola, soy ${application.tag}. Me interesa sumarme a PULSO para ${application.interest.toLowerCase()}. Mi juego principal es ${application.game}. ¿Cuál sería el siguiente paso?`
    : ''

  async function copyPreparedMessage() {
    try {
      await navigator.clipboard.writeText(preparedMessage)
      setCopyMessage('Mensaje copiado. Ya puedes compartirlo desde tu canal habitual.')
    } catch {
      messageRef.current?.focus()
      messageRef.current?.select()
      setCopyMessage('Seleccionamos el texto: cópialo con Ctrl+C o ⌘C.')
    }
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <Glyph name={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav id="main-navigation" className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Navegación principal">
            <a href="#modos" onClick={closeMenu}>Modos</a>
            <a href="#filosofia" onClick={closeMenu}>Filosofía</a>
            <a href="#comunidad" onClick={closeMenu}>Comunidad</a>
          </nav>
          <div className="header-actions">
            <button className="theme-toggle" type="button" aria-label={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`} aria-pressed={theme === 'light'} onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}>
              <Glyph name={theme === 'dark' ? 'sun' : 'moon'} />
              <span>{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
            </button>
            <GlassButton size="md" material="tinted" className="site-glass site-glass--nav" onClick={() => openJoin()}>
              Súmate <Glyph name="arrow" />
            </GlassButton>
          </div>
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true" />
          <ArenaScene theme={theme} />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> COMUNIDAD · COMPETENCIA · CULTURA</p>
              <h1 id="hero-title">Los grandes plays <span>no se hacen</span> a solas.</h1>
              <p className="hero-lede">PULSO es para quienes quieren competir con intención, aprender de cada ronda y encontrar a su siguiente squad.</p>
              <div className="hero-actions">
                <GlassButton size="lg" material="tinted" className="site-glass site-glass--primary" onClick={() => document.querySelector('#modos')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explora el club <Glyph name="arrow" />
                </GlassButton>
                <GlassButton size="lg" material="clear" tint={0.18} className="site-glass site-glass--secondary" onClick={() => openJoin()}>
                  Encuentra tu squad
                </GlassButton>
              </div>
              <div className="hero-proof" aria-label="Lo que encontrarás en PULSO">
                <span>UNA PARTIDA</span><i aria-hidden="true" /><span>MUCHAS FORMAS DE JUGAR</span><i aria-hidden="true" /><span>UN MISMO EQUIPO</span>
              </div>
            </div>
            <div className="hero-side-note" aria-hidden="true"><span>01</span><span className="side-note-line" /><span>PLAY TOGETHER</span></div>
            <a className="scroll-cue" href="#modos"><span className="scroll-cue-line" /> Desliza para explorar</a>
          </div>
          <div className="hero-index" aria-hidden="true">P / 001</div>
        </section>

        <section className="modes-section section-pad" id="modos" aria-labelledby="modes-title">
          <div className="page-width">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow eyebrow--muted"><span>01</span> ELIGE TU LOBBY</p>
                <h2 id="modes-title">¿Cómo te gusta <em>jugar?</em></h2>
                <p className="section-intro">Un mismo club. Diferentes estilos, objetivos y maneras de hacer equipo.</p>
              </div>
              <div className="filter-control" role="group" aria-label="Filtrar modos de juego">
                {filters.map((filter) => (
                  <button key={filter} className={`filter-chip${activeFilter === filter ? ' is-active' : ''}`} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
                ))}
              </div>
            </div>

            <div className="mode-grid" aria-live="polite" aria-relevant="additions removals">
              {visibleModes.map((mode, index) => (
                <article className={`mode-card mode-card--${mode.color}`} key={mode.id} style={{ '--card-index': index }}>
                  <div className="mode-card-top">
                    <span className="mode-number">{String(modes.indexOf(mode) + 1).padStart(2, '0')} / 04</span>
                    <span className="mode-icon"><Glyph name={mode.icon} /></span>
                  </div>
                  <div className="mode-card-content">
                    <p className="mode-type">{mode.filter} <span aria-hidden="true">/</span> RUTA DE JUEGO</p>
                    <h3>{mode.title}</h3>
                    <p className="mode-short">{mode.short}</p>
                    <p className="mode-detail">{mode.detail}</p>
                  </div>
                  <button className="text-link" type="button" onClick={() => openJoin('competir', mode.title)}>
                    Explorar esta ruta <Glyph name="arrow" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto-section section-pad" id="filosofia" aria-labelledby="manifesto-title">
          <div className="manifesto-glow" aria-hidden="true" />
          <div className="page-width manifesto-layout">
            <div className="manifesto-copy">
              <p className="eyebrow eyebrow--muted"><span>02</span> MÁS QUE EL MARCADOR</p>
              <h2 id="manifesto-title">Subir de nivel <span>también es</span> hacerlo en equipo.</h2>
              <p>La competencia es el punto de encuentro. Lo que construimos entre rondas es lo que nos hace volver.</p>
              <a className="manifesto-link" href="#comunidad">Conoce la idea <Glyph name="arrow" /></a>
            </div>
            <div className="values-list">
              <article className="value-row"><span className="value-number">01</span><div><h3>Practicar con intención</h3><p>Revisar, aprender y regresar con una idea más clara.</p></div><span className="value-mark" aria-hidden="true">↗</span></article>
              <article className="value-row"><span className="value-number">02</span><div><h3>Compartir el conocimiento</h3><p>Una buena jugada también vale cuando alguien más aprende de ella.</p></div><span className="value-mark" aria-hidden="true">↗</span></article>
              <article className="value-row"><span className="value-number">03</span><div><h3>Cuidar la comunidad</h3><p>La mejor escuadra se reconoce por cómo juega y cómo convive.</p></div><span className="value-mark" aria-hidden="true">↗</span></article>
            </div>
          </div>
          <div className="manifesto-orbit" aria-hidden="true"><span>P</span><i /><i /><i /></div>
        </section>

        <section className="community-section section-pad" id="comunidad" aria-labelledby="community-title">
          <div className="community-orbit" aria-hidden="true"><span className="orbit-word">SQUAD UP · PLAY MORE ·</span><i /><i /><i /></div>
          <div className="page-width community-layout">
            <div className="community-index"><span>03</span><span className="community-index-line" /><span>COMUNIDAD</span></div>
            <div className="community-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> SIGUIENTE PARTIDA: CONTIGO</p>
              <h2 id="community-title">Tu lugar en la party <em>empieza aquí.</em></h2>
              <p>Cuéntanos qué te mueve: competir, crear o aportar. Prepara tu presentación y llévala a tu canal habitual.</p>
              <GlassButton size="lg" material="tinted" className="site-glass site-glass--primary" onClick={() => openJoin()}>
                Preparar mi mensaje <Glyph name="arrow" />
              </GlassButton>
              <p className="community-note">Tu texto se prepara aquí; tú decides dónde compartirlo.</p>
            </div>
            <div className="community-stamp" aria-hidden="true"><span>PULSO</span><b>01</b><span>PLAY AS ONE</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <Brand />
          <p>Juega en equipo. Crece a tu ritmo.</p>
          <a href="#inicio" className="back-top">Volver arriba <span aria-hidden="true">↑</span></a>
          <span className="copyright">© {new Date().getFullYear()} PULSO</span>
        </div>
      </footer>

      <dialog ref={dialogRef} className="join-dialog" aria-labelledby="join-title" onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close() }}>
        <div className="dialog-content">
          <div className="dialog-topline"><span className="eyebrow eyebrow--muted"><span>PLAYER CARD</span> · PULSO / 01</span><button className="dialog-close" type="button" aria-label="Cerrar" onClick={() => dialogRef.current?.close()}><Glyph name="close" /></button></div>
          {!application ? (
            <>
              <h2 id="join-title">Arma tu <em>callout.</em></h2>
              <p className="dialog-lede">Prepara una presentación breve para compartirla cuando encuentres tu lobby.</p>
              <form className="join-form" onSubmit={createMessage}>
                <label className="field-label" htmlFor="player-tag">Tu tag o nombre <span>REQUERIDO</span></label>
                <input id="player-tag" name="tag" className="text-field" type="text" autoComplete="nickname" placeholder="Ej. tu tag de juego" maxLength="32" required />
                <label className="field-label" htmlFor="game-choice">Juego principal</label>
                <select id="game-choice" name="game" className="text-field" value={game} onChange={(event) => setGame(event.target.value)}>
                  {games.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
                <fieldset className="interest-fieldset">
                  <legend className="field-label">¿Qué te gustaría hacer?</legend>
                  <div className="interest-options">
                    {interests.map((item) => (
                      <label className={`interest-option${interest === item.value ? ' is-selected' : ''}`} key={item.value}>
                        <input type="radio" name="interest" value={item.value} checked={interest === item.value} onChange={() => setInterest(item.value)} />
                        <span className="interest-option-title">{item.label}</span><span className="interest-option-note">{item.note}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <GlassButton size="lg" material="tinted" className="site-glass site-glass--primary site-glass--full" type="submit">
                  Generar mi mensaje <Glyph name="arrow" />
                </GlassButton>
              </form>
            </>
          ) : (
            <div className="prepared-state">
              <span className="prepared-icon" aria-hidden="true"><Glyph name="spark" /></span>
              <h2 id="join-title">Listo, <em>{application.tag}.</em></h2>
              <p className="dialog-lede">Tu presentación para la ruta <strong>{application.game}</strong> ya está preparada.</p>
              <label className="field-label" htmlFor="prepared-message">TU MENSAJE</label>
              <textarea ref={messageRef} id="prepared-message" className="message-field" value={preparedMessage} readOnly rows="4" />
              <GlassButton size="lg" material="tinted" className="site-glass site-glass--primary site-glass--full" onClick={copyPreparedMessage}>
                <Glyph name="copy" /> Copiar mensaje
              </GlassButton>
              <p className="copy-status" role="status" aria-live="polite">{copyMessage || 'El mensaje no se envía automáticamente; compártelo desde el canal que prefieras.'}</p>
              <button className="edit-message" type="button" onClick={() => { setApplication(null); setCopyMessage('') }}>Editar mi presentación</button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  )
}
