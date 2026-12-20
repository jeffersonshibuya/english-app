// Level 5 · Mestre (A2+): the 8 places of the journey.
// Grammar focus: future with going to (plans) and will (predictions, offers, promises), superlatives,
// should/shouldn't, must/mustn't, have to/don't have to, object pronouns, first conditional and opinions.
// About 1 in 4 gaps/sentences reviews Levels 1-4 (past simple, comparatives, present continuous).
import { place, sixLessons, w, s, g } from '../kit.js'

// Level 2 beach words to review in the first place (same pictures as in Level 2).
const L2_BEACH = [
  w('wave', 'onda', '🌊'), w('shell', 'concha', '🐚'), w('crab', 'caranguejo', '🦀'),
  w('island', 'ilha', '🏝️'), w('octopus', 'polvo', '🐙'),
]

/* ---------- 1. Ocean & planet: superlatives (the biggest, the most beautiful) ---------- */
const SEA_ANIMALS = [
  w('whale', 'baleia', '🐋'), w('otter', 'lontra', '🦦'), w('shark', 'tubarão', '🦈'), w('seal', 'foca', '🦭'),
  w('penguin', 'pinguim', '🐧'), w('squid', 'lula', '🦑'), w('lobster', 'lagosta', '🦞'), w('coral', 'coral', '🪸'),
]
const PLANET = [
  w('plastic', 'plástico', '🥤'), w('trash', 'lixo', '🗑️'), w('recycle', 'reciclar', '♻️'), w('pollution', 'poluição', '🏭'),
  w('energy', 'energia', '⚡'), w('nature', 'natureza', '🍃'), w('protect', 'proteger', '🛡️'), w('reuse', 'reutilizar', '🔁'),
]
const OCEAN_GAPS = [
  g('The blue whale is ___ animal in the world.', 'the biggest', ['the biggest', 'the bigger', 'the most big'], 'A baleia-azul é o maior animal do mundo.', '🐋🌍'),
  g('Dolphins are some of the ___ animals in the sea.', 'smartest', ['smartest', 'most smart', 'smarter'], 'Os golfinhos estão entre os animais mais inteligentes do mar.', '🐬🧠'),
  g('This is the ___ beautiful coral in the ocean.', 'most', ['most', 'more', 'much'], 'Este é o coral mais bonito do oceano.', '🪸✨'),
  g('Some penguins live in ___ coldest places on Earth.', 'the', ['the', 'a', 'more'], 'Alguns pinguins vivem nos lugares mais frios da Terra.', '🐧❄️'),
  g('We are going to ___ the bottles and cans.', 'recycle', ['recycle', 'recycles', 'recycling'], 'Nós vamos reciclar as garrafas e as latas.', '♻️🥫'),
  g('Sharks are ___ than seals.', 'faster', ['faster', 'fastest', 'more fast'], 'Os tubarões são mais rápidos que as focas.', '🦈🦭'),
  g('Yesterday we ___ a seal on the beach.', 'saw', ['saw', 'see', 'seen'], 'Ontem nós vimos uma foca na praia.', '🦭🏖️'),
  g('Look! The dolphins ___ next to our boat.', 'are swimming', ['are swimming', 'swimming', 'is swim'], 'Olha! Os golfinhos estão nadando ao lado do nosso barco.', '🐬🚤'),
]
const OCEAN_SENT = [
  s('The blue whale is the biggest animal on Earth', 'A baleia-azul é o maior animal da Terra', '🐋', 'swim'),
  s('Dolphins are some of the smartest animals in the world', 'Os golfinhos estão entre os animais mais inteligentes do mundo', '🐬', 'swim'),
  s('There is too much plastic in the ocean', 'Tem plástico demais no oceano', '🥤', 'wiggle'),
  s('We are going to clean the beach on Saturday', 'Nós vamos limpar a praia no sábado', '🗑️', 'walk'),
  s("Penguins are birds but they can't fly", 'Os pinguins são aves, mas não conseguem voar', '🐧', 'walk'),
  s('This is the most beautiful place in the world', 'Este é o lugar mais bonito do mundo', '🪸', 'swim'),
  s('We must protect the animals of the ocean', 'Nós precisamos proteger os animais do oceano', '🛡️', 'swim'),
  s('Last summer we saw a whale from the boat', 'No verão passado nós vimos uma baleia do barco', '🐋', 'bounce'),
]
const WORLD_OCEAN = place({
  id: 'l5-ocean', place: 'Oceano e planeta', placeEmoji: '🐋', title: 'Ocean & Planet', subtitle: 'Oceano e Planeta',
  theme: 'day', deco: ['🌊', '🐠', '🪸', '☀️'],
  lessons: sixLessons({
    id: 'l5-ocean', words1: SEA_ANIMALS, words2: PLANET, gaps: OCEAN_GAPS, sentences: OCEAN_SENT, review: L2_BEACH,
    titles: { w1: 'Animais do mar', w2: 'Nosso planeta', gr: 'The biggest' }, icons: { w1: '🐬', w2: '♻️' },
  }),
})

