// Checks the content of every level before it goes into the game.
//   npm run check:content          all levels
//   npm run check:content -- L2    only one level (the others are still loaded, to find repeated ids)
// Errors stop the build of a level (exit 1); warnings are things to look at.
import { LEVELS, gapFull } from '../src/data/levels/index.js'
import { LESSON_KINDS, VERB_ANIMS, THEMES } from '../src/data/levels/kit.js'

const only = process.argv.slice(2).find((a) => /^L\d+$/.test(a))
const errors = []
const warns = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)
const warn = (where, msg) => warns.push(`${where}: ${msg}`)
// a picture: an emoji, or a short text shown as a picture ('11', 'Segunda', 'A')
const isEmoji = (e) => typeof e === 'string' && e.trim().length > 0 && e.length <= 16
const single = (x) => /^[a-z]+$/i.test(x.en)

const ids = new Map()
const unique = (kind, id, where) => {
  const k = `${kind}:${id}`
  if (ids.has(k)) err(where, `${kind} id "${id}" repetido (também em ${ids.get(k)})`)
  else ids.set(k, where)
}

function checkWord(it, where) {
  if (!it || typeof it.en !== 'string' || !it.en.trim()) return err(where, `palavra sem "en": ${JSON.stringify(it)}`)
  if (!it.pt) err(where, `"${it.en}" sem tradução (pt)`)
  if (!isEmoji(it.emoji)) err(where, `"${it.en}" sem emoji`)
  if (it.anim && !VERB_ANIMS.includes(it.anim)) err(where, `"${it.en}": anim "${it.anim}" não existe (${VERB_ANIMS.join(', ')})`)
  if (it.en !== it.en.trim() || /\s{2,}/.test(it.en)) err(where, `"${it.en}" com espaços sobrando`)
}
function checkGap(it, where) {
  const t = it?.text ?? ''
  if (t.split('___').length !== 2) return err(where, `lacuna precisa de exatamente um ___: "${t}"`)
  if (!Array.isArray(it.options) || it.options.length < 2 || it.options.length > 4) err(where, `lacuna "${t}" precisa de 2 a 4 opções`)
  else if (!it.options.includes(it.answer)) err(where, `lacuna "${t}": resposta "${it.answer}" não está nas opções`)
  else if (new Set(it.options).size !== it.options.length) err(where, `lacuna "${t}": opções repetidas`)
  if (!it.pt) err(where, `lacuna "${t}" sem tradução`)
  if (!isEmoji(it.emoji)) err(where, `lacuna "${t}" sem emoji`)
}
function checkSentence(it, where) {
  if (!Array.isArray(it?.words) || it.words.length < 2) return err(where, `frase inválida: ${JSON.stringify(it)}`)
  const t = it.words.join(' ')
  if (it.words.some((x) => !x)) err(where, `frase "${t}" com espaço duplo`)
  if (/[.!,;]$/.test(t)) err(where, `frase "${t}": tire a pontuação do fim (só "?" é permitido)`)
  if (it.words.length > 14) warn(where, `frase "${t}" muito longa para montar (${it.words.length} palavras)`)
  if (!it.pt) err(where, `frase "${t}" sem tradução`)
  if (!isEmoji(it.emoji)) err(where, `frase "${t}" sem emoji`)
  if (it.anim && !VERB_ANIMS.includes(it.anim)) err(where, `frase "${t}": anim "${it.anim}" não existe`)
}
function checkQuestion(q, where) {
  if (!q?.q || !q.pt) err(where, `pergunta sem texto ou tradução: ${JSON.stringify(q)}`)
  const opts = q?.options ?? []
  if (opts.length < 2 || opts.length > 4) err(where, `pergunta "${q?.q}" precisa de 2 a 4 opções`)
  if (!opts.some((o) => o.en === q?.answer)) err(where, `pergunta "${q?.q}": resposta "${q?.answer}" não está nas opções`)
  if (opts.some((o) => !isEmoji(o.emoji))) err(where, `pergunta "${q?.q}": opção sem emoji`)
  if (new Set(opts.map((o) => o.en)).size !== opts.length) err(where, `pergunta "${q?.q}": opções repetidas`)
}

