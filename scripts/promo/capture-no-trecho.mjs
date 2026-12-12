/**
 * Prints do No Trecho para o vídeo de prévia do site.
 *
 *   1. Em ../TM-TRANSPORTADORA-FRONT: NEXT_PUBLIC_USE_MOCKS=true npm run dev -- --port 4187
 *   2. Aqui: node scripts/promo/capture-no-trecho.mjs
 *
 * Só dados demo dos mocks (admin@demo.tm), nunca produção nem staging.
 * O nome da conta no cabeçalho vira "Transportadora Demo" antes do print.
 * Saída: scripts/promo/shots/*.jpg (usadas por scripts/promo/no-trecho.html).
 */
import { createRequire } from "node:module"
import { spawn } from "node:child_process"
import { mkdir } from "node:fs/promises"
import path from "node:path"
import { chromium } from "playwright"

const require = createRequire(import.meta.url)
const ffmpegPath = require("ffmpeg-static")

const root = path.resolve(import.meta.dirname, "..", "..")
const origin = process.env.NO_TRECHO_ORIGIN || "http://localhost:4187"
const rawDir = path.join(root, "scripts", ".recordings", "no-trecho-shots")
const outDir = path.join(root, "scripts", "promo", "shots")

const DEMO_EMAIL = "admin@demo.tm"
const DEMO_PASSWORD = "demo1234"

const pages = [
  { name: "inicio", path: "/dashboard/home", ready: "Precisa de você" },
  { name: "monitoramento", path: "/dashboard", ready: "Caminhões e viagens agora" },
  { name: "fretes", path: "/dashboard/fretes?competencia=2026-05", ready: "OF-2026-0001" },
  { name: "frota", path: "/dashboard/frota?competencia=2026-05", ready: "ABC1D23" },
  { name: "financeiro", path: "/dashboard/financeiro?competencia=2026-05", ready: "A lançar neste mês" },
  { name: "frete", path: "/dashboard/fretes/frt-1", ready: "OF-2026-0001", fullPage: true },
]

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "ignore" })
    child.on("error", reject)
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${command} saiu com ${code}`))))
  })
}

async function clean(page) {
  await page.evaluate(() => {
    document.querySelectorAll("nextjs-portal, [data-nextjs-dev-overlay], [data-sonner-toaster]").forEach((n) => n.remove())
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeValue?.includes("TSV Transportes")) {
        node.nodeValue = node.nodeValue.replaceAll("TSV Transportes", "Transportadora Demo")
      }
    }
  })
}

async function login(page) {
  await page.goto(origin, { waitUntil: "domcontentloaded" })
  const identifier = page.locator("#login-identifier")
  const password = page.locator("#login-password")
  // O campo fica readonly até o foco; no dev a hidratação pode demorar.
  for (let i = 0; i < 60; i += 1) {
    await identifier.click()
    if (await identifier.isEditable()) break
    await page.waitForTimeout(1000)
  }
  await identifier.fill(DEMO_EMAIL)
  await password.click()
  await password.fill(DEMO_PASSWORD)
  await page.getByRole("button", { name: "Entrar" }).click()
  await page.waitForURL("**/dashboard/**", { timeout: 60_000 })
}

async function main() {
  await mkdir(rawDir, { recursive: true })
  await mkdir(outDir, { recursive: true })
  const browser = await chromium.launch()
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      locale: "pt-BR",
      colorScheme: "light",
      timezoneId: "America/Sao_Paulo",
    })
    await context.addInitScript(() => {
      try {
        localStorage.setItem("theme", "light")
      } catch {
        // sem storage antes do documento
      }
      const style = document.createElement("style")
      style.textContent = `
        html { scrollbar-width: none; }
        ::-webkit-scrollbar { display: none; }
        nextjs-portal, [data-nextjs-dev-overlay] { display: none !important; }
      `
      document.documentElement.appendChild(style)
    })
    const page = await context.newPage()
    await login(page)

    for (const shot of pages) {
      await page.goto(`${origin}${shot.path}`, { waitUntil: "domcontentloaded" })
      await page.getByText(shot.ready).first().waitFor({ timeout: 60_000 })
      await page.waitForTimeout(3500)
      await clean(page)
      const raw = path.join(rawDir, `${shot.name}.png`)
      await page.screenshot({ path: raw, fullPage: Boolean(shot.fullPage), animations: "disabled" })
      await run(ffmpegPath, ["-y", "-i", raw, "-vf", "scale=1600:-2", "-q:v", "3", path.join(outDir, `${shot.name}.jpg`)])
      console.log(`[capture] ${shot.name}`)
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
