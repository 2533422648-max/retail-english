import { readdirSync, statSync, writeFileSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

const root = dirname(fileURLToPath(import.meta.url))
const BASE = "/retail-english/yiju/"
const outDir = resolve(root, "../yiju")

function walk(dir, prefix, files) {
  for (const name of readdirSync(dir)) {
    if (name === "sw.js") continue
    const path = resolve(dir, name)
    if (statSync(path).isDirectory()) walk(path, `${prefix}${name}/`, files)
    else files.push(`${BASE}${prefix}${name}`)
  }
}

function serviceWorker() {
  return {
    name: "yiju-service-worker",
    apply: "build",
    closeBundle() {
      const files = []
      walk(outDir, "", files)
      const assets = [BASE, ...files.filter((file) => file !== BASE)]
      const unique = [...new Set(assets)]
      const source = `/* Generated at build time. Caches this app for offline practice. */
const CACHE = ${JSON.stringify(`yiju-${Date.now()}`)}
const SCOPE = ${JSON.stringify(BASE)}
const ASSETS = ${JSON.stringify(unique)}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return
  const url = new URL(event.request.url)
  if (!url.pathname.startsWith(SCOPE)) return
  event.respondWith(
    (async () => {
      const cached = await caches.match(event.request)
      if (cached) return cached
      try {
        return await fetch(event.request)
      } catch (error) {
        if (event.request.mode === "navigate") {
          const fallback = (await caches.match(SCOPE + "index.html")) || (await caches.match(SCOPE))
          if (fallback) return fallback
        }
        throw error
      }
    })(),
  )
})
`
      writeFileSync(resolve(outDir, "sw.js"), source)
    },
  }
}

export default defineConfig({
  base: BASE,
  build: {
    outDir,
    emptyOutDir: true,
    assetsDir: "assets",
  },
  plugins: [serviceWorker()],
})
