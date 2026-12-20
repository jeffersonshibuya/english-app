// Level 4 · Herói (A2): the 8 places of the journey.
// Grammar focus: past simple (was/were, regular -ed with its spelling, common irregular verbs,
// did/didn't questions and negatives), time expressions (yesterday, last week, two days ago)
// and connectors (and, but, because, so, then, first, after that). Sentences of 8 to 12 words.
// About 1 in 5 gaps/sentences reviews earlier levels (present simple, can, there is/are, Wh-).
import { place, sixLessons, w, s, g } from '../kit.js'

// Level 2 beach verbs to review in the first place (same pictures as in Level 2).
const L2_BEACH_VERBS = [
  w('surf', 'surfar', '🏄', { anim: 'swim' }), w('dive', 'mergulhar', '🤿', { anim: 'swim' }),
  w('build', 'construir', '🧱', { anim: 'climb' }), w('relax', 'relaxar', '😎', { anim: 'sleep' }),
  w('sail', 'velejar', '⛵', { anim: 'wiggle' }), w('collect', 'colecionar / juntar', '🧺', { anim: 'walk' }),
]

/* ---------- 1. Beach vacation: irregular past (went, swam, ate), yesterday / last / ago ---------- */
const BEACH_PAST = [
  w('went', 'foi / fomos (go)', '🚶', { anim: 'walk' }), w('swam', 'nadou (swim)', '🏊‍♀️', { anim: 'swim' }),
  w('ate', 'comeu (eat)', '🍉', { anim: 'eat' }), w('drank', 'bebeu (drink)', '🧃', { anim: 'drink' }),
  w('ran', 'correu (run)', '🏃‍♀️', { anim: 'run' }), w('slept', 'dormiu (sleep)', '😴', { anim: 'sleep' }),
  w('sang', 'cantou (sing)', '🎤', { anim: 'sing' }), w('danced', 'dançou (dance)', '💃', { anim: 'dance' }),
  w('jumped', 'pulou (jump)', '🤸', { anim: 'jump' }),
]
const VACATION = [
  w('vacation', 'férias', '🏝️'), w('ocean', 'oceano / mar', '🌊'), w('sand', 'areia', '🏖️'), w('coconut', 'coco', '🥥'),
  w('sandcastle', 'castelo de areia', '🏰'), w('seagull', 'gaivota', '🐦'), w('boat', 'barco', '🚤'), w('dolphin', 'golfinho', '🐬'),
]
const BEACH_GAPS = [
  g('Last summer we ___ to the beach with our cousins.', 'went', ['go', 'went', 'goed'], 'No verão passado nós fomos à praia com nossos primos.', '🏖️🚗'),
  g('Yesterday Lily ___ in the ocean for an hour.', 'swam', ['swim', 'swam', 'swimmed'], 'Ontem a Lily nadou no mar por uma hora.', '🏊‍♀️🌊'),
  g('We ___ coconut water because it was very hot.', 'drank', ['drink', 'drank', 'drinked'], 'Nós bebemos água de coco porque estava muito quente.', '🥥☀️'),
  g('My brother ___ a huge sandcastle near the water.', 'made', ['make', 'made', 'maked'], 'Meu irmão fez um castelo de areia enorme perto da água.', '🏰'),
  g('At night, we ___ and sang songs on the sand.', 'danced', ['dance', 'danced', 'dancing'], 'À noite, nós dançamos e cantamos músicas na areia.', '💃🎶'),
  g('Two days ___, we saw dolphins from the boat.', 'ago', ['ago', 'last', 'yesterday'], 'Dois dias atrás, nós vimos golfinhos do barco.', '🐬🚤'),
  g('___ week my family went on vacation.', 'Last', ['Last', 'Ago', 'Yesterday'], 'Na semana passada minha família saiu de férias.', '📅🏝️'),
  g("I love the beach, but my dad ___ like the sun.", "doesn't", ["don't", "doesn't", "isn't"], 'Eu amo a praia, mas meu pai não gosta do sol.', '😎☀️'),
]
const BEACH_SENT = [
  s('Last summer we went to the beach with our cousins', 'No verão passado nós fomos à praia com nossos primos', '🏖️', 'walk'),
  s('Yesterday I swam in the ocean with my dad', 'Ontem eu nadei no mar com meu pai', '🌊', 'swim'),
  s('We ate fish and drank coconut water for lunch', 'Nós comemos peixe e bebemos água de coco no almoço', '🥥', 'eat'),
  s('My sister jumped over the waves and laughed a lot', 'Minha irmã pulou as ondas e riu muito', '🤸', 'jump'),
  s('We watched the sunset because it was very beautiful', 'Nós vimos o pôr do sol porque estava muito bonito', '🌅', 'bounce'),
  s('The kids ran on the sand and made a sandcastle', 'As crianças correram na areia e fizeram um castelo de areia', '🏰', 'run'),
  s('I was very tired so I slept in the car', 'Eu estava muito cansado, então dormi no carro', '😴', 'sleep'),
  s('Do you like the beach or the pool?', 'Você gosta da praia ou da piscina?', '🏊', 'swim'),
]
const WORLD_BEACH = place({
  id: 'l4-beach', place: 'Férias na praia', placeEmoji: '🏝️', title: 'Beach Vacation', subtitle: 'Férias na Praia',
  theme: 'day', deco: ['🌴', '🌊', '🐚', '☀️'],
  lessons: sixLessons({
    id: 'l4-beach', words1: BEACH_PAST, words2: VACATION, gaps: BEACH_GAPS, sentences: BEACH_SENT, review: L2_BEACH_VERBS, verbs: true,
    titles: { w1: 'O que eu fiz', w2: 'Nas férias', gr: 'Passado irregular' }, icons: { w1: '🏊‍♀️', w2: '🏝️' },
  }),
})