/* ---------- 2. Healthy life: should / shouldn't (advice) ---------- */
const HEALTHY = [
  w('vegetables', 'verduras e legumes', '🥦'), w('fruit', 'fruta', '🍇'), w('sugar', 'açúcar', '🍬'), w('exercise', 'exercício', '🤸'),
  w('stretch', 'alongar', '🙆'), w('vitamin', 'vitamina', '🍊'), w('toothpaste', 'pasta de dente', '🪥'), w('soap', 'sabonete', '🧼'),
]
const CLINIC = [
  w('doctor', 'médico(a)', '🩺'), w('injection', 'injeção', '💉'), w('thermometer', 'termômetro', '🌡️'), w('allergy', 'alergia', '🤧'),
  w('pill', 'comprimido', '💊'), w('mask', 'máscara', '😷'), w('pharmacy', 'farmácia', '⚕️'), w('checkup', 'consulta de rotina (check-up)', '📋'),
]
const HEALTH_GAPS = [
  g('You ___ eat more vegetables.', 'should', ['should', 'should to', 'shoulds'], 'Você deveria comer mais verduras.', '🥦'),
  g('You ___ eat too much sugar.', "shouldn't", ["shouldn't", "don't should", 'not should'], 'Você não deveria comer açúcar demais.', '🍬🚫'),
  g('You have a fever. You should ___ in bed today.', 'rest', ['rest', 'to rest', 'resting'], 'Você está com febre. Você deveria descansar na cama hoje.', '🛌🤒'),
  g('Should I ___ my teeth after lunch?', 'brush', ['brush', 'brushing', 'to brush'], 'Eu devo escovar os dentes depois do almoço?', '🪥'),
  g('Wash your hands with ___ before you eat.', 'soap', ['soap', 'sugar', 'toothpaste'], 'Lave as mãos com sabonete antes de comer.', '🧼👐'),
  g('Don\'t worry. The nurse will ___ your temperature.', 'check', ['check', 'checks', 'checking'], 'Não se preocupe. A enfermeira vai medir a sua temperatura.', '🌡️'),
  g('Fruit is ___ for you than candy.', 'better', ['better', 'gooder', 'best'], 'Fruta faz melhor para você do que bala.', '🍇🍬'),
  g('Last week I ___ to the dentist.', 'went', ['went', 'go', 'goed'], 'Semana passada eu fui ao dentista.', '🦷'),
]
const HEALTH_SENT = [
  s('You should drink water every day', 'Você deveria beber água todo dia', '💧', 'drink'),
  s("You shouldn't play video games all night", 'Você não deveria jogar videogame a noite toda', '🎮', 'wiggle'),
  s('We should stretch before we exercise', 'Nós deveríamos alongar antes de fazer exercício', '🙆', 'jump'),
  s('Should I take this pill after dinner?', 'Eu devo tomar este comprimido depois do jantar?', '💊', 'drink'),
  s('The dentist says I should eat less sugar', 'O dentista diz que eu deveria comer menos açúcar', '🦷', 'eat'),
  s('My brother has an allergy to cats', 'Meu irmão tem alergia a gatos', '🤧', 'wiggle'),
  s('I am going to eat more fruit this week', 'Eu vou comer mais fruta esta semana', '🍇', 'eat'),
  s('Yesterday I was sick so I stayed in bed', 'Ontem eu estava doente, então fiquei na cama', '🛌', 'sleep', '💤'),
]
const WORLD_HEALTH = place({
  id: 'l5-health', place: 'Clínica e vida saudável', placeEmoji: '🩺', title: 'Healthy Life', subtitle: 'Vida Saudável',
  theme: 'town', deco: ['🥦', '💪', '🍎', '🚴'],
  lessons: sixLessons({
    id: 'l5-health', words1: HEALTHY, words2: CLINIC, gaps: HEALTH_GAPS, sentences: HEALTH_SENT, review: SEA_ANIMALS,
    titles: { w1: 'Hábitos saudáveis', w2: 'Na clínica', gr: 'Should' }, icons: { w1: '🥦', w2: '💊' },
  }),
})

