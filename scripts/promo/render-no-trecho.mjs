/**
 * Renderiza scripts/promo/no-trecho.html (GSAP) em vídeo para a seção Projetos.
 *
 *   node scripts/promo/render-no-trecho.mjs
 *
 * Quadro a quadro (timeline pausada + seek), sem depender do tempo real,
 * então o resultado é igual em qualquer máquina.
 * Saída: public/projects/no-trecho.{webm,mp4,webp,avif}, cada vídeo < 5 MB.
 */
import { spawn } from "node:child_process"
import { createRequire } from "node:module"
import { mkdir, rm, stat } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "playwright"

const require = createRequire(import.meta.url)
const ffmpegPath = require("ffmpeg-static")

const root = path.resolve(import.meta.dirname, "..", "..")
const html = path.join(root, "scripts", "promo", "no-trecho.html")
const outDir = path.join(root, "public", "projects")
const workDir = path.join(root, "scripts", ".recordings", "no-trecho-frames")
const FPS = 30
const POSTER_AT = 7.9
const FIVE_MB = 5 * 1024 * 1024

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, ["-hide_banner", "-loglevel", "error", ...args], { stdio: "inherit" })
    child.on("error", reject)
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg saiu com ${code}`))))
  })
}

async function size(file) {
  try {
    return (await stat(file)).size
  } catch {
    return 0
  }
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`

async function renderFrames() {
  await rm(workDir, { recursive: true, force: true })
  await mkdir(workDir, { recursive: true })
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
    await page.goto(`${pathToFileURL(html).href}?autoplay=0`, { waitUntil: "load" })
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})))
    })
    const duration = await page.evaluate(() => window.__duration)
    const total = Math.round(duration * FPS)
    const stage = page.locator("#stage")
    for (let i = 0; i < total; i += 1) {
      await page.evaluate((t) => { window.__tl.seek(t, false) }, i / FPS)
      const name = String(i).padStart(4, "0")
      await stage.screenshot({ path: path.join(workDir, `${name}.png`) })
      if (i % 60 === 0) console.log(`[render] quadro ${i}/${total}`)
    }
    await page.evaluate((t) => { window.__tl.seek(t, false) }, POSTER_AT)
    await stage.screenshot({ path: path.join(workDir, "poster.png") })
  } finally {
    await browser.close()
  }
}

async function encode() {
  const input = ["-y", "-framerate", String(FPS), "-i", path.join(workDir, "%04d.png")]
  const webm = path.join(outDir, "no-trecho.webm")
  const mp4 = path.join(outDir, "no-trecho.mp4")

  for (const crf of [34, 38, 42]) {
    await run([...input, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", String(crf), "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", "-pix_fmt", "yuv420p", "-an", webm])
    if ((await size(webm)) <= FIVE_MB) break
  }
  for (const crf of [23, 26, 29]) {
    await run([...input, "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4])
    if ((await size(mp4)) <= FIVE_MB) break
  }

  const poster = path.join(workDir, "poster.png")
  await run(["-y", "-i", poster, "-c:v", "libwebp", "-quality", "84", path.join(outDir, "no-trecho.webp")])
  try {
    await run(["-y", "-i", poster, "-c:v", "libaom-av1", "-still-picture", "1", "-crf", "30", path.join(outDir, "no-trecho.avif")])
  } catch (error) {
    console.log(`[render] AVIF não saiu (${error.message}); o WebP cobre o poster.`)
  }

  for (const ext of ["webm", "mp4", "webp", "avif"]) {
    const file = path.join(outDir, `no-trecho.${ext}`)
    const bytes = await size(file)
    console.log(`[render] no-trecho.${ext} ${mb(bytes)}${bytes > FIVE_MB ? " (acima de 5 MB!)" : ""}`)
  }
}

await mkdir(outDir, { recursive: true })
await renderFrames()
await encode()