/* ---------- 2. Museum: was / were, wasn't / weren't, Was...? Were...? ---------- */
const MUSEUM = [
  w('museum', 'museu', '🏛️'), w('dinosaur', 'dinossauro', '🦖'), w('fossil', 'fóssil', '🪨'), w('statue', 'estátua', '🗿'),
  w('painting', 'quadro (pintura)', '🖼️'), w('jewel', 'joia', '💎'), w('vase', 'vaso', '🏺'), w('artist', 'artista', '👩‍🎨'),
]
const DESCRIBE = [
  w('huge', 'enorme', '🦣'), w('tiny', 'pequenininho', '🐜'), w('ancient', 'antigo', '📜'), w('famous', 'famoso', '⭐'),
  w('beautiful', 'lindo', '🌸'), w('wonderful', 'maravilhoso', '🤩'), w('curious', 'curioso', '🧐'), w('excited', 'animado', '🥳'),
]
const MUSEUM_GAPS = [
  g('The museum ___ full of kids yesterday.', 'was', ['was', 'were', 'is'], 'O museu estava cheio de crianças ontem.', '🏛️👧👦'),
  g('Last Sunday the paintings ___ really beautiful.', 'were', ['was', 'were', 'are'], 'No domingo passado os quadros estavam lindos.', '🖼️🌸'),
  g('___ you at the museum last Saturday?', 'Were', ['Was', 'Were', 'Did'], 'Você estava no museu no sábado passado?', '❓🏛️'),
  g('The ancient coins ___ tiny, but they were made of gold.', 'were', ['was', 'were', 'did'], 'As moedas antigas eram pequeninas, mas eram de ouro.', '🪙✨'),
  g("The statue ___ very big. It was small!", "wasn't", ["wasn't", "weren't", "didn't"], 'A estátua não era muito grande. Ela era pequena!', '🗿'),
  g("We ___ bored at the museum because it was amazing.", "weren't", ["wasn't", "weren't", "didn't"], 'Nós não ficamos entediados no museu porque ele era incrível.', '🤩'),
  g('Was the guide nice? Yes, she ___.', 'was', ['was', 'were', 'did'], 'A guia era legal? Sim, era.', '👍'),
  g('There ___ many dinosaurs in the big room.', 'are', ['is', 'are', 'have'], 'Tem muitos dinossauros na sala grande.', '🦖🦕'),
]
const MUSEUM_SENT = [
  s('The dinosaur at the museum was huge and very old', 'O dinossauro do museu era enorme e muito velho', '🦖', 'bounce'),
  s('We were very excited because it was our first visit', 'Nós estávamos muito animados porque era a nossa primeira visita', '🥳', 'dance'),
  s('The famous painting was wonderful but it was very small', 'O quadro famoso era maravilhoso, mas era muito pequeno', '🖼️', 'bounce'),
  s('Were you at the museum with your class yesterday?', 'Você estava no museu com a sua turma ontem?', '🏛️', 'walk'),
  s("The ancient coins weren't big but they were interesting", 'As moedas antigas não eram grandes, mas eram interessantes', '🪙', 'wiggle'),
  s('My grandpa was an artist when he was young', 'Meu avô era artista quando ele era jovem', '🎨', 'brush'),
  s("The old statue wasn't heavy so two men carried it", 'A estátua velha não era pesada, então dois homens a carregaram', '🗿', 'walk'),
  s('There are many old fossils in this room', 'Tem muitos fósseis antigos nesta sala', '🪨', 'walk'),
]
const WORLD_MUSEUM = place({
  id: 'l4-museum', place: 'Museu', placeEmoji: '🏛️', title: 'At the Museum', subtitle: 'No Museu',
  theme: 'town', deco: ['🦖', '🖼️', '🗿', '🏺'],
  lessons: sixLessons({
    id: 'l4-museum', words1: MUSEUM, words2: DESCRIBE, gaps: MUSEUM_GAPS, sentences: MUSEUM_SENT, review: VACATION,
    titles: { w1: 'No museu', w2: 'Como era?', gr: 'Was / Were' }, icons: { w1: '🦖', w2: '🤩' },
  }),
})