/* ---------- 3. Around the world: going to (plans), countries and nationalities ---------- */
const COUNTRIES = [
  w('Brazil', 'Brasil', '🇧🇷'), w('Mexico', 'México', '🇲🇽'), w('Canada', 'Canadá', '🇨🇦'), w('Japan', 'Japão', '🇯🇵'),
  w('China', 'China', '🇨🇳'), w('France', 'França', '🇫🇷'), w('Italy', 'Itália', '🇮🇹'), w('Egypt', 'Egito', '🇪🇬'),
  w('Australia', 'Austrália', '🇦🇺'),
]
const GEOGRAPHY = [
  w('continent', 'continente', '🌎'), w('desert', 'deserto', '🏜️'), w('volcano', 'vulcão', '🌋'), w('jungle', 'selva', '🌴'),
  w('capital', 'capital', '🏛️'), w('language', 'língua (idioma)', '🗣️'), w('culture', 'cultura', '🎎'), w('flag', 'bandeira', '🚩'),
]
const WORLD_GAPS = [
  g('Next year we are ___ to visit Japan.', 'going', ['going', 'go', 'gonna'], 'Ano que vem nós vamos visitar o Japão.', '🇯🇵✈️'),
  g('My aunt ___ going to travel to Egypt.', 'is', ['is', 'are', 'am'], 'Minha tia vai viajar para o Egito.', '🇪🇬🐪'),
  g('Are you going ___ see the Eiffel Tower?', 'to', ['to', 'for', 'at'], 'Você vai ver a Torre Eiffel?', '🗼🇫🇷'),
  g("We ___ going to climb the volcano. It's too hot!", "aren't", ["aren't", "don't", "isn't"], 'Nós não vamos subir o vulcão. É quente demais!', '🌋🚫'),
  g('Marco is from Italy. He is ___.', 'Italian', ['Italian', 'Italy', 'Italish'], 'O Marco é da Itália. Ele é italiano.', '🇮🇹'),
  g('People in Mexico speak ___.', 'Spanish', ['Spanish', 'Mexican', 'Spain'], 'As pessoas no México falam espanhol.', '🇲🇽🗣️'),
  g('Brasília is the ___ of Brazil.', 'capital', ['capital', 'continent', 'culture'], 'Brasília é a capital do Brasil.', '🏛️🇧🇷'),
  g('Canada is ___ than Brazil in the winter.', 'colder', ['colder', 'coldest', 'more cold'], 'O Canadá é mais frio que o Brasil no inverno.', '🇨🇦❄️'),
]
const WORLD_SENT = [
  s('We are going to visit Canada next winter', 'Nós vamos visitar o Canadá no próximo inverno', '🇨🇦', 'walk'),
  s('Yuki is from Japan and she speaks Japanese', 'A Yuki é do Japão e ela fala japonês', '🇯🇵', 'sing'),
  s('The Sahara is the biggest hot desert in the world', 'O Saara é o maior deserto quente do mundo', '🏜️', 'walk'),
  s('Are you going to learn a new language?', 'Você vai aprender uma língua nova?', '🗣️', 'read'),
  s('Australia is a country and a continent', 'A Austrália é um país e um continente', '🇦🇺', 'bounce'),
  s('My cousin is going to study in France', 'Meu primo vai estudar na França', '🇫🇷', 'read'),
  s('People in Brazil speak Portuguese', 'As pessoas no Brasil falam português', '🇧🇷', 'sing'),
  s('Last year my uncle traveled to Egypt', 'Ano passado meu tio viajou para o Egito', '🇪🇬', 'walk'),
]
const WORLD_TRIP = place({
  id: 'l5-world', place: 'Volta ao mundo', placeEmoji: '🌍', title: 'Around the World', subtitle: 'Volta ao Mundo',
  theme: 'start', deco: ['✈️', '🗺️', '🌐', '🧳'],
  lessons: sixLessons({
    id: 'l5-world', words1: COUNTRIES, words2: GEOGRAPHY, gaps: WORLD_GAPS, sentences: WORLD_SENT, review: HEALTHY,
    titles: { w1: 'Países', w2: 'Geografia', gr: 'Going to' }, icons: { w1: '🇧🇷', w2: '🌋' },
  }),
})

