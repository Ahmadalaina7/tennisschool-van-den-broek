// Kopieert de build naar public_html/, de map die Plesk serveert.
// Zo staat er in de repo altijd een kant-en-klare site: een git-deploy op Plesk
// levert daarmee meteen een werkende site, zonder Node of build op de server.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const source = `${root}dist/client`
const target = `${root}public_html`

if (!existsSync(`${source}/index.html`)) {
  console.error('dist/client ontbreekt. Draai eerst: npm run build')
  process.exit(1)
}

rmSync(target, { recursive: true, force: true })
mkdirSync(target, { recursive: true })
cpSync(source, target, { recursive: true })

// Bestanden die alleen voor de Sites-uploader bedoeld zijn, horen hier niet.
rmSync(`${target}/.assetsignore`, { force: true })

// De Apache-configuratie meeleveren: zonder dit bestand geeft een verversing op
// /aanbod een 404 en kan de server .js verkeerd aanbieden.
cpSync(`${root}deploy/plesk/.htaccess`, `${target}/.htaccess`)

// De twee formulieren hebben op Plesk geen Worker: die lopen via PHP. De
// inzendingen zelf (api/data) ontstaan op de server en staan niet in de repo.
cpSync(`${root}deploy/plesk/api`, `${target}/api`, { recursive: true })

console.log('public_html/ bijgewerkt voor Plesk')