/* ---------- 3. Fire station & jobs: regular past -ed (stopped, studied, carried) ---------- */
const JOBS = [
  w('firefighter', 'bombeiro(a)', '🧑‍🚒'), w('officer', 'policial', '👮'), w('mechanic', 'mecânico(a)', '🧑‍🔧'), w('chef', 'chef de cozinha', '🧑‍🍳'),
  w('dentist', 'dentista', '🦷'), w('builder', 'pedreiro / construtor', '👷'), w('baker', 'padeiro(a)', '🥖'), w('lifeguard', 'salva-vidas', '🛟'),
]
const REGULAR = [
  w('helped', 'ajudou (help)', '🤝'), w('rescued', 'resgatou (rescue)', '🆘'), w('carried', 'carregou (carry)', '📦'), w('called', 'ligou / chamou (call)', '📞'),
  w('stopped', 'parou (stop)', '🛑'), w('fixed', 'consertou (fix)', '🛠️'), w('studied', 'estudou (study)', '📚'), w('tried', 'tentou / experimentou (try)', '🎯'),
]
const FIRE_GAPS = [
  g('The firefighters ___ a little cat from a tree.', 'rescued', ['rescue', 'rescued', 'rescueed'], 'Os bombeiros resgataram um gatinho de uma árvore.', '🧑‍🚒🐈'),
  g('The bus ___ at the red light yesterday.', 'stopped', ['stoped', 'stopped', 'stopping'], 'O ônibus parou no sinal vermelho ontem.', '🚌🛑'),
  g('My sister ___ hard for her science test last night.', 'studied', ['studyed', 'studied', 'studies'], 'Minha irmã estudou muito para a prova de ciências ontem à noite.', '📚🌙'),
  g('The mechanic ___ our car in two hours.', 'fixed', ['fix', 'fixed', 'fixd'], 'O mecânico consertou nosso carro em duas horas.', '🧑‍🔧🚗'),
  g('Mom ___ the dentist and made an appointment.', 'called', ['call', 'called', 'calls'], 'A mamãe ligou para o dentista e marcou uma consulta.', '📞🦷'),
  g('The officer ___ an old lady with her bags.', 'helped', ['help', 'helped', 'helpt'], 'O policial ajudou uma senhora com as sacolas.', '👮🛍️'),
  g('The chef ___ a new recipe last Friday.', 'tried', ['tryed', 'tried', 'try'], 'O chef experimentou uma receita nova na sexta passada.', '🧑‍🍳🎯'),
  g('A lifeguard ___ swim very well.', 'can', ['can', 'cans', 'does'], 'Um salva-vidas sabe nadar muito bem.', '🛟🏊'),
]
const FIRE_SENT = [
  s('The firefighters rescued a little cat from a tall tree', 'Os bombeiros resgataram um gatinho de uma árvore alta', '🐈', 'climb'),
  s('The mechanic fixed our car and we went home', 'O mecânico consertou nosso carro e nós fomos para casa', '🛠️', 'walk'),
  s('My uncle worked as a chef in a big restaurant', 'Meu tio trabalhou como chef num restaurante grande', '🧑‍🍳', 'eat'),
  s('The officer stopped the cars and helped the children', 'O policial parou os carros e ajudou as crianças', '👮', 'walk'),
  s('I visited the dentist and she cleaned my teeth', 'Eu fui ao dentista e ela limpou meus dentes', '🦷', 'brush'),
  s('The builder carried heavy boxes all day yesterday', 'O pedreiro carregou caixas pesadas o dia todo ontem', '📦', 'walk'),
  s('The baker tried a new cake and everybody loved it', 'O padeiro experimentou um bolo novo e todo mundo adorou', '🥖', 'eat'),
  s('What does a lifeguard do at the beach?', 'O que um salva-vidas faz na praia?', '🛟', 'swim'),
]
const WORLD_FIRESTATION = place({
  id: 'l4-firestation', place: 'Corpo de bombeiros', placeEmoji: '🚒', title: 'Jobs & Heroes', subtitle: 'Profissões e Heróis',
  theme: 'town', deco: ['🚒', '🧯', '🏢', '🚨'],
  lessons: sixLessons({
    id: 'l4-firestation', words1: JOBS, words2: REGULAR, gaps: FIRE_GAPS, sentences: FIRE_SENT, review: MUSEUM,
    titles: { w1: 'Profissões', w2: 'O que fizeram', gr: 'Verbos com -ed' }, icons: { w1: '🧑‍🚒', w2: '🤝' },
  }),
})

