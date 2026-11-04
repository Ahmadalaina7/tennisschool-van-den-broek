// Haalt bestanden uit de build die de Sites-uploader weigert (verborgen
// bestanden en source maps), zodat `deploy.json` direct naar dist/ kan wijzen.
// De Vite-plugin kopieert ook .dev.vars mee; die hoort nooit in een upload.
import { readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') && name !== '.assetsignore') {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (name.endsWith('.map')) {
      rmSync(path, { force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(fileURLToPath(new URL('../dist/', import.meta.url)))