/* ---------- 4. Observatory: will / won't (predictions) ---------- */
const SPACE = [
  w('sun', 'sol', '☀️'), w('Earth', 'Terra (o planeta)', '🌍'), w('Mars', 'Marte', '🔴'), w('Saturn', 'Saturno', '🪐'),
  w('comet', 'cometa', '☄️'), w('galaxy', 'galáxia', '🌌'), w('satellite', 'satélite', '🛰️'), w('spaceship', 'nave espacial', '🛸'),
  w('alien', 'alienígena (ET)', '👽'),
]
const SCIENCE = [
  w('gravity', 'gravidade', '🍏'), w('oxygen', 'oxigênio', '🫧'), w('discover', 'descobrir', '💡'), w('lab', 'laboratório', '🥼'),
  w('atom', 'átomo', '⚛️'), w('liquid', 'líquido', '💧'), w('solid', 'sólido', '🧊'), w('gas', 'gás', '💨'),
]
const SPACE_GAPS = [
  g('One day people ___ live on Mars.', 'will', ['will', 'are', 'do'], 'Um dia as pessoas vão morar em Marte.', '🪐🏠'),
  g("It ___ rain tonight. We can see the stars!", "won't", ["won't", "don't", "isn't"], 'Não vai chover hoje à noite. Podemos ver as estrelas!', '⭐🔭'),
  g('The astronauts will ___ to the moon next year.', 'fly', ['fly', 'flies', 'to fly'], 'Os astronautas vão voar até a Lua ano que vem.', '🧑‍🚀🌙'),
  g('Will we see the comet? Yes, we ___.', 'will', ['will', 'do', 'are'], 'Nós vamos ver o cometa? Sim, vamos.', '☄️👀'),
  g('Jupiter is ___ planet in our solar system.', 'the biggest', ['the biggest', 'the bigger', 'the most big'], 'Júpiter é o maior planeta do nosso sistema solar.', '🪐'),
  g('Water is a liquid, but ice is a ___.', 'solid', ['solid', 'gas', 'liquid'], 'A água é um líquido, mas o gelo é um sólido.', '🧊💧'),
  g('We need ___ to breathe.', 'oxygen', ['oxygen', 'gravity', 'energy'], 'Nós precisamos de oxigênio para respirar.', '🫧'),
  g('In 1969, two astronauts ___ on the moon.', 'walked', ['walked', 'walk', 'walking'], 'Em 1969, dois astronautas andaram na Lua.', '👣🌙'),
]
const SPACE_SENT = [
  s('I think robots will help us in space', 'Eu acho que os robôs vão nos ajudar no espaço', '🤖', 'bounce'),
  s('The sun is the closest star to the Earth', 'O Sol é a estrela mais próxima da Terra', '☀️', 'bounce'),
  s('Tonight we will see a comet in the sky', 'Hoje à noite nós vamos ver um cometa no céu', '☄️', 'fly'),
  s('Will people live on other planets one day?', 'As pessoas vão morar em outros planetas um dia?', '🪐', 'fly'),
  s('The ice will melt if you put it in the sun', 'O gelo vai derreter se você colocar no sol', '🧊', 'wiggle'),
  s('Gravity keeps our feet on the ground', 'A gravidade mantém nossos pés no chão', '🍏', 'jump'),
  s('Maybe we will discover a new planet', 'Talvez a gente descubra um planeta novo', '🔭', 'read'),
  s('The scientist is doing an experiment in the lab', 'A cientista está fazendo um experimento no laboratório', '🧪', 'wiggle'),
]
const WORLD_SPACE = place({
  id: 'l5-space', place: 'Observatório', placeEmoji: '🔭', title: 'Space & Science', subtitle: 'Espaço e Ciência',
  theme: 'night', deco: ['🌙', '⭐', '🛰️', '🪐'],
  lessons: sixLessons({
    id: 'l5-space', words1: SPACE, words2: SCIENCE, gaps: SPACE_GAPS, sentences: SPACE_SENT, review: GEOGRAPHY,
    titles: { w1: 'Espaço', w2: 'Ciência', gr: "Will / Won't" }, icons: { w1: '🚀', w2: '🧪' },
  }),
})