/* ---------- 4. Camping trip: didn't + verb, more irregular verbs ---------- */
const NATURE = [
  w('tent', 'barraca', '⛺'), w('campfire', 'fogueira', '🔥'), w('flashlight', 'lanterna', '🔦'), w('forest', 'floresta', '🌲'),
  w('river', 'rio', '🏞️'), w('canoe', 'canoa', '🛶'), w('compass', 'bússola', '🧭'), w('moon', 'lua', '🌕'),
]
const IRREGULAR = [
  w('saw', 'viu (see)', '👀'), w('heard', 'ouviu (hear)', '👂'), w('found', 'encontrou (find)', '🔎'), w('took', 'pegou / levou (take)', '📸'),
  w('caught', 'pegou / pescou (catch)', '🎣'), w('built', 'construiu (build)', '🪵'), w('woke', 'acordou (wake)', '⏰'), w('brought', 'trouxe (bring)', '🎒'),
]
const CAMP_GAPS = [
  g("Last night we ___ see any bears in the forest.", "didn't", ["didn't", "don't", "wasn't"], 'Ontem à noite nós não vimos nenhum urso na floresta.', '🌲🐻'),
  g("Ben didn't ___ his flashlight, so he used mine.", 'bring', ['bring', 'brought', 'brings'], 'O Ben não trouxe a lanterna dele, então usou a minha.', '🔦'),
  g('At night we ___ a funny noise near the tent.', 'heard', ['hear', 'heard', 'heared'], 'À noite nós ouvimos um barulho engraçado perto da barraca.', '👂⛺'),
  g('Dad ___ a big fish in the river.', 'caught', ['catched', 'caught', 'catch'], 'O papai pegou um peixe grande no rio.', '🎣🐟'),
  g('We ___ up early and saw the sunrise.', 'woke', ['wake', 'woke', 'waked'], 'Nós acordamos cedo e vimos o nascer do sol.', '⏰🌄'),
  g("I didn't ___ the compass, but Lily found it.", 'find', ['find', 'found', 'finded'], 'Eu não encontrei a bússola, mas a Lily encontrou.', '🧭🔎'),
  g('It ___ cold, so we sat near the campfire.', 'was', ['was', 'were', 'did'], 'Estava frio, então nós sentamos perto da fogueira.', '🔥🥶'),
  g('There ___ a lot of stars in the sky tonight.', 'are', ['is', 'are', 'has'], 'Tem muitas estrelas no céu hoje à noite.', '⭐🌌'),
]
const CAMP_SENT = [
  s('We slept in a tent near the river last weekend', 'Nós dormimos numa barraca perto do rio no fim de semana passado', '⛺', 'sleep'),
  s("I didn't see any bears but I heard an owl", 'Eu não vi nenhum urso, mas ouvi uma coruja', '🦉', 'fly'),
  s('Dad caught three fish and we ate them for dinner', 'O papai pescou três peixes e nós comemos no jantar', '🎣', 'eat'),
  s("Ben didn't bring his flashlight so I gave him mine", 'O Ben não trouxe a lanterna, então eu dei a minha para ele', '🔦', 'walk'),
  s('We built a campfire and told stories under the moon', 'Nós fizemos uma fogueira e contamos histórias sob a lua', '🔥', 'sing'),
  s('Lily took a photo of the canoe on the river', 'A Lily tirou uma foto da canoa no rio', '📸', 'bounce'),
  s('We found the way back because we had a compass', 'Nós achamos o caminho de volta porque tínhamos uma bússola', '🧭', 'walk'),
  s('Can you see the moon behind the trees?', 'Você consegue ver a lua atrás das árvores?', '🌕', 'bounce'),
]
const WORLD_CAMP = place({
  id: 'l4-camp', place: 'Acampamento', placeEmoji: '⛺', title: 'Camping Trip', subtitle: 'Acampamento na Natureza',
  theme: 'forest', deco: ['🌲', '🔥', '🦉', '⭐'],
  lessons: sixLessons({
    id: 'l4-camp', words1: NATURE, words2: IRREGULAR, gaps: CAMP_GAPS, sentences: CAMP_SENT, review: REGULAR,
    titles: { w1: 'Na natureza', w2: 'Mais verbos', gr: "Didn't + verbo" }, icons: { w1: '🌲', w2: '👀' },
  }),
})

