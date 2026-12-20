// Free audio, no paid service: you put MP3 files in public/audio/ and this script links them to the game.
//
//   npm run audio:list   -> writes audio-list.csv with every word/sentence and the file name it expects
//   npm run audio        -> scans public/audio/, writes public/audio/manifest.json and lists what is missing
//
// File names: the text in lowercase, without accents, spaces and punctuation turned into "-".
//   "cat" -> cat.mp3      "The cat is sleeping" -> the-cat-is-sleeping.mp3
// MP3 plays everywhere (including iPad/iPhone). Anything without a file uses the browser's voice.
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { ALL_SPEECH } from '../src/data/levels/index.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'audio')
export const slug = (t) =>
  t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const texts = [...new Set(ALL_SPEECH)].sort((a, b) => a.length - b.length || a.localeCompare(b))

if (process.argv.includes('--list')) {
  const csv = ['texto,arquivo,tipo', ...texts.map((t) => `"${t.replace(/"/g, '""')}",${slug(t)}.mp3,${t.includes(' ') ? 'frase' : 'palavra'}`)]
  await writeFile(path.join(root, 'audio-list.csv'), csv.join('\n') + '\n')
  console.log(`audio-list.csv: ${texts.length} textos`)
  process.exit(0)
}

await mkdir(outDir, { recursive: true })
const have = new Set((await readdir(outDir)).filter((f) => f.endsWith('.mp3')))
const files = {}
const missing = []
for (const t of texts) {
  const f = `${slug(t)}.mp3`
  if (have.has(f)) files[t] = f
  else missing.push(t)
}
await writeFile(path.join(outDir, 'manifest.json'), JSON.stringify({ files }, null, 1))
console.log(`${Object.keys(files).length} de ${texts.length} textos com áudio. Manifesto: public/audio/manifest.json`)
if (missing.length) console.log(`Sem áudio (usam a voz do navegador): ${missing.length}\n  ` + missing.slice(0, 30).join('\n  ') + (missing.length > 30 ? '\n  ...' : ''))
