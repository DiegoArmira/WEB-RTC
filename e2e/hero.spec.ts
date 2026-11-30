import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdirSync } from 'node:fs'

const button = (n: number) => new RegExp(`Mostrar imagen ${n}:`)
test('R02/R03 responsive menu, Escape, destinations and CTA focus', async ({ page }, info) => {
  await page.goto('/')
  const mobile = info.project.name === 'mobile'
  const toggle = page.getByRole('button', { name: 'Menú', exact: true })
  if (mobile) {
    await expect(toggle).toBeVisible()
    await expect(page.getByRole('navigation')).toBeHidden()
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Escape')
    await expect(toggle).toBeFocused()
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
  } else {
    await expect(toggle).toBeHidden()
  }
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  for (const [name, href] of [['Inicio','#presentacion'], ['Servicios','#servicios'], ['Portafolio','#experiencia'], ['Capacidades','#capacidades']]) {
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href)
  }
  await nav.getByRole('link', { name: 'Servicios', exact: true }).click()
  await expect(page.locator('#servicios')).toBeFocused()
  await expect(page).toHaveURL(/#servicios$/)
  if (mobile) await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.goto('/')
  await page.getByRole('link', { name: /Conozca nuestro trabajo/ }).click()
  await expect(page.locator('#experiencia')).toBeFocused()
  await page.goto('/')
  await page.getByRole('link', { name: 'Nuestros servicios', exact: true }).click()
  await expect(page.locator('#servicios')).toBeFocused()
})
test('R05/R07 four real images, controls, keyboard, swipe and persistent pause', async ({ page }) => {
  await page.goto('/')
  const region = page.getByRole('region', { name: 'Imágenes del trabajo de RTC' })
  await expect(region.locator('.hero-slide')).toHaveCount(4)
  for (let n = 1; n <= 4; n++) {
    await page.getByRole('button', { name: button(n) }).click()
    await expect(page.getByRole('button', { name: button(n) })).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => region.locator('.is-active img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    if (n === 1) await expect(page.getByText('Imagen ilustrativa', { exact: true })).toBeVisible()
    else await expect(page.getByText('Imagen ilustrativa', { exact: true })).toHaveCount(0)
  }
  await page.getByRole('button', { name: 'Imagen siguiente', exact: true }).click()
  await expect(page.getByRole('button', { name: button(1) })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('button', { name: button(4) })).toHaveAttribute('aria-pressed', 'true')
  await region.dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: 280, clientY: 100 }] })
  await region.dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: 60, clientY: 104 }] })
  await expect(page.getByRole('button', { name: button(1) })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: 'Reanudar carrusel', exact: true })).toBeVisible()
})
test('R06/R07 browser clock, explicit pause/resume and changing reduced motion', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  await page.clock.runFor(7000)
  await expect(page.getByRole('button', { name: button(2) })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Pausar carrusel', exact: true }).click()
  await page.clock.runFor(14000)
  await expect(page.getByRole('button', { name: button(2) })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Reanudar carrusel', exact: true }).click()
  await page.clock.runFor(7000)
  await expect(page.getByRole('button', { name: button(3) })).toHaveAttribute('aria-pressed', 'true')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.getByRole('button', { name: /Movimiento reducido/ })).toBeDisabled()
  await page.clock.runFor(14000)
  await expect(page.getByRole('button', { name: button(3) })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.hero-slide').first()).toHaveCSS('transition-duration', '0s')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.getByRole('button', { name: 'Reanudar carrusel', exact: true })).toBeVisible()
})
test('R08 narrow layouts and 200 percent desktop equivalent keep navigation and controls usable', async ({ page }) => {
  for (const width of [320, 390, 720, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('button', { name: button(4) }).scrollIntoViewIfNeeded()
    await expect(page.getByRole('button', { name: button(4) })).toBeInViewport()
    await expect(page.locator('.rtc-capability-strip li')).toHaveCount(4)
    const columns = await page.locator('.rtc-capability-strip').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
    expect(columns).toBe(width <= 700 ? 2 : 4)
  }
})
test('R01/R08/R09 private QA evidence at exact approved sizes and all image states', async ({ page }, info) => {
  const mobile = info.project.name === 'mobile'
  const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }
  const prefix = mobile ? 'mobile-390x844' : 'desktop-1440x900'
  const directory = '.spec002-private/evidence'
  mkdirSync(directory, { recursive: true })
  await page.setViewportSize(size)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await expect.poll(() => page.locator('.hero-slide.is-active img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await page.screenshot({ scale: 'css', path: `${directory}/${prefix}-closed.png` })
  if (mobile) {
    await page.getByRole('button', { name: 'Menú', exact: true }).click()
    await page.screenshot({ scale: 'css', path: `${directory}/${prefix}-menu-open.png` })
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.keyboard.press('Escape')
  }
  for (let n = 1; n <= 4; n++) {
    await page.getByRole('button', { name: button(n) }).click()
    await expect.poll(() => page.locator('.hero-slide.is-active img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ scale: 'css', path: `${directory}/${prefix}-slide-${n}.png`, fullPage: false })
    await page.locator('#presentacion').screenshot({ scale: 'css', path: `${directory}/${prefix}-opening-${n}.png` })
    expect((await new AxeBuilder({ page }).include('#presentacion').analyze()).violations).toEqual([])
  }
})