/* ---------- 5. Castle of legends: telling a story (first, then, after that), told / gave / flew ---------- */
const LEGENDS = [
  w('king', 'rei', '🤴'), w('queen', 'rainha', '👸'), w('knight', 'cavaleiro', '🛡️'), w('dragon', 'dragão', '🐉'),
  w('wizard', 'mago', '🧙'), w('fairy', 'fada', '🧚'), w('unicorn', 'unicórnio', '🦄'), w('crown', 'coroa', '👑'),
]
const MAGIC = [
  w('treasure', 'tesouro', '💰'), w('tower', 'torre', '🗼'), w('spell', 'feitiço', '✨'), w('potion', 'poção', '🧪'),
  w('brave', 'corajoso', '💪'), w('kind', 'bondoso / gentil', '💝'), w('golden', 'dourado', '🌟'), w('legend', 'lenda', '📜'),
]
const CASTLE_GAPS = [
  g('Once upon a time, a kind king ___ in a big castle.', 'lived', ['live', 'lived', 'lives'], 'Era uma vez um rei bondoso que morava num castelo grande.', '🤴🏰'),
  g('The friendly dragon ___ over the mountains every morning.', 'flew', ['fly', 'flew', 'flied'], 'O dragão amigável voava sobre as montanhas toda manhã.', '🐉⛰️'),
  g('The wizard ___ the children a funny story.', 'told', ['telled', 'told', 'tell'], 'O mago contou uma história engraçada para as crianças.', '🧙📖'),
  g('The queen ___ the brave knight a golden key.', 'gave', ['give', 'gave', 'gived'], 'A rainha deu uma chave dourada ao cavaleiro corajoso.', '👸🔑'),
  g('___, the knight opened the door. Then he found the treasure.', 'First', ['First', 'Finally', 'Because'], 'Primeiro, o cavaleiro abriu a porta. Depois ele encontrou o tesouro.', '🚪💰'),
  g('The fairy was tired, ___ she slept in a flower.', 'so', ['so', 'because', 'but'], 'A fada estava cansada, então ela dormiu numa flor.', '🧚🌸'),
  g("The unicorn didn't ___ the tower because it was too high.", 'climb', ['climb', 'climbed', 'climbs'], 'O unicórnio não subiu a torre porque ela era alta demais.', '🦄🗼'),
  g('My favorite legend ___ about a magic unicorn.', 'is', ['is', 'are', 'has'], 'A minha lenda favorita é sobre um unicórnio mágico.', '📜🦄'),
]
const CASTLE_SENT = [
  s('Once upon a time a kind king lived in a castle', 'Era uma vez um rei bondoso que morava num castelo', '🤴', 'walk'),
  s('The friendly dragon flew over the castle and waved hello', 'O dragão amigável voou sobre o castelo e deu oi', '🐉', 'fly'),
  s('The brave knight found the treasure near an old tower', 'O cavaleiro corajoso encontrou o tesouro perto de uma torre antiga', '💰', 'climb'),
  s('First the wizard opened his book and then he made a potion', 'Primeiro o mago abriu o livro dele e depois fez uma poção', '🧙', 'read'),
  s('The queen lost her crown but a fairy found it', 'A rainha perdeu a coroa, mas uma fada a encontrou', '👑', 'fly'),
  s('The unicorn ran into the forest because it heard music', 'O unicórnio correu para a floresta porque ouviu música', '🦄', 'run'),
  s('After that everybody danced at the party in the castle', 'Depois disso, todo mundo dançou na festa do castelo', '💃', 'dance'),
  s('Is this legend about a dragon or a unicorn?', 'Esta lenda é sobre um dragão ou um unicórnio?', '📜', 'read'),
]
const WORLD_CASTLE = place({
  id: 'l4-castle', place: 'Castelo das lendas', placeEmoji: '🏰', title: 'Legends & Tales', subtitle: 'Lendas e Contos',
  theme: 'night', deco: ['🌙', '🐉', '✨', '🦉'],
  lessons: sixLessons({
    id: 'l4-castle', words1: LEGENDS, words2: MAGIC, gaps: CASTLE_GAPS, sentences: CASTLE_SENT, review: NATURE,
    titles: { w1: 'Personagens', w2: 'Magia', gr: 'Contar uma lenda' }, icons: { w1: '🐉', w2: '✨' },
  }),
})