/* ---------- 5. Recipe kitchen: must / mustn't, have to / don't have to, how much / how many ---------- */
const COOKING = [
  w('mix', 'misturar', '🥣'), w('pour', 'despejar', '🫗'), w('chop', 'picar', '🔪'), w('boil', 'ferver', '♨️'),
  w('fry', 'fritar', '🍳'), w('peel', 'descascar', '🍌'), w('taste', 'provar', '😋'), w('measure', 'medir', '📏'),
]
const INGREDIENTS = [
  w('butter', 'manteiga', '🧈'), w('salt', 'sal', '🧂'), w('onion', 'cebola', '🧅'), w('flour', 'farinha', '🌾'),
  w('oil', 'óleo (azeite)', '🫒'), w('lemon', 'limão', '🍋'), w('recipe', 'receita', '📝'), w('pepper', 'pimenta', '🌶️'),
]
const KITCHEN_GAPS = [
  g('You ___ wash your hands before you cook.', 'must', ['must', 'must to', 'musts'], 'Você precisa lavar as mãos antes de cozinhar.', '🧼👐'),
  g('You ___ touch the hot oven!', "mustn't", ["mustn't", "don't must", 'not must'], 'Você não pode encostar no forno quente!', '🔥🚫'),
  g('We ___ to buy flour. We have a lot.', "don't have", ["don't have", "doesn't have", "haven't"], 'Não precisamos comprar farinha. Temos bastante.', '🌾'),
  g('She ___ to chop the onions first.', 'has', ['has', 'have', 'must'], 'Ela tem que picar as cebolas primeiro.', '🔪🧅'),
  g('How ___ sugar do we need?', 'much', ['much', 'many', 'more'], 'Quanto açúcar nós precisamos?', '🥄'),
  g('How ___ eggs do we need?', 'many', ['many', 'much', 'lot'], 'Quantos ovos nós precisamos?', '🥚'),
  g('Add a ___ salt and pepper.', 'little', ['little', 'few', 'many'], 'Coloque um pouco de sal e pimenta.', '🧂🌶️'),
  g('Dad ___ making pancakes right now.', 'is', ['is', 'are', 'does'], 'O papai está fazendo panquecas agora.', '🥞'),
]
const KITCHEN_SENT = [
  s('First mix the flour and the sugar', 'Primeiro misture a farinha e o açúcar', '🥣', 'wiggle'),
  s('You must ask an adult to help you', 'Você precisa pedir para um adulto te ajudar', '🧑‍🍳', 'bounce'),
  s("You mustn't touch the hot pan", 'Você não pode encostar na panela quente', '🍳', 'wiggle'),
  s("We don't have to buy honey today", 'Nós não precisamos comprar mel hoje', '🍯', 'walk'),
  s('Pour the milk slowly into the bowl', 'Despeje o leite devagar na tigela', '🫗', 'drink'),
  s('How much butter do we need?', 'Quanta manteiga nós precisamos?', '🧈', 'bounce'),
  s('Taste the soup. Does it need more salt?', 'Prove a sopa. Precisa de mais sal?', '😋', 'eat'),
  s('Grandma made the best lemon cake yesterday', 'A vovó fez o melhor bolo de limão ontem', '🍋', 'eat'),
]
const WORLD_KITCHEN = place({
  id: 'l5-kitchen', place: 'Cozinha de receitas', placeEmoji: '👩‍🍳', title: 'Recipes', subtitle: 'Receitas',
  theme: 'food', deco: ['🥞', '🧁', '🥕', '🍰'],
  lessons: sixLessons({
    id: 'l5-kitchen', words1: COOKING, words2: INGREDIENTS, gaps: KITCHEN_GAPS, sentences: KITCHEN_SENT, review: SCIENCE,
    titles: { w1: 'Na cozinha', w2: 'Ingredientes', gr: 'Must / Have to' }, icons: { w1: '🥣', w2: '🧂' },
  }),
})

