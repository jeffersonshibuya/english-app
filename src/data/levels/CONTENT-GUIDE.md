# Como escrever um nível do English Quest

Cada nível é uma pasta `src/data/levels/lN/` com um `index.js` que exporta o manifesto do nível.
Para o nível entrar no jogo, ele é importado em `src/data/levels/index.js`. Telas e jogos não mudam.

Antes de entregar um nível: `npm run check:content -- LN` tem de terminar com **0 erros**.

## Público

Duas crianças brasileiras de 8 a 11 anos que já fazem inglês na escola. A interface é em português;
o conteúdo é em inglês americano, com tradução em português (`pt`) em tudo. Frases naturais, do dia a dia
de uma criança, sem nada assustador, triste demais ou de marca/personagem com direitos autorais.

## Manifesto (`lN/index.js`)

```js
import { place, sixLessons, w, s, g, B, C, P, Q, O, dialogue, who } from '../kit.js'
export default {
  id: 'L2', order: 2,                 // nunca mudam (vão no save e na nuvem)
  title: 'Aventureiro', badge: '🧭', color: '#2f9e6e', cefr: 'A1',
  goal: 'Falar da rotina e dos gostos com frases de 5 a 7 palavras',   // aparece na tela Níveis
  can: 'I usually play soccer on Saturdays.',                          // exemplo do que a criança vai conseguir dizer
  topics: ['esportes', 'biblioteca', ...],                             // temas em português, curtos
  worlds: [ /* 8 lugares, cada um com place({...}) */ ],
  grammar: [ /* 6 degraus do Montar frases */ ],
  dialogues: [ /* 8 diálogos */ ],
  stories: [ /* 1 historinha por lugar (story.world = id do lugar) */ ],
  homeMissions: [ /* 10 missões em casa: ['emoji', 'texto em português pedindo uma ação em inglês'] */ ],
  difficulty: { },                    // opcional: só se precisar mudar o padrão do nível (ver levels/index.js)
}
```

## Lugares e lições

- **8 lugares por nível**, cada um com **exatamente 6 lições** (a trilha do lugar tem 6 pontos).
- Use `place({ id, place, placeEmoji, title, subtitle, theme, deco, lessons })`.
  - `id` do lugar: `lN-nome` (ex.: `l2-park`). Ids de lição: `lN-nome-1` … `lN-nome-6` (o `sixLessons` já faz assim).
  - `place`: nome em português na trilha ("Parque"). `title`/`subtitle`: tema em inglês / português ("Sports & Games" / "Esportes e Jogos").
  - `theme`: um de `start, forest, home, food, school, day, night, weather, town`. `deco`: 4 emojis do cenário.
- O jeito padrão de escrever as 6 lições é `sixLessons({ id, words1, words2, gaps, sentences, review, verbs })`:
  palavras 1, palavras 2, gramática, soletrando, frases e desafio. Pode escrever uma lição à mão se fizer sentido.
- Por lugar: `words1` e `words2` com **7 a 9 palavras cada**, `gaps` com **8 lacunas**, `sentences` com **8 frases**.
- `review`: palavras de um lugar anterior do mesmo nível, para revisar (o primeiro lugar pode revisar o nível anterior).
- `verbs: true` quando `words1` são verbos com `anim` (vira o desafio de ver a animação e escolher o verbo).

## Formatos (helpers em `kit.js`)

- Palavra: `w('library', 'biblioteca', '📚')`. Verbo com animação: `w('swim', 'nadar', '🏊', { anim: 'swim' })`
  (anims: run, walk, jump, swim, eat, sleep, fly, dance, sing, drink, read, bounce, wiggle, brush, climb).
  - **Um emoji diferente para cada palavra do mesmo pool** (as opções são escolhidas pela figura).
  - Prefira palavras de uma só palavra; o ditado, o soletrar e os jogos de letras só usam palavras simples (só letras, 3+ letras).
  - Pode usar 2 ou 3 palavras quando é o natural ("ice cream", "wake up"), mas a maioria deve ser simples.
- Lacuna: `g('She ___ to school by bus.', 'goes', ['go', 'goes', 'going'], 'Ela vai para a escola de ônibus.', '🚌')`
  — exatamente um `___`, 3 ou 4 opções, a resposta entre elas, opções plausíveis (erros típicos de brasileiro).
- Frase para montar/ditado: `s('I usually play soccer on Saturdays', 'Eu geralmente jogo futebol aos sábados', '⚽', 'run')`
  — **sem ponto final**; pergunta pode terminar em `?` colado na última palavra. O 4º argumento é a animação da cena.
- Degrau do Montar frases: `{ id: 'l2g1', title: 'Do / Does', icon: '❓', build: [B(...) ×6], choose: [C(...) ×4] }`.
  `B('Does she like pizza?', 'Ela gosta de pizza?', '🍕')` (aqui pode ter ponto final). `C` tem o mesmo formato da lacuna.
  Ids de degrau: `lNg1` … `lNg6`.
- Diálogo: `dialogue({ id: 'l2-d-park', title, pt, place: '🌳', a: 'coach', b: 'ben', lines: [['a', 'English', 'Português'], ...], questions: [Q(...)] })`
  — 6 a 10 falas, 3 perguntas. Falantes em `SPEAKERS` (kit.js). Perguntas "Who said ...?" usam `who('coach', 'ben')`.
- Historinha: `{ id: 'l2-s-park', world: 'l2-park', emoji, title, pt, panels: [P('⚽🥅', 'English', 'Português') ×4 a 6], questions: [Q(...) ×3] }`.
  `Q('Where is Ben?', 'Onde está o Ben?', 'at the park', [O('at the park', '🌳'), O('at home', '🏠'), O('at school', '🏫')])`.

## Como a dificuldade sobe

| Nível | Frases | Gramática nova | Vocabulário |
| --- | --- | --- | --- |
| 1 Explorador (Pre-A1) | 3–5 palavras | to be, he/she/my, like, have, can, there is, presente -s | concreto, objetos e animais |
| 2 Aventureiro (A1) | 5–7 palavras | presente completo: do/does, don't/doesn't, perguntas Wh-, advérbios de frequência, preposições, horas | rotina, hobbies, lugares |
| 3 Viajante (A1+) | 6–9 palavras | presente contínuo x simples, want to / like + -ing, comparativos, some/any, Can I...? | viagem, compras, lazer |
| 4 Herói (A2) | 8–12 palavras, 2 frases ligadas | passado: was/were, regulares e irregulares, did/didn't, and/but/because/then | experiências, histórias |
| 5 Mestre (A2+) | parágrafo curto | futuro (going to, will), superlativos, should/must/have to, pronomes objeto | mundo, ciência, planos |

Cada nível **revisa** a gramática dos anteriores nas lacunas e frases (uns 20%), mas o foco é a gramática nova.
Diálogos e historinhas ficam mais longos e com perguntas mais de compreensão (não só "o que é isso?") a cada nível.