/* ---------- 6. Science & tech lab: Did...? questions, What / Where / Who + did ---------- */
const SCIENCE = [
  w('scientist', 'cientista', '🧑‍🔬'), w('astronaut', 'astronauta', '🧑‍🚀'), w('microscope', 'microscópio', '🔬'), w('telescope', 'telescópio', '🔭'),
  w('magnet', 'ímã', '🧲'), w('battery', 'pilha / bateria', '🔋'), w('rocket', 'foguete', '🚀'), w('planet', 'planeta', '🪐'),
]
const TECH = [
  w('laptop', 'notebook', '💻'), w('keyboard', 'teclado', '⌨️'), w('speaker', 'caixa de som', '🔊'), w('printer', 'impressora', '🖨️'),
  w('experiment', 'experimento', '🧪'), w('invention', 'invenção', '💡'), w('email', 'e-mail', '📧'), w('video', 'vídeo', '📹'),
]
const LAB_GAPS = [
  g('___ you watch the rocket video yesterday?', 'Did', ['Did', 'Do', 'Were'], 'Você assistiu ao vídeo do foguete ontem?', '🚀📹'),
  g('Did she ___ the email to the teacher?', 'send', ['send', 'sent', 'sends'], 'Ela mandou o e-mail para a professora?', '📧'),
  g('Did the experiment work? Yes, it ___.', 'did', ['did', 'was', 'does'], 'O experimento funcionou? Sim, funcionou.', '🧪👍'),
  g("Did you see Saturn last night? No, I ___.", "didn't", ["didn't", "don't", "wasn't"], 'Você viu Saturno ontem à noite? Não, não vi.', '🪐🔭'),
  g('What ___ you make in science class last week?', 'did', ['did', 'was', 'were'], 'O que você fez na aula de ciências na semana passada?', '🧪❓'),
  g('Where did you ___ the magnet?', 'find', ['find', 'found', 'finding'], 'Onde você encontrou o ímã?', '🧲🔎'),
  g('Who ___ the first telephone?', 'invented', ['invent', 'invented', 'did invent'], 'Quem inventou o primeiro telefone?', '☎️💡'),
  g('My laptop ___ a big screen and a new keyboard.', 'has', ['have', 'has', 'is'], 'Meu notebook tem uma tela grande e um teclado novo.', '💻'),
]
const LAB_SENT = [
  s('Did you see the rocket on the screen yesterday?', 'Você viu o foguete na tela ontem?', '🚀', 'fly'),
  s('The scientist looked at a tiny bug with a microscope', 'A cientista olhou um inseto pequenininho com um microscópio', '🔬', 'read'),
  s('What did you build for the science fair last week?', 'O que você construiu para a feira de ciências na semana passada?', '🛠️', 'climb'),
  s("The printer didn't work because it had no paper", 'A impressora não funcionou porque estava sem papel', '🖨️', 'wiggle'),
  s('We watched the stars with a telescope after dinner', 'Nós observamos as estrelas com um telescópio depois do jantar', '🔭', 'bounce'),
  s('Did the astronauts take photos of the planets?', 'Os astronautas tiraram fotos dos planetas?', '🧑‍🚀', 'fly'),
  s('My cousin made a robot and it danced for us', 'Meu primo fez um robô e ele dançou para nós', '🤖', 'dance'),
  s('Can you send me the video of the experiment?', 'Você pode me mandar o vídeo do experimento?', '📹', 'bounce'),
]
const WORLD_LAB = place({
  id: 'l4-lab', place: 'Laboratório', placeEmoji: '🔬', title: 'Science & Tech', subtitle: 'Ciência e Tecnologia',
  theme: 'school', deco: ['💡', '🤖', '🧪', '🚀'],
  lessons: sixLessons({
    id: 'l4-lab', words1: SCIENCE, words2: TECH, gaps: LAB_GAPS, sentences: LAB_SENT, review: MAGIC,
    titles: { w1: 'Ciência', w2: 'Tecnologia', gr: 'Did you...?' }, icons: { w1: '🔬', w2: '💻' },
  }),
})