/* ---------- 6. Future city: will / won't, first conditional (if...), opinions (I think...) ---------- */
const TECH = [
  w('internet', 'internet', '📶'), w('app', 'aplicativo', '📱'), w('tablet', 'tablet', '📲'), w('website', 'site', '🌐'),
  w('password', 'senha', '🔑'), w('message', 'mensagem', '💬'), w('download', 'baixar (download)', '📥'), w('charger', 'carregador', '🔌'),
]
const CITY = [
  w('future', 'futuro', '🔮'), w('skyscraper', 'arranha-céu', '🏙️'), w('highway', 'rodovia (estrada)', '🛣️'), w('traffic', 'trânsito', '🚦'),
  w('electric', 'elétrico', '⚡'), w('solar', 'solar', '☀️'), w('machine', 'máquina', '⚙️'), w('tunnel', 'túnel', '🚇'),
]
const FUTURE_GAPS = [
  g('If it rains, we ___ stay home.', 'will', ['will', 'are', 'did'], 'Se chover, nós vamos ficar em casa.', '🌧️🏠'),
  g('If the battery ___ low, the robot will stop.', 'is', ['is', 'will be', 'are'], 'Se a bateria estiver fraca, o robô vai parar.', '🔋🤖'),
  g('I think cars ___ fly in the future.', 'will', ['will', 'are', 'did'], 'Eu acho que os carros vão voar no futuro.', '🚗🔮'),
  g("In the future, we ___ need a keyboard. We will just talk!", "won't", ["won't", "don't", "aren't"], 'No futuro, nós não vamos precisar de teclado. Nós só vamos falar!', '⌨️🗣️'),
  g('I like this city ___ it has a lot of parks.', 'because', ['because', 'but', 'so'], 'Eu gosto desta cidade porque ela tem muitos parques.', '🌳🏙️'),
  g('___ you think robots will cook for us?', 'Do', ['Do', 'Are', 'Will'], 'Você acha que os robôs vão cozinhar para nós?', '🤖🍳'),
  g('This is the ___ skyscraper in the city.', 'tallest', ['tallest', 'most tall', 'taller'], 'Este é o arranha-céu mais alto da cidade.', '🏙️'),
  g('Look! The train ___ going into the tunnel.', 'is', ['is', 'are', 'does'], 'Olha! O trem está entrando no túnel.', '🚇'),
]
const FUTURE_SENT = [
  s('We will stay home if it rains tomorrow', 'Nós vamos ficar em casa se chover amanhã', '🌧️', 'bounce'),
  s('I think cars will drive themselves in the future', 'Eu acho que os carros vão dirigir sozinhos no futuro', '🚗', 'run'),
  s('Solar energy is good for the planet', 'A energia solar é boa para o planeta', '☀️', 'bounce'),
  s('The robot will stop if the battery is low', 'O robô vai parar se a bateria estiver fraca', '🔋', 'wiggle'),
  s("Don't share your password with strangers", 'Não compartilhe a sua senha com estranhos', '🔑', 'wiggle'),
  s('I think the future city will be green and quiet', 'Eu acho que a cidade do futuro vai ser verde e silenciosa', '🔮', 'bounce'),
  s('There will be a new bridge over the river', 'Vai ter uma ponte nova sobre o rio', '🌉', 'walk'),
  s("Many years ago people didn't have the internet", 'Muitos anos atrás as pessoas não tinham internet', '📶', 'read'),
]
const WORLD_FUTURE = place({
  id: 'l5-future', place: 'Cidade do futuro', placeEmoji: '🌆', title: 'Future City', subtitle: 'Cidade do Futuro',
  theme: 'town', deco: ['🤖', '🚝', '🛸', '💡'],
  lessons: sixLessons({
    id: 'l5-future', words1: TECH, words2: CITY, gaps: FUTURE_GAPS, sentences: FUTURE_SENT, review: COOKING,
    titles: { w1: 'Tecnologia', w2: 'A cidade', gr: 'If... will' }, icons: { w1: '🔋', w2: '🏙️' },
  }),
})

