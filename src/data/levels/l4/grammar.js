// Level 4 "Montar frases" ladder: the past simple, step by step, up to linked sentences.
import { B, C } from '../kit.js'

export const GRAMMAR = [
  {
    id: 'l4g1',
    title: 'Was / Were',
    icon: '🕰️',
    build: [
      B('I was at the museum yesterday.', 'Eu estava no museu ontem.', '🏛️'),
      B('My friends were at the beach last weekend.', 'Meus amigos estavam na praia no fim de semana passado.', '🏖️'),
      B("The movie wasn't long, but it was very funny.", 'O filme não era longo, mas era muito engraçado.', '🎬'),
      B('Were you tired after the soccer game?', 'Você estava cansado depois do jogo de futebol?', '⚽'),
      B("We weren't at home because we were at Grandma's house.", 'Nós não estávamos em casa porque estávamos na casa da vovó.', '👵'),
      B('Was the water cold? Yes, it was.', 'A água estava fria? Sim, estava.', '🥶'),
    ],
    choose: [
      C('My dad ___ a teacher when he was young.', 'was', ['was', 'were', 'is'], 'Meu pai era professor quando era jovem.', '🧑‍🏫'),
      C('The cookies ___ delicious yesterday.', 'were', ['was', 'were', 'are'], 'Os biscoitos estavam deliciosos ontem.', '🍪'),
      C('___ Lily at school last Monday?', 'Was', ['Was', 'Were', 'Did'], 'A Lily estava na escola na segunda passada?', '🏫'),
      C("They ___ scared because the dog was friendly.", "weren't", ["wasn't", "weren't", "didn't"], 'Eles não ficaram com medo porque o cachorro era bonzinho.', '🐶'),
    ],
  },
  {
    id: 'l4g2',
    title: 'Verbos regulares: -ed',
    icon: '✅',
    build: [
      B('We played soccer in the park yesterday.', 'Nós jogamos futebol no parque ontem.', '⚽'),
      B('My mom cooked pasta for dinner last night.', 'Minha mãe fez macarrão no jantar ontem à noite.', '🍝'),
      B('The bus stopped in front of the school.', 'O ônibus parou na frente da escola.', '🚌'),
      B('Ben studied English for two hours.', 'O Ben estudou inglês por duas horas.', '📚'),
      B('I watched a movie and laughed a lot.', 'Eu assisti a um filme e ri muito.', '🎬'),
      B('Lily carried the heavy box to her room.', 'A Lily carregou a caixa pesada para o quarto dela.', '📦'),
    ],
    choose: [
      C('Yesterday I ___ my grandma on the phone.', 'called', ['call', 'called', 'calls'], 'Ontem eu liguei para a minha avó.', '📞'),
      C('My sister ___ to fly the kite.', 'tried', ['tryed', 'tried', 'try'], 'Minha irmã tentou soltar a pipa.', '🪁'),
      C('He ___ the ball and it went very far.', 'kicked', ['kick', 'kicked', 'kicking'], 'Ele chutou a bola e ela foi muito longe.', '⚽'),
      C('We ___ around the lake last Saturday.', 'jogged', ['joged', 'jogged', 'jog'], 'Nós corremos em volta do lago no sábado passado.', '🏃'),
    ],
  },
  {
    id: 'l4g3',
    title: 'Verbos irregulares',
    icon: '⚡',
    build: [
      B('We went to the zoo last Sunday.', 'Nós fomos ao zoológico no domingo passado.', '🦁'),
      B('I saw a big turtle at the beach.', 'Eu vi uma tartaruga grande na praia.', '🐢'),
      B('Dad bought ice cream for everybody.', 'O papai comprou sorvete para todo mundo.', '🍦'),
      B('Lily wrote a letter to her best friend.', 'A Lily escreveu uma carta para a melhor amiga dela.', '✉️'),
      B('Ben ate three pancakes for breakfast this morning.', 'O Ben comeu três panquecas no café da manhã hoje.', '🥞'),
      B('My aunt came to our house two days ago.', 'Minha tia veio à nossa casa dois dias atrás.', '🏠'),
    ],
    choose: [
      C('Last summer we ___ to the mountains.', 'went', ['goed', 'went', 'go'], 'No verão passado nós fomos para as montanhas.', '⛰️'),
      C('I ___ my keys under the sofa.', 'found', ['finded', 'found', 'find'], 'Eu achei minhas chaves embaixo do sofá.', '🔑'),
      C('She ___ a beautiful picture of a horse.', 'drew', ['drawed', 'drew', 'draw'], 'Ela desenhou uma figura linda de um cavalo.', '🐴'),
      C('We ___ a great time at the party.', 'had', ['haved', 'had', 'have'], 'Nós nos divertimos muito na festa.', '🎉'),
    ],
  },
  {
    id: 'l4g4',
    title: "Didn't + verbo",
    icon: '🚫',
    build: [
      B("I didn't go to school yesterday.", 'Eu não fui à escola ontem.', '🏫'),
      B("She didn't eat the broccoli at lunch.", 'Ela não comeu o brócolis no almoço.', '🥦'),
      B("We didn't see the movie because it was late.", 'Nós não vimos o filme porque estava tarde.', '🎬'),
      B("Ben didn't bring his umbrella, so he got wet.", 'O Ben não trouxe o guarda-chuva, então ele se molhou.', '☔'),
      B("They didn't win, but they played very well.", 'Eles não ganharam, mas jogaram muito bem.', '🏆'),
      B("My dad didn't watch TV last night.", 'Meu pai não assistiu TV ontem à noite.', '📺'),
    ],
    choose: [
      C("I didn't ___ my homework last night.", 'do', ['do', 'did', 'done'], 'Eu não fiz minha lição de casa ontem à noite.', '📓'),
      C('Yesterday Lily ___ go to the park.', "didn't", ["didn't", "doesn't", "wasn't"], 'Ontem a Lily não foi ao parque.', '🌳'),
      C("We didn't ___ the bus this morning.", 'take', ['take', 'took', 'taked'], 'Nós não pegamos o ônibus hoje de manhã.', '🚌'),
      C("He didn't ___ the answer, so he asked the teacher.", 'know', ['know', 'knew', 'knows'], 'Ele não sabia a resposta, então perguntou à professora.', '❓'),
    ],
  },
  {
    id: 'l4g5',
    title: 'Did...? Perguntas no passado',
    icon: '❓',
    build: [
      B('Did you have fun at the party?', 'Você se divertiu na festa?', '🎉'),
      B('Yes, I did.', 'Sim, me diverti.', '👍'),
      B('Did your brother play video games yesterday?', 'O seu irmão jogou videogame ontem?', '🎮'),
      B('What did you eat for lunch today?', 'O que você comeu no almoço hoje?', '🍱'),
      B('Where did you go last weekend?', 'Aonde você foi no fim de semana passado?', '🗺️'),
      B('Who did you see at the museum?', 'Quem você viu no museu?', '🏛️'),
    ],
    choose: [
      C('___ you visit your grandma last Sunday?', 'Did', ['Did', 'Were', 'Do'], 'Você visitou a sua avó no domingo passado?', '👵'),
      C('Did she ___ the bus to school?', 'take', ['take', 'took', 'takes'], 'Ela pegou o ônibus para a escola?', '🚌'),
      C('What did you ___ at the zoo?', 'see', ['see', 'saw', 'seen'], 'O que você viu no zoológico?', '🦒'),
      C('Did they win the game? No, they ___.', "didn't", ["didn't", "weren't", "don't"], 'Eles ganharam o jogo? Não, não ganharam.', '🏆'),
    ],
  },
  {
    id: 'l4g6',
    title: 'and · but · because · so · then',
    icon: '🔗',
    build: [
      B('I was hungry, so I made a sandwich.', 'Eu estava com fome, então fiz um sanduíche.', '🥪'),
      B('We stayed home because it was very cold.', 'Nós ficamos em casa porque estava muito frio.', '🥶'),
      B('Ben likes cats, but his sister likes dogs.', 'O Ben gosta de gatos, mas a irmã dele gosta de cachorros.', '🐱'),
      B('First we went to the park, then we ate pizza.', 'Primeiro fomos ao parque, depois comemos pizza.', '🍕'),
      B('After that, we watched a movie and went to bed.', 'Depois disso, assistimos a um filme e fomos dormir.', '🛏️'),
      B("Lily ran fast, but she didn't win the race.", 'A Lily correu rápido, mas não ganhou a corrida.', '🏃‍♀️'),
    ],
    choose: [
      C('I was tired, ___ I went to bed early.', 'so', ['so', 'because', 'but'], 'Eu estava cansado, então fui dormir cedo.', '😴'),
      C('He was happy ___ he got a new bike.', 'because', ['because', 'so', 'but'], 'Ele estava feliz porque ganhou uma bicicleta nova.', '🚲'),
      C('We wanted to swim, ___ the pool was closed.', 'but', ['but', 'so', 'because'], 'Nós queríamos nadar, mas a piscina estava fechada.', '🏊'),
      C('First we brushed our teeth, ___ we read a story.', 'then', ['then', 'because', 'but'], 'Primeiro escovamos os dentes, depois lemos uma história.', '📖'),
    ],
  },
]
