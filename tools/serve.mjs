// Static server for built decks: dist/lesson-01/, dist/lesson-02/, ...
// Serves http://localhost:3030/lesson-NN/ and falls back to that lesson's
// index.html for deep links like /lesson-02/7 (Slidev SPA routing).
import { createServer } from 'node:http'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist')
const port = Number(process.env.PORT || 3030)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}

function send(res, file) {
  const type = types[extname(file)] || 'application/octet-stream'
  res.writeHead(200, { 'content-type': type, 'cache-control': 'no-cache' })
  res.end(readFileSync(file))
}

function listing(res) {
  const lessons = readdirSync(root, { withFileTypes: true })
    .filter(d => d.isDirectory() && /^lesson-\d+$/.test(d.name) && existsSync(join(root, d.name, 'index.html')))
    .map(d => d.name)
    .sort()
  const items = lessons.map(l => `<li><a href="/${l}/">${l}</a></li>`).join('')
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(`<!doctype html><meta charset="utf-8"><title>Презентации уроков</title><h1>Презентации уроков</h1><ul>${items}</ul>`)
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  if (pathname === '/') return existsSync(join(root, 'index.html')) ? send(res, join(root, 'index.html')) : listing(res)

  const path = normalize(join(root, decodeURIComponent(pathname)))
  if (!path.startsWith(root)) { res.writeHead(403); return res.end() }

  if (existsSync(path) && statSync(path).isFile()) return send(res, path)
  if (existsSync(path) && statSync(path).isDirectory()) {
    const index = join(path, 'index.html')
    if (existsSync(index)) return send(res, index)
  }

  // SPA fallback: /lesson-02/7 -> dist/lesson-02/index.html
  const lesson = pathname.match(/^\/(lesson-\d+)(\/|$)/)
  if (lesson) {
    const index = join(root, lesson[1], 'index.html')
    if (existsSync(index)) return send(res, index)
  }

  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
  res.end('Not found')
}).listen(port, '127.0.0.1', () => console.log(`serving ${root} at http://localhost:${port}/`))