const stats = []
for (const lv of LEVELS) {
  const L = lv.id
  unique('level', lv.id, L)
  for (const f of ['id', 'order', 'title', 'badge', 'color', 'cefr', 'goal']) if (lv[f] == null || lv[f] === '') err(L, `campo "${f}" faltando no manifesto`)
  if (!lv.worlds?.length) err(L, 'nível sem lugares (worlds)')
  let lessons = 0
  for (const wd of lv.worlds ?? []) {
    const W = `${L}/${wd.id}`
    unique('world', wd.id, W)
    if (!wd.place || !isEmoji(wd.placeEmoji) || !wd.title || !wd.subtitle) err(W, 'lugar precisa de place, placeEmoji, title e subtitle')
    if (!THEMES.includes(wd.theme)) err(W, `tema "${wd.theme}" não existe (${THEMES.join(', ')})`)
    if (wd.levels?.length !== 6) err(W, `cada lugar tem exatamente 6 lições (tem ${wd.levels?.length})`)
    for (const ls of wd.levels ?? []) {
      lessons++
      const S = `${W}/${ls.id}`
      unique('lesson', ls.id, S)
      if (lv.order > 1 && !ls.id.startsWith(`l${lv.order}-`)) err(S, `id de lição do Nível ${lv.order} deve começar com "l${lv.order}-"`)
      if (!ls.title || !ls.icon) err(S, 'lição sem title ou icon')
      if (!Array.isArray(ls.plan) || ls.plan.length < 6) err(S, 'plan precisa de pelo menos 6 desafios')
      const pool = ls.pool ?? []
      pool.forEach((it) => checkWord(it, S))
      ;(ls.review ?? []).forEach((it) => checkWord(it, S))
      ;(ls.gaps ?? []).forEach((it) => checkGap(it, S))
      ;(ls.sentences ?? []).forEach((it) => checkSentence(it, S))
      if (pool.length < 4) err(S, `pool precisa de pelo menos 4 palavras (tem ${pool.length})`)
      const emojis = pool.map((x) => x.emoji)
      const dupE = emojis.filter((e, i) => emojis.indexOf(e) !== i)
      if (dupE.length) warn(S, `emojis repetidos no pool (as opções ficam confusas): ${[...new Set(dupE)].join(' ')}`)
      for (const k of ls.plan ?? []) {
        if (!LESSON_KINDS.includes(k)) err(S, `desafio "${k}" não existe (${LESSON_KINDS.join(', ')})`)
        if (k === 'gap' && !ls.gaps?.length) err(S, 'plan tem "gap" mas a lição não tem gaps')
        if ((k === 'sentence' || k === 'dictation') && !ls.sentences?.length) err(S, `plan tem "${k}" mas a lição não tem sentences`)
        if (k === 'verb' && !pool.some((x) => x.anim)) err(S, 'plan tem "verb" mas nenhuma palavra do pool tem anim')
        if (['tiles', 'complete', 'fix', 'memory', 'wordsearch', 'crossword'].includes(k) && pool.filter((x) => single(x) && x.en.length >= 3).length < 3) warn(S, `"${k}" precisa de palavras simples (uma palavra, 3+ letras); vai cair para "listen"`)
      }
    }
  }
  const worldIds = new Set((lv.worlds ?? []).map((wd) => wd.id))
  for (const st of lv.grammar ?? []) {
    const G = `${L}/grammar/${st.id}`
    unique('grammar', st.id, G)
    if (!st.title || !st.icon) err(G, 'degrau sem title ou icon')
    if ((st.build ?? []).length < 4) err(G, 'degrau precisa de pelo menos 4 frases para montar (build)')
    if ((st.choose ?? []).length < 3) err(G, 'degrau precisa de pelo menos 3 escolhas (choose)')
    ;(st.build ?? []).forEach((b) => (!b.words?.length || !b.pt || !isEmoji(b.emoji)) && err(G, `frase de montar inválida: ${JSON.stringify(b)}`))
    ;(st.choose ?? []).forEach((c) => checkGap(c, G))
  }
  for (const d of lv.dialogues ?? []) {
    const D = `${L}/dialogue/${d.id}`
    unique('dialogue', d.id, D)
    if (!d.title || !d.pt || !isEmoji(d.place) || !d.a?.name || !d.b?.name) err(D, 'diálogo precisa de title, pt, place (emoji) e dois falantes')
    if ((d.lines ?? []).length < 4) err(D, 'diálogo precisa de pelo menos 4 falas')
    ;(d.lines ?? []).forEach((l) => (!['a', 'b'].includes(l.s) || !l.en || !l.pt) && err(D, `fala inválida: ${JSON.stringify(l)}`))
    if ((d.questions ?? []).length < 2) err(D, 'diálogo precisa de pelo menos 2 perguntas')
    ;(d.questions ?? []).forEach((q) => checkQuestion(q, D))
  }
  for (const st of lv.stories ?? []) {
    const T = `${L}/story/${st.id}`
    unique('story', st.id, T)
    if (!worldIds.has(st.world)) err(T, `história aponta para o lugar "${st.world}", que não existe neste nível`)
    if (!st.title || !st.pt || !isEmoji(st.emoji)) err(T, 'história precisa de title, pt e emoji')
    if ((st.panels ?? []).length < 3) err(T, 'história precisa de pelo menos 3 quadros')
    ;(st.panels ?? []).forEach((p) => (!p.en || !p.pt || !isEmoji(p.emoji)) && err(T, `quadro inválido: ${JSON.stringify(p)}`))
    if ((st.questions ?? []).length < 2) err(T, 'história precisa de pelo menos 2 perguntas')
    ;(st.questions ?? []).forEach((q) => checkQuestion(q, T))
  }
  stats.push({ level: L, title: lv.title, places: lv.worlds?.length ?? 0, lessons, grammar: lv.grammar?.length ?? 0, dialogues: lv.dialogues?.length ?? 0, stories: lv.stories?.length ?? 0 })
}

// pt meaning differs for the same English word in two levels: fine, but worth a look
const seenWord = new Map()
for (const lv of LEVELS) for (const wd of lv.worlds) for (const ls of wd.levels) for (const it of ls.pool ?? []) {
  const prev = seenWord.get(it.en)
  if (prev && prev.emoji !== it.emoji && prev.level !== lv.id) warn(`${lv.id}/${ls.id}`, `"${it.en}" já existe em ${prev.level} com outro emoji (${prev.emoji} x ${it.emoji})`)
  if (!prev) seenWord.set(it.en, { emoji: it.emoji, level: lv.id })
}

const mine = (m) => !only || m.startsWith(only + '/') || m.startsWith(only + ':')
const E = errors.filter(mine)
const Wn = warns.filter(mine)
console.table(stats.filter((s) => !only || s.level === only))
Wn.forEach((m) => console.log('  aviso:', m))
E.forEach((m) => console.log('  ERRO:', m))
console.log(`${E.length} erro(s), ${Wn.length} aviso(s)`)
process.exit(E.length ? 1 : 0)
