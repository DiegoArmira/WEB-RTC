import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import rtcLogo from './assets/brand/rtc-consultoria.png'
import './Hero.css'

const intro = 'RTC Consultoría acompaña a instituciones públicas, organizaciones y organismos de cooperación en procesos de desarrollo. Su experiencia integra investigación social, diagnósticos, análisis de contexto, levantamiento y sistematización de información cualitativa y cuantitativa, líneas de base, evaluaciones, planificación, monitoreo y fortalecimiento de capacidades.'
const slides = [
  { file: 'hero-01-ilustracion', name: 'Acompañamiento comunitario', alt: 'Ilustración de acompañamiento y diálogo comunitario', width: 1672, height: 941, focus: '70% 50%' },
  { file: 'hero-02-entrevista', name: 'Entrevista', alt: 'Intercambio de información durante una entrevista', width: 1920, height: 1440, focus: '65% 50%' },
  { file: 'hero-03-comunidad', name: 'Actividad comunitaria', alt: 'Participantes en una actividad comunitaria', width: 1920, height: 1440, focus: '65% 55%' },
  { file: 'hero-04-reunion', name: 'Reunión institucional', alt: 'Participantes en una reunión de trabajo institucional', width: 1920, height: 1440, focus: '65% 55%' },
]
const links = [['Inicio', '#presentacion'], ['Servicios', '#servicios'], ['Portafolio', '#experiencia'], ['Capacidades', '#capacidades']]
const capabilities = ['Diagnóstico y análisis', 'Monitoreo y evaluación', 'Fortalecimiento de capacidades', 'Enfoque territorial e inclusión']
const capabilityPaths = [
  'M5 40h38M9 38V26h7v12M21 38V16h7v22M33 38V6h7v32',
  'M24 5 3 16l21 11 21-11L24 5ZM3 25l21 11 21-11M3 34l21 11 21-11',
  'M24 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM10 24a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM38 24a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM13 43v-4a11 11 0 0 1 22 0v4M3 40v-4a7 7 0 0 1 10-6M45 40v-4a7 7 0 0 0-10-6',
  'M24 44S8 27 8 18a16 16 0 0 1 32 0c0 9-16 26-16 26ZM24 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z',
]
const motionQuery = '(prefers-reduced-motion: reduce)'

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(() => window.matchMedia?.(motionQuery).matches ?? false)
  const [playing, setPlaying] = useState(() => !(window.matchMedia?.(motionQuery).matches ?? false))
  const toggleIntent = useRef<boolean | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const pause = () => setPlaying(false)
  const select = (index: number) => { pause(); setActive((index + slides.length) % slides.length) }

  useEffect(() => {
    const media = window.matchMedia?.(motionQuery)
    if (!media) return
    const onChange = (event: MediaQueryListEvent) => { setReduced(event.matches); setPlaying(false) }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  useEffect(() => {
    if (!playing || reduced) return
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 7000)
    return () => window.clearInterval(timer)
  }, [playing, reduced])

  const navigate = (event: MouseEvent<HTMLAnchorElement>) => {
    // Preserve native link behavior for new tabs/modifier clicks.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
    setMenuOpen(false)
    pause()
    const target = document.getElementById(event.currentTarget.hash.slice(1))
    if (target) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
  }

  return <header id="presentacion" className="rtc-opening">
    <div className="rtc-topbar" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
    }}>
      <div className="shell rtc-navigation">
        <img className="rtc-logo" src={rtcLogo} alt="RTC Consultoría, Fortaleciendo el talento humano" width="432" height="206" />
        <a className="rtc-contact" href="#contacto" onClick={navigate}>Ir a contacto <span aria-hidden="true">↗</span></a>
        <button className="rtc-menu-toggle" ref={menuButton} type="button" aria-expanded={menuOpen}
          aria-controls="rtc-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span className="rtc-menu-lines" aria-hidden="true"><i /><i /><i /></span>
          <span>Menú</span>
        </button>
        <nav className={menuOpen ? 'rtc-menu is-open' : 'rtc-menu'} id="rtc-menu" aria-label="Navegación principal">
          {links.map(([label, href]) => <a key={href} href={href} onClick={navigate}>{label}</a>)}
        </nav>
      </div>
    </div>
    <div className="rtc-hero" role="region" aria-roledescription="carrusel" aria-label="Imágenes del trabajo de RTC"
      onFocusCapture={pause} onPointerEnter={pause} onPointerDownCapture={(event) => {
        toggleIntent.current = (event.target as HTMLElement).closest('.rtc-play') ? !playing : null
        pause()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          select(active + (event.key === 'ArrowRight' ? 1 : -1))
        }
      }}
      onTouchStart={(event) => {
        pause()
        if (event.touches.length !== 1) { touch.current = null; return }
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
      }}
      onTouchCancel={() => { touch.current = null }}
      onTouchEnd={(event) => {
        const start = touch.current
        touch.current = null
        if (!start || !event.changedTouches.length) return
        const dx = event.changedTouches[0].clientX - start.x
        const dy = event.changedTouches[0].clientY - start.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(active + (dx < 0 ? 1 : -1))
      }}>
      <div className="rtc-slides">
        {slides.map((slide, index) => <div className={index === active ? 'hero-slide is-active' : 'hero-slide'}
          key={slide.file} aria-hidden={index !== active} role="group" aria-roledescription="diapositiva"
          aria-label={`${index + 1} de 4: ${slide.name}`}>
          <img src={`${import.meta.env.BASE_URL}private-spec002/${slide.file}-1920.webp`}
            srcSet={`${import.meta.env.BASE_URL}private-spec002/${slide.file}-960.webp 960w, ${import.meta.env.BASE_URL}private-spec002/${slide.file}-1920.webp ${slide.width}w`}
            sizes="100vw" width={slide.width} height={slide.height} alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'low'}
            style={{ objectPosition: slide.focus }} />
        </div>)}
      </div>
      <div className="rtc-shade" aria-hidden="true" />
      <div className="shell rtc-hero-content">
        <p className="rtc-eyebrow">Investigación · Evaluación · Fortalecimiento</p>
        <h1><span className="rtc-title-lead">Evidencia para decisiones que </span><em>fortalecen el desarrollo.</em></h1>
        <p className="rtc-summary">Acompañamos a instituciones públicas, organizaciones y cooperación internacional con soluciones basadas en evidencia y con enfoque territorial.</p>
        <p className="rtc-sr-only">{intro}</p>
        <div className="rtc-actions">
          <a className="rtc-primary" href="#experiencia" onClick={navigate}>Conozca nuestro trabajo <span aria-hidden="true">→</span></a>
          <a className="rtc-secondary" href="#servicios" onClick={navigate}>Nuestros servicios</a>
        </div>
        <div className="rtc-controls">
          <button type="button" aria-label="Imagen anterior" onClick={() => select(active - 1)}>‹</button>
          <div className="rtc-indicators" role="group" aria-label="Seleccionar imagen">
            {slides.map((slide, index) => <button type="button" key={slide.file} aria-label={`Mostrar imagen ${index + 1}: ${slide.name}`}
              aria-pressed={index === active} onClick={() => select(index)}><span /></button>)}
          </div>
          <button type="button" aria-label="Imagen siguiente" onClick={() => select(active + 1)}>›</button>
          <button className="rtc-play" type="button" disabled={reduced}
            aria-label={reduced ? 'Movimiento reducido: reproducción automática desactivada' : playing ? 'Pausar carrusel' : 'Reanudar carrusel'}
            onClick={() => { setPlaying(toggleIntent.current ?? !playing); toggleIntent.current = null }}><span aria-hidden="true">{playing && !reduced ? 'Ⅱ' : '▷'}</span></button>
        </div>
        <p className="rtc-slide-status rtc-sr-only" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">{active + 1} de 4: {slides[active].name}</p>
        <div className="rtc-illustration">{active === 0 && <span>Imagen ilustrativa</span>}</div>
      </div>
      <svg className="rtc-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#c9a84c" opacity=".8" d="M0 60 Q280 0 550 60 T1000 50 Q1250 -25 1440 0 V90 H0Z" />
        <path fill="#f7f5ef" d="M0 38 Q150 92 300 56 T600 50 T1000 45 T1440 65 V90 H0Z" />
      </svg>
    </div>
    <ul className="shell rtc-capability-strip" aria-label="Capacidades de RTC">
      {capabilities.map((capability, index) => <li key={capability}><svg viewBox="0 0 48 48" aria-hidden="true"><path d={capabilityPaths[index]} /></svg><span>{capability}</span></li>)}
    </ul>
  </header>
}
