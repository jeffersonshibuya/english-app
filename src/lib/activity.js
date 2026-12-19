// What each child did, day by day, for the parents' weekly report.
// Stored in profile.activity under `${day}:${deviceId}`, so two devices playing on the same day
// never overwrite each other (each device only writes its own key). Synced as a 'map' field.
//   { ms, ok: { skill: n }, no: { skill: n }, words: [key], done: n }
import { today } from './storage.js'
import { deviceId } from './sync.js'

export const KEEP_DAYS = 70
export const SKILLS = {
  listening: { label: 'Escuta', icon: '👂', tip: 'Escuta mais fraca: jogue os desafios de ouvir (Diálogos, Ouça e escolha, Ditado) com o som alto.' },
  writing: { label: 'Escrita', icon: '✍️', tip: 'Escrita mais fraca: jogue Soletração, Complete a palavra e Ache o erro, digitando com calma.' },
  vocabulary: { label: 'Vocabulário', icon: '📚', tip: 'Vocabulário mais fraco: jogue Memória, Caça-palavras e explore os ambientes nomeando os objetos.' },
  grammar: { label: 'Frases', icon: '🧩', tip: 'Frases mais fracas: jogue Montar frases e complete as lacunas; leia a frase em voz alta no final.' },
  speaking: { label: 'Fala', icon: '🎤', tip: 'Fala mais fraca: jogue Fale em inglês e repita as palavras junto com o áudio.' },
  other: { label: 'Outros', icon: '⭐', tip: 'Continue jogando a missão do dia para equilibrar tudo.' },
}

// Challenge kind → skill. Known kinds first, then name patterns, so new games are counted too.
const KNOWN = {
  listen: 'listening', dictation: 'listening', phonics: 'listening',
  type: 'writing', tiles: 'writing', complete: 'writing', fix: 'writing', crossword: 'writing',
  memory: 'vocabulary', wordsearch: 'vocabulary', storyread: 'vocabulary', storyq: 'vocabulary',
  sentence: 'grammar', gap: 'grammar', verb: 'grammar',
  say: 'speaking',
}
const PATTERNS = [
  [/listen|dialog|dictat|phonic|audio|hear|ouv/i, 'listening'],
  [/spell|bee|type|tile|complete|fix|cross|write|escr/i, 'writing'],
  [/say|speak|mic|fala/i, 'speaking'],
  [/sentence|gap|verb|gramm|order|build|frase/i, 'grammar'],
  [/memory|search|story|scene|room|3d|race|drag|word|vocab|match|name|explor/i, 'vocabulary'],
]
export function skillOf(kind = '') {
  if (KNOWN[kind]) return KNOWN[kind]
  return PATTERNS.find(([re]) => re.test(kind))?.[1] ?? 'other'
}

const dayKey = (day = today()) => `${day}:${deviceId()}`
const blankDay = () => ({ ms: 0, ok: {}, no: {}, words: [], done: 0 })

// Returns the profile with today's record (this device) changed by fn; old days are dropped.
function edit(profile, fn, day = today()) {
  const key = dayKey(day)
  const all = { ...(profile.activity ?? {}) }
  const cut = today(new Date(Date.now() - KEEP_DAYS * 864e5))
  for (const k of Object.keys(all)) if (k.slice(0, 10) < cut) delete all[k]
  const cur = all[key] ?? blankDay()
  all[key] = fn({ ...cur, ok: { ...cur.ok }, no: { ...cur.no }, words: [...(cur.words ?? [])] })
  return { ...profile, activity: all }
}

// One answer. word: the word/sentence key (null for whole mini-games). A word counts as new
// the first time it is answered right and was never right before (not in review, not in earlier days).
export function recordAnswer(profile, kind, word, ok) {
  const skill = skillOf(kind)
  const knownBefore = (w) => profile.srs?.[w] || Object.values(profile.activity ?? {}).some((d) => d.words?.includes(w))
  return edit(profile, (d) => {
    d[ok ? 'ok' : 'no'][skill] = (d[ok ? 'ok' : 'no'][skill] ?? 0) + 1
    if (ok && word && typeof word === 'string' && word.length <= 40 && !word.includes(' ') && !knownBefore(word)) d.words = [...d.words, word].slice(-60)
    return d
  })
}
export const recordDone = (profile) => edit(profile, (d) => ({ ...d, done: d.done + 1 }))
export const recordTime = (profile, ms) => (ms > 0 ? edit(profile, (d) => ({ ...d, ms: d.ms + Math.round(ms) })) : profile)

// ---- Report ----
const dayOf = (k) => k.slice(0, 10)
export function lastDays(n, end = new Date()) {
  return Array.from({ length: n }, (_, i) => today(new Date(end.getTime() - (n - 1 - i) * 864e5)))
}

// Sum of all devices for a set of days.
function sum(profile, days) {
  const set = new Set(days)
  const out = { ms: 0, ok: {}, no: {}, words: [], done: 0, days: new Set() }
  for (const [k, d] of Object.entries(profile.activity ?? {})) {
    if (!set.has(dayOf(k))) continue
    out.ms += d.ms ?? 0
    out.done += d.done ?? 0
    for (const [s, n] of Object.entries(d.ok ?? {})) out.ok[s] = (out.ok[s] ?? 0) + n
    for (const [s, n] of Object.entries(d.no ?? {})) out.no[s] = (out.no[s] ?? 0) + n
    out.words.push(...(d.words ?? []))
    if ((d.ms ?? 0) > 0 || Object.keys(d.ok ?? {}).length || Object.keys(d.no ?? {}).length) out.days.add(dayOf(k))
  }
  out.words = [...new Set(out.words)]
  return out
}

export function weekReport(profile, now = new Date()) {
  const week = lastDays(7, now)
  const prev = lastDays(7, new Date(now.getTime() - 7 * 864e5))
  const w = sum(profile, week)
  const p = sum(profile, prev)
  const skills = Object.keys(SKILLS)
    .map((s) => {
      const ok = w.ok[s] ?? 0
      const no = w.no[s] ?? 0
      return { skill: s, ...SKILLS[s], ok, total: ok + no, pct: ok + no ? Math.round((ok / (ok + no)) * 100) : null }
    })
    .filter((x) => x.total > 0)
  const ranked = skills.filter((x) => x.total >= 3 && x.skill !== 'other').sort((a, b) => a.pct - b.pct)
  return {
    days: week.map((d) => ({ day: d, played: w.days.has(d) })),
    minutes: Math.round(w.ms / 60000),
    prevMinutes: Math.round(p.ms / 60000),
    done: w.done,
    skills,
    words: w.words,
    weakest: ranked.length >= 2 ? ranked[0] : null,
    strongest: ranked.length >= 2 ? ranked[ranked.length - 1] : ranked[0] ?? null,
    empty: !w.ms && !skills.length,
  }
}