/* ---------- 7. Jobs & dreams: going to / want to be, object pronouns (me, him, her, us, them) ---------- */
const JOBS = [
  w('engineer', 'engenheiro(a)', '👷'), w('dancer', 'dançarino(a)', '💃'), w('singer', 'cantor(a)', '🎤'), w('lawyer', 'advogado(a)', '⚖️'),
  w('architect', 'arquiteto(a)', '📐'), w('programmer', 'programador(a)', '🧑‍💻'), w('journalist', 'jornalista', '📰'), w('photographer', 'fotógrafo(a)', '📸'),
  w('athlete', 'atleta', '🏅'),
]
const DREAMS = [
  w('dream', 'sonho', '💭'), w('plan', 'plano', '🗓️'), w('goal', 'meta (objetivo)', '🎯'), w('job', 'emprego (trabalho)', '💼'),
  w('college', 'faculdade', '🎓'), w('idea', 'ideia', '💡'), w('talent', 'talento', '🌟'), w('skill', 'habilidade', '🛠️'),
]
const DREAM_GAPS = [
  g('I want to be a chef. My dad is going to teach ___.', 'me', ['me', 'I', 'my'], 'Eu quero ser chef. Meu pai vai me ensinar.', '🧑‍🍳'),
  g('Lily is a great dancer. Everybody loves ___.', 'her', ['her', 'she', 'hers'], 'A Lily é uma ótima dançarina. Todo mundo adora ela.', '💃❤️'),
  g('Ben wants to be an engineer. I will help ___.', 'him', ['him', 'he', 'his'], 'O Ben quer ser engenheiro. Eu vou ajudar ele.', '👷🤝'),
  g('My friends are great singers. I listen to ___ every day.', 'them', ['them', 'they', 'their'], 'Meus amigos são ótimos cantores. Eu escuto eles todo dia.', '🎤🎧'),
  g('Our teacher always helps ___ with our dreams.', 'us', ['us', 'we', 'our'], 'Nossa professora sempre nos ajuda com nossos sonhos.', '🧑‍🏫💭'),
  g('What are you going to ___ when you grow up?', 'be', ['be', 'are', 'being'], 'O que você vai ser quando crescer?', '🌱🧑'),
  g('I think art is ___ subject at school.', 'the best', ['the best', 'the goodest', 'the most good'], 'Eu acho que artes é a melhor matéria da escola.', '🎨⭐'),
  g('When she was little, she ___ to be a firefighter.', 'wanted', ['wanted', 'wants', 'want'], 'Quando ela era pequena, ela queria ser bombeira.', '🧑‍🚒'),
]
const DREAM_SENT = [
  s('I want to be a programmer when I grow up', 'Eu quero ser programador quando eu crescer', '🧑‍💻', 'bounce'),
  s('My sister is going to study at college', 'Minha irmã vai estudar na faculdade', '🎓', 'read'),
  s('I want to be a vet because I love animals', 'Eu quero ser veterinário porque eu amo animais', '🐶', 'bounce'),
  s('Can you help me with my plan?', 'Você pode me ajudar com o meu plano?', '🗓️', 'bounce'),
  s('My goal is to learn English this year', 'Minha meta é aprender inglês este ano', '🎯', 'read'),
  s('The singer smiled at us and we waved at her', 'A cantora sorriu para nós e nós acenamos para ela', '🎤', 'dance'),
  s('You will need many skills for your dream job', 'Você vai precisar de muitas habilidades para o emprego dos seus sonhos', '🛠️', 'bounce'),
  s('The firefighters were very brave. We thanked them', 'Os bombeiros foram muito corajosos. Nós agradecemos a eles', '🧑‍🚒', 'bounce'),
]
const WORLD_DREAMS = place({
  id: 'l5-dreams', place: 'Escola nova: planos e sonhos', placeEmoji: '🌠', title: 'Jobs & Dreams', subtitle: 'Profissões e Sonhos',
  theme: 'school', deco: ['🎒', '📐', '🎨', '🌈'],
  lessons: sixLessons({
    id: 'l5-dreams', words1: JOBS, words2: DREAMS, gaps: DREAM_GAPS, sentences: DREAM_SENT, review: TECH,
    titles: { w1: 'Profissões', w2: 'Sonhos e planos', gr: 'Me, him, her' }, icons: { w1: '👷', w2: '💭' },
  }),
})

