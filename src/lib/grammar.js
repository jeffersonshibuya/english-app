// "Montar frases": each level has a grammar ladder (level.grammar). The child climbs it with the
// stars won in that level: one more step every 12 stars. Rounds mix the two highest open steps.
export function grammarStepFor(steps, stars = 0) {
  return Math.max(1, Math.min(steps.length, 1 + Math.floor(stars / 12)))
}

// A round of n challenges: mostly from the two highest open steps, alternating build and choose.
export function grammarRound(allSteps, stars, n = 8, pickFn = (arr) => arr[Math.floor(Math.random() * arr.length)]) {
  if (!allSteps?.length) return []
  const steps = allSteps.slice(0, grammarStepFor(allSteps, stars))
  const focus = steps.slice(-2)
  const used = new Set()
  const out = []
  for (let i = 0; out.length < n && i < n * 6; i++) {
    const step = i % 4 === 3 ? pickFn(steps) : pickFn(focus)
    const choose = out.length % 3 === 2
    const item = pickFn(choose ? step.choose : step.build)
    const key = choose ? item.text : item.words.join(' ')
    if (used.has(key)) continue
    used.add(key)
    out.push(choose ? { kind: 'gap', item: { ...item, step: step.id } } : { kind: 'build', item: { ...item, step: step.id, stepTitle: step.title } })
  }
  return out
}