/* ---------- 7. Birthday party: because, so, but, and (two clauses) ---------- */
const PARTY = [
  w('magician', 'mágico (de festa)', '🎩'), w('present', 'presente', '🎁'), w('candle', 'vela', '🕯️'), w('invitation', 'convite', '💌'),
  w('guest', 'convidado(a)', '🧑‍🤝‍🧑'), w('lollipop', 'pirulito', '🍭'), w('confetti', 'confete', '🎉'), w('costume', 'fantasia', '🦸'),
]
const PARTY_PAST = [
  w('bought', 'comprou (buy)', '🛒'), w('gave', 'deu (give)', '🤲'), w('opened', 'abriu (open)', '📦'), w('blew', 'soprou (blow)', '🌬️'),
  w('laughed', 'riu (laugh)', '😂'), w('invited', 'convidou (invite)', '📨'), w('wore', 'vestiu / usou (wear)', '👗'), w('celebrated', 'comemorou (celebrate)', '🥳'),
]
const PARTY_GAPS = [
  g('I was happy ___ all my friends came to my party.', 'because', ['because', 'so', 'but'], 'Eu fiquei feliz porque todos os meus amigos vieram à minha festa.', '🥳'),
  g('It was rainy, ___ we played games inside.', 'so', ['so', 'because', 'or'], 'Estava chuvoso, então nós brincamos dentro de casa.', '🌧️🎲'),
  g('Lily wanted a pink cake, ___ she got a blue one.', 'but', ['but', 'because', 'so'], 'A Lily queria um bolo rosa, mas ganhou um azul.', '🎂'),
  g('Ben ___ a superhero costume to the party.', 'wore', ['wear', 'wore', 'weared'], 'O Ben foi à festa com uma fantasia de super-herói.', '🦸'),
  g('I ___ out the candles and everybody clapped.', 'blew', ['blow', 'blew', 'blowed'], 'Eu apaguei as velas e todo mundo aplaudiu.', '🕯️👏'),
  g('Mom ___ balloons and cupcakes for the party.', 'bought', ['buyed', 'bought', 'brought'], 'A mamãe comprou balões e cupcakes para a festa.', '🛒🎈'),
  g('We ___ twenty friends to the party.', 'invited', ['invite', 'invited', 'invitted'], 'Nós convidamos vinte amigos para a festa.', '📨'),
  g('How old ___ you today? I am ten!', 'are', ['are', 'is', 'do'], 'Quantos anos você faz hoje? Eu faço dez!', '🎂🔟'),
]
const PARTY_SENT = [
  s('I was very happy because all my friends came to my party', 'Eu fiquei muito feliz porque todos os meus amigos vieram à minha festa', '🥳', 'dance'),
  s('A magician came to the party and everybody laughed a lot', 'Um mágico veio à festa e todo mundo riu muito', '🎩', 'wiggle'),
  s('We sang a song and then I blew out the candles', 'Nós cantamos uma música e depois eu apaguei as velas', '🕯️', 'sing'),
  s('Ben wore a superhero costume and ate two lollipops', 'O Ben usou uma fantasia de super-herói e comeu dois pirulitos', '🦸', 'eat'),
  s('I opened my gifts after the guests ate the cake', 'Eu abri meus presentes depois que os convidados comeram o bolo', '🎁', 'eat'),
  s('It was rainy so we played games inside the house', 'Estava chuvoso, então nós brincamos dentro de casa', '🌧️', 'jump'),
  s('Lily wanted a pink cupcake but she got a blue one', 'A Lily queria um cupcake rosa, mas ganhou um azul', '🧁', 'eat'),
  s('When is your birthday and where is the party?', 'Quando é o seu aniversário e onde é a festa?', '🎂', 'bounce'),
]
const WORLD_PARTY = place({
  id: 'l4-party', place: 'Festa de aniversário', placeEmoji: '🎂', title: 'Birthday Party', subtitle: 'Festa de Aniversário',
  theme: 'home', deco: ['🎈', '🎉', '🧁', '🎁'],
  lessons: sixLessons({
    id: 'l4-party', words1: PARTY, words2: PARTY_PAST, gaps: PARTY_GAPS, sentences: PARTY_SENT, review: SCIENCE,
    titles: { w1: 'Na festa', w2: 'O que fizemos', gr: 'because, so, but' }, icons: { w1: '🎈', w2: '🥳' },
  }),
})

