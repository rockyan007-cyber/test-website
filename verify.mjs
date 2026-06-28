// verify.mjs — verifies CybercoreBackground renders and animates behind the hero
import puppeteer from 'puppeteer'

const URL = process.argv[2] || 'http://localhost:3002'

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })

const resp = await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 })
console.log('HTTP status:', resp.status())

// Wait for client-side hydration + beam generation (useEffect) + some animation time
await new Promise((r) => setTimeout(r, 3500))

const report = await page.evaluate(() => {
  const scene = document.querySelector('.scene')
  const beams = document.querySelectorAll('.light-beam')
  const primary = document.querySelectorAll('.light-beam.primary')
  const secondary = document.querySelectorAll('.light-beam.secondary')
  let sample = null
  if (beams[0]) {
    const cs = getComputedStyle(beams[0])
    sample = {
      animationName: cs.animationName,
      animationDuration: cs.animationDuration,
      opacity: cs.opacity,
      height: cs.height,
    }
  }
  const hero = document.querySelector('section.relative.overflow-hidden')
  const heroText = document.querySelector('h1')
  return {
    scenePresent: !!scene,
    scenePosition: scene ? getComputedStyle(scene).position : null,
    beamCount: beams.length,
    primaryCount: primary.length,
    secondaryCount: secondary.length,
    sample,
    heroPresent: !!hero,
    heroOverflow: hero ? getComputedStyle(hero).overflow : null,
    heroText: heroText ? heroText.textContent.trim().slice(0, 40) : null,
  }
})

console.log('--- Cybercore verification ---')
console.log(JSON.stringify(report, null, 2))

await page.screenshot({
  path: 'temporary screenshots/hero-viewport.png',
  fullPage: false,
})
console.log('Hero viewport screenshot saved: temporary screenshots/hero-viewport.png')

await browser.close()