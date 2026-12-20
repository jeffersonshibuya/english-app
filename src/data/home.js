// Real-life missions: use English at home. A parent confirms, and the child earns points.
export const HOME_MISSIONS = [
  ['🔴', 'Ache 3 coisas vermelhas em casa e diga em inglês: "It is red!"'],
  ['🐶', 'Diga o nome de 5 animais em inglês para alguém da família.'],
  ['🔢', 'Conte de 1 a 20 em inglês, sem olhar.'],
  ['🥣', 'No café da manhã, diga o que você está comendo: "I am eating ..."'],
  ['👋', 'Cumprimente todo mundo da casa hoje em inglês: "Good morning!"'],
  ['🛏️', 'Mostre 5 coisas do seu quarto e diga o nome em inglês.'],
  ['👕', 'Diga em inglês a roupa que você está usando: "I am wearing ..."'],
  ['🌦️', 'Olhe pela janela e diga como está o tempo: "It is sunny!"'],
  ['👨‍👩‍👧', 'Apresente sua família em inglês: "This is my mother..."'],
  ['🎨', 'Faça um desenho e escreva 3 palavras em inglês nele.'],
  ['🍎', 'Na cozinha, diga o nome de 5 comidas em inglês.'],
  ['🧑‍🏫', 'Ensine 3 palavras em inglês para alguém da família.'],
  ['📝', 'Escreva num papel 5 palavras em inglês que você aprendeu.'],
  ['🗣️', 'Faça 2 perguntas em inglês para alguém: "What is your name?"'],
  ['😀', 'Diga em inglês como você está se sentindo hoje: "I am happy!"'],
  ['🦶', 'Toque e diga 6 partes do corpo em inglês: head, eyes...'],
  ['⏰', 'Conte sua rotina em inglês: "I wake up, I brush my teeth..."'],
  ['🙏', 'Use "please" e "thank you" o dia todo hoje.'],
  ['🎤', 'Cante uma música em inglês para a família.'],
  ['📅', 'Diga os dias da semana em inglês, na ordem.'],
]

// Same mission all day for each child, a different one tomorrow.
// list: the missions of the level being played (level.homeMissions), or these general ones.
export function homeMission(profileId, day, list = HOME_MISSIONS) {
  let h = 0
  for (const c of `${profileId}${day}`) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return list[h % list.length]
}