/* ---------- 8. Grandpa's farm: review of the whole past (regular, irregular, did, then/after) ---------- */
const FARM_PAST = [
  w('fed', 'deu comida (feed)', '🥕', { anim: 'eat' }), w('rode', 'andou a cavalo (ride)', '🐎', { anim: 'run' }),
  w('climbed', 'subiu (climb)', '🌳', { anim: 'climb' }), w('picked', 'colheu (pick)', '🧺', { anim: 'bounce' }),
  w('milked', 'tirou leite (milk)', '🥛', { anim: 'drink' }), w('walked', 'caminhou (walk)', '🚶‍♂️', { anim: 'walk' }),
  w('flew', 'voou / soltou (fly)', '🪁', { anim: 'fly' }), w('grew', 'cresceu / plantou (grow)', '🌱', { anim: 'bounce' }),
]
const FARM_THINGS = [
  w('rooster', 'galo', '🐓'), w('bull', 'touro', '🐂'), w('hay', 'feno', '🌾'), w('pond', 'lagoa', '🪷'),
  w('fence', 'cerca', '🚧'), w('blueberry', 'mirtilo', '🫐'), w('jam', 'geleia', '🫙'), w('bucket', 'balde', '🪣'),
]
const FARM_GAPS = [
  g('Last weekend we ___ Grandpa on his farm.', 'visited', ['visit', 'visited', 'visitted'], 'No fim de semana passado nós visitamos o vovô na fazenda dele.', '👴🚜'),
  g("On Saturday Grandpa ___ up at five o'clock.", 'got', ['get', 'got', 'getted'], 'No sábado o vovô se levantou às cinco horas.', '⏰🐓'),
  g('First we fed the hens. ___ we milked the cow.', 'Then', ['Then', 'Because', 'But'], 'Primeiro nós demos comida às galinhas. Depois tiramos leite da vaca.', '🐔🥛'),
  g('I ___ a horse for the first time!', 'rode', ['ride', 'rode', 'rided'], 'Eu andei a cavalo pela primeira vez!', '🐎'),
  g('Did you pick strawberries? Yes, we ___.', 'did', ['did', 'do', 'were'], 'Vocês colheram morangos? Sim, colhemos.', '🍓👍'),
  g("We didn't ___ in the pond because it was too cold.", 'swim', ['swim', 'swam', 'swimming'], 'Nós não nadamos na lagoa porque estava frio demais.', '🪷🥶'),
  g('Grandma made a strawberry pie ___ dinner.', 'after', ['after', 'ago', 'last'], 'A vovó fez uma torta de morango depois do jantar.', '🥧'),
  g('Grandpa ___ a big brown bull and ten hens.', 'has', ['have', 'has', 'is'], 'O vovô tem um touro marrom grande e dez galinhas.', '🐂'),
]
const FARM_SENT = [
  s('Last weekend we visited Grandpa on his farm', 'No fim de semana passado nós visitamos o vovô na fazenda dele', '👴', 'walk'),
  s('First we fed the hens and then we milked the cow', 'Primeiro nós demos comida às galinhas e depois tiramos leite da vaca', '🥛', 'drink'),
  s('I rode a horse for the first time and loved it', 'Eu andei a cavalo pela primeira vez e adorei', '🐎', 'run'),
  s('The rooster woke us up very early in the morning', 'O galo nos acordou muito cedo de manhã', '🐓', 'sing'),
  s('We picked blueberries and Grandma made jam with them', 'Nós colhemos mirtilos e a vovó fez geleia com eles', '🫐', 'eat'),
  s("We didn't swim in the pond because it was too cold", 'Nós não nadamos na lagoa porque estava frio demais', '🪷', 'wiggle'),
  s('Did you climb the big tree behind the barn?', 'Você subiu na árvore grande atrás do celeiro?', '🌳', 'climb'),
  s('My grandpa always wakes up before the sun', 'Meu avô sempre acorda antes do sol', '🌅', 'sleep'),
]
const WORLD_FARM = place({
  id: 'l4-grandpafarm', place: 'Fazenda do vovô', placeEmoji: '🐓', title: "Grandpa's Farm", subtitle: 'Fim de Semana na Fazenda',
  theme: 'day', deco: ['🌻', '🐄', '🌾', '🏡'],
  lessons: sixLessons({
    id: 'l4-grandpafarm', words1: FARM_PAST, words2: FARM_THINGS, gaps: FARM_GAPS, sentences: FARM_SENT, review: PARTY_PAST, verbs: true,
    titles: { w1: 'O que fizemos', w2: 'Na fazenda', gr: 'Revisão do passado' }, icons: { w1: '🐎', w2: '🐓' },
  }),
})

export const WORLDS = [WORLD_BEACH, WORLD_MUSEUM, WORLD_FIRESTATION, WORLD_CAMP, WORLD_CASTLE, WORLD_LAB, WORLD_PARTY, WORLD_FARM]
