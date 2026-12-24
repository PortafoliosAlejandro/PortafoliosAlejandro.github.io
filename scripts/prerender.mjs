/**
 * Escribe el HTML final de cada página después de compilar:
 * - dist/index.html con el contenido del portafolio (buscadores y primera pintura).
 * - dist/404.html con la página "no encontrada", que GitHub Pages sirve en rutas inexistentes.
 */
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const slot = '<div id="root"></div>'
if (!template.includes(slot)) throw new Error('No se encontró el contenedor #root en dist/index.html')

const page = (html, url) => html.replace(slot, () => `<div id="root">${render(url)}</div>`)

writeFileSync('dist/index.html', page(template, '/'))

const notFound = template
  .replace(/<title>.*?<\/title>/s, '<title>Página no encontrada | Alejandro García</title>')
  .replace('content="index, follow"', 'content="noindex"')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<script type="application\/ld\+json">.*?<\/script>/s, '')
writeFileSync('dist/404.html', page(notFound, '/404'))

rmSync('dist-ssr', { recursive: true })
console.log('HTML generado: index.html y 404.html')