/* ---------- 8. Graduation: review of the whole level ---------- */
const GRADUATION = [
  w('graduation', 'formatura', '🎓'), w('diploma', 'diploma', '📜'), w('speech', 'discurso', '🎙️'), w('stage', 'palco', '🎭'),
  w('trophy', 'troféu', '🏆'), w('ribbon', 'fita (laço)', '🎀'), w('principal', 'diretor(a) da escola', '🧑‍💼'), w('ceremony', 'cerimônia', '🎊'),
]
const FEELINGS = [
  w('proud', 'orgulhoso(a)', '🥹'), w('nervous', 'nervoso(a)', '😬'), w('cheerful', 'alegre', '😁'), w('grateful', 'agradecido(a)', '🙏'),
  w('confident', 'confiante', '😎'), w('surprised', 'surpreso(a)', '😮'), w('shy', 'tímido(a)', '🙈'), w('calm', 'calmo(a)', '😌'),
]
const PARTY_GAPS = [
  g('Tomorrow ___ the happiest day of the year!', 'will be', ['will be', 'will', 'is going'], 'Amanhã vai ser o dia mais feliz do ano!', '🎓🎉'),
  g("I'm a little nervous. I'm going to give a ___.", 'speech', ['speech', 'ribbon', 'stage'], 'Estou um pouco nervoso. Vou fazer um discurso.', '🎙️😬'),
  g("Don't be nervous. You ___ be great!", 'will', ['will', 'are', 'do'], 'Não fique nervoso. Você vai se sair muito bem!', '😎'),
  g('My parents are very proud of ___.', 'me', ['me', 'I', 'my'], 'Meus pais estão muito orgulhosos de mim.', '🥹'),
  g('You ___ thank your teachers today.', 'should', ['should', 'should to', 'must to'], 'Você deveria agradecer aos seus professores hoje.', '🙏'),
  g('This was the ___ year of my life!', 'best', ['best', 'goodest', 'better'], 'Este foi o melhor ano da minha vida!', '✨'),
  g('All the guests ___ to the party last night.', 'came', ['came', 'come', 'comed'], 'Todos os convidados vieram à festa ontem à noite.', '🙋🎉'),
  g('My English is much ___ now than last year.', 'better', ['better', 'best', 'more good'], 'Meu inglês está muito melhor agora do que no ano passado.', '📈'),
]
const PARTY_SENT = [
  s('Today is the most important day of the year', 'Hoje é o dia mais importante do ano', '🎓', 'dance'),
  s('I am going to wear a blue ribbon in my hair', 'Eu vou usar uma fita azul no cabelo', '🎀', 'dance'),
  s('We will get our diplomas on the stage', 'Nós vamos receber nossos diplomas no palco', '📜', 'walk'),
  s('My grandparents are coming to see me', 'Meus avós estão vindo me ver', '👵', 'walk'),
  s('I feel proud because I worked very hard', 'Eu me sinto orgulhoso porque eu me esforcei muito', '🥹', 'dance'),
  s('You should invite all your friends to the party', 'Você deveria convidar todos os seus amigos para a festa', '💌', 'bounce'),
  s('I was nervous but my speech was amazing', 'Eu estava nervoso, mas o meu discurso foi incrível', '🎙️', 'sing'),
  s('We will speak English well if we practice every day', 'Nós vamos falar inglês bem se praticarmos todo dia', '🗣️', 'sing'),
]
const WORLD_GRADUATION = place({
  id: 'l5-graduation', place: 'Formatura', placeEmoji: '🎓', title: 'Graduation Day', subtitle: 'Dia da Formatura',
  theme: 'start', deco: ['🎉', '🎈', '🏆', '⭐'],
  lessons: sixLessons({
    id: 'l5-graduation', words1: GRADUATION, words2: FEELINGS, gaps: PARTY_GAPS, sentences: PARTY_SENT, review: DREAMS,
    titles: { w1: 'A festa', w2: 'Sentimentos', gr: 'Revisão' }, icons: { w1: '📜', w2: '🥹' },
  }),
})

export const WORLDS = [WORLD_OCEAN, WORLD_HEALTH, WORLD_TRIP, WORLD_SPACE, WORLD_KITCHEN, WORLD_FUTURE, WORLD_DREAMS, WORLD_GRADUATION]
