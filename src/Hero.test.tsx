import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'

let reduced = false
let listener: ((event: { matches: boolean }) => void) | undefined
beforeEach(() => {
  reduced = false
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    matches: reduced, addEventListener: (_: string, fn: typeof listener) => { listener = fn },
    removeEventListener: vi.fn(),
  })))
})
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); listener = undefined })
const indicator = (n: number) => screen.getByRole('button', { name: new RegExp(`Mostrar imagen ${n}:`) })
const advance = (ms = 7000) => act(() => { vi.advanceTimersByTime(ms) })

test('R04/R05/R09 keeps fixed copy, four traced images and explicit illustration label', () => {
  const { container } = render(<App />)
  expect(screen.getByRole('link', { name: /Conozca nuestro trabajo/ })).toHaveAttribute('href', '#experiencia')
  expect(screen.getByRole('link', { name: 'Nuestros servicios' })).toHaveAttribute('href', '#servicios')
  expect(screen.getByText('Imagen ilustrativa')).toBeInTheDocument()
  const images = container.querySelectorAll<HTMLImageElement>('.hero-slide img')
  expect(images).toHaveLength(4)
  expect(images[0]).toHaveAttribute('loading', 'eager')
  expect(images[0]).toHaveAttribute('fetchpriority', 'high')
  expect(images[1]).toHaveAttribute('loading', 'lazy')
  expect(container.textContent).toContain('Su experiencia integra investigación social')
})
test('R06 advances at 7 seconds, wraps, and leaves text fixed', () => {
  render(<App />)
  advance(6999)
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  advance(1)
  expect(indicator(2)).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Evidencia para decisiones que fortalecen el desarrollo.')
  expect(screen.queryByText('Imagen ilustrativa')).not.toBeInTheDocument()
  advance(21000)
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
})
test('R07 focus pauses persistently until explicit resume', () => {
  render(<App />)
  fireEvent.focus(indicator(1))
  advance(14000)
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.blur(indicator(1))
  advance()
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'Reanudar carrusel' }))
  advance()
  expect(indicator(2)).toHaveAttribute('aria-pressed', 'true')
})
test('R07 selection, previous, next and pointer pause persist', () => {
  render(<App />)
  fireEvent.click(indicator(4))
  advance()
  expect(indicator(4)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'Imagen siguiente' }))
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'Imagen anterior' }))
  expect(indicator(4)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'Reanudar carrusel' }))
  fireEvent.pointerEnter(screen.getByRole('region', { name: 'Imágenes del trabajo de RTC' }))
  advance()
  expect(indicator(4)).toHaveAttribute('aria-pressed', 'true')
})
test('R07 reduced motion suppresses autoplay initially and when changed', () => {
  reduced = true
  render(<App />)
  advance(21000)
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: /Movimiento reducido/ })).toBeDisabled()
  act(() => listener?.({ matches: false }))
  advance()
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'Reanudar carrusel' }))
  advance()
  expect(indicator(2)).toHaveAttribute('aria-pressed', 'true')
  act(() => listener?.({ matches: true }))
  advance()
  expect(indicator(2)).toHaveAttribute('aria-pressed', 'true')
})
test('R07 keyboard and horizontal swipe select images without autoplay', () => {
  render(<App />)
  const carousel = screen.getByRole('region', { name: 'Imágenes del trabajo de RTC' })
  fireEvent.keyDown(indicator(1), { key: 'ArrowLeft' })
  expect(indicator(4)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.touchStart(carousel, { touches: [{ clientX: 280, clientY: 100 }] })
  fireEvent.touchEnd(carousel, { changedTouches: [{ clientX: 60, clientY: 105 }] })
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
  advance()
  expect(indicator(1)).toHaveAttribute('aria-pressed', 'true')
})
test('R06 cleans timers on unmount', () => {
  const { unmount } = render(<App />)
  expect(vi.getTimerCount()).toBe(1)
  unmount()
  expect(vi.getTimerCount()).toBe(0)
})
