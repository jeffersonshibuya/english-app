// Level 3 · Viajante (A1+): the 8 places of the journey.
// Grammar focus: present continuous (and present continuous x present simple), want to / need to + verb,
// like / love / hate / enjoy + -ing, some / any, how much / how many, comparatives (-er than, more ... than,
// better / worse) and polite requests (Can I have...? Could you...? I'd like... Would you like...?).
// About 1 in 5 gaps/sentences reviews Levels 1-2 (to be, do/does, frequency adverbs, prepositions, time).
// Ids (l3-..., l3-...-1 ... l3-...-6) are in the saves: never change them.
import { place, sixLessons, w, s, g } from '../kit.js'

// Level 2 travel things to review in the first place (same pictures as in Level 2).
const L2_REVIEW = [
  w('map', 'mapa', '🗺️'), w('camera', 'câmera', '📷'), w('glasses', 'óculos', '👓'),
  w('sunscreen', 'protetor solar', '🧴'), w('umbrella', 'guarda-sol', '⛱️'), w('helmet', 'capacete', '⛑️'),
]

/* ---------- 1. Airport: present continuous (am / is / are + -ing) ---------- */
const TRAVEL_VERBS = [
  w('travel', 'viajar', '✈️', { anim: 'fly' }), w('wait', 'esperar', '⏳', { anim: 'bounce' }),
  w('board', 'embarcar', '🛫', { anim: 'walk' }), w('land', 'pousar (avião)', '🛬', { anim: 'fly' }),
  w('carry', 'carregar', '💼', { anim: 'walk' }), w('arrive', 'chegar', '📍', { anim: 'walk' }),
  w('hurry', 'ir depressa', '💨', { anim: 'run' }),
]
const AIRPORT = [
  w('suitcase', 'mala (de viagem)', '🧳'), w('ticket', 'passagem / ingresso', '🎫'), w('passport', 'passaporte', '🛂'),
  w('pilot', 'piloto', '🧑‍✈️'), w('seat', 'assento', '💺'), w('flight', 'voo', '🛩️'), w('trip', 'viagem', '🌍'),
]
const AIRPORT_GAPS = [
  g('Look! The plane ___ landing now.', 'is', ['is', 'are', 'am'], 'Olha! O avião está pousando agora.', '🛬'),
  g('We are ___ for our flight.', 'waiting', ['wait', 'waits', 'waiting'], 'Nós estamos esperando o nosso voo.', '⏳'),
  g('I ___ carrying a big suitcase.', 'am', ['am', 'is', 'are'], 'Eu estou carregando uma mala grande.', '🧳'),
  g('The passengers are ___ the plane now.', 'boarding', ['board', 'boards', 'boarding'], 'Os passageiros estão embarcando no avião agora.', '🛫'),
  g('___ you traveling to New York today?', 'Are', ['Are', 'Do', 'Is'], 'Você está viajando para Nova York hoje?', '✈️🗽'),
  g("Dad ___ sleeping. He is reading a newspaper.", "isn't", ["isn't", "doesn't", "don't"], 'O papai não está dormindo. Ele está lendo um jornal.', '👨📰'),
  g("Our flight ___ at ten o'clock.", 'leaves', ['leave', 'leaves', 'leaving'], 'O nosso voo sai às dez horas.', '🕙'),
  g('Where ___ your passport? In my bag.', 'is', ['is', 'are', 'does'], 'Onde está o seu passaporte? Na minha bolsa.', '🛂'),
]
const AIRPORT_SENT = [
  s('The pilot is walking to the plane', 'O piloto está andando até o avião', '🧑‍✈️', 'walk'),
  s('We are waiting for our flight now', 'Nós estamos esperando o nosso voo agora', '⏳', 'bounce'),
  s('My mom is carrying two big suitcases', 'A minha mãe está carregando duas malas grandes', '🧳', 'walk'),
  s('Are you traveling with your family today?', 'Você está viajando com a sua família hoje?', '✈️', 'fly'),
  s("Ben isn't sleeping on the plane", 'O Ben não está dormindo no avião', '😴', 'wiggle'),
  s('The plane is landing in New York', 'O avião está pousando em Nova York', '🛬', 'fly'),
  s('We always arrive at the airport early', 'Nós sempre chegamos cedo ao aeroporto', '🕗', 'walk'),
  s('Is your sister sitting next to the window?', 'A sua irmã está sentada perto da janela?', '🪟', 'bounce'),
]
const WORLD_AIRPORT = place({
  id: 'l3-airport', place: 'Aeroporto', placeEmoji: '✈️', title: 'Airport & Travel', subtitle: 'Aeroporto e Viagem',
  theme: 'day', deco: ['☁️', '🧳', '🛫', '🌤️'],
  lessons: sixLessons({
    id: 'l3-airport', words1: TRAVEL_VERBS, words2: AIRPORT, gaps: AIRPORT_GAPS, sentences: AIRPORT_SENT, review: L2_REVIEW, verbs: true,
    titles: { w1: 'Viajando', w2: 'No aeroporto', gr: 'Am / Is / Are + -ing' }, icons: { w1: '🛫', w2: '🧳' },
  }),
})

/* ---------- 2. Hotel: present simple (every day) x present continuous (now) ---------- */
const HOTEL = [
  w('room', 'quarto', '🏨'), w('key', 'chave', '🔑'), w('elevator', 'elevador', '🛗'), w('stairs', 'escada', '🪜'),
  w('bell', 'sininho (de balcão)', '🛎️'), w('blanket', 'cobertor', '🛌'), w('view', 'vista', '🌄'), w('pool', 'piscina', '🏊‍♀️'),
]
const HOTEL_VERBS = [
  w('stay', 'ficar (hospedado)', '🛏️'), w('clean', 'limpar', '🧹'), w('open', 'abrir', '🔓'), w('close', 'fechar', '🔒'),
  w('rest', 'descansar', '🛋️'), w('call', 'ligar (telefonar)', '📞'), w('share', 'dividir', '🤝'), w('enjoy', 'aproveitar / curtir', '😊'),
]
const HOTEL_GAPS = [
  g('I usually take the stairs, but today I ___ taking the elevator.', 'am', ['am', 'is', 'do'], 'Eu geralmente vou de escada, mas hoje estou indo de elevador.', '🪜🛗'),
  g('Lily ___ in the pool right now.', 'is swimming', ['swims', 'is swimming', 'swim'], 'A Lily está nadando na piscina agora.', '🏊‍♀️'),
  g('My dad ___ coffee every morning.', 'drinks', ['drinks', 'is drinking', 'drink'], 'O meu pai toma café toda manhã.', '☕'),
  g('Shh! The baby ___ now.', 'is sleeping', ['sleeps', 'is sleeping', 'sleeping'], 'Psiu! O bebê está dormindo agora.', '👶💤'),
  g('We ___ in a hotel every summer.', 'stay', ['stay', 'are staying', 'stays'], 'Nós ficamos em um hotel todo verão.', '🏨☀️'),
  g('What ___ you doing now? I am calling Grandma.', 'are', ['are', 'do', 'is'], 'O que você está fazendo agora? Estou ligando para a vovó.', '📞👵'),
  g('___ the hotel have a pool?', 'Does', ['Does', 'Do', 'Is'], 'O hotel tem piscina?', '🏊‍♀️❓'),
  g('The key is ___ the table, next to the lamp.', 'on', ['on', 'in', 'at'], 'A chave está em cima da mesa, ao lado do abajur.', '🔑💡'),
]
const HOTEL_SENT = [
  s('We are staying in a hotel this week', 'Nós estamos hospedados em um hotel esta semana', '🏨', 'bounce'),
  s('My brother is resting on the sofa now', 'O meu irmão está descansando no sofá agora', '🛋️', 'sleep', '💤'),
  s('The kids are swimming in the pool now', 'As crianças estão nadando na piscina agora', '🏊‍♀️', 'swim'),
  s('I usually close the window at night', 'Eu geralmente fecho a janela à noite', '🔒', 'bounce'),
  s('I share a room with my sister', 'Eu divido um quarto com a minha irmã', '🤝', 'bounce'),
  s('We take the stairs every morning', 'Nós vamos de escada toda manhã', '🪜', 'climb'),
  s('What are you doing in your room?', 'O que você está fazendo no seu quarto?', '❓', 'wiggle'),
  s('There is a beautiful view from our room', 'Tem uma vista linda do nosso quarto', '🌄', 'bounce'),
]
const WORLD_HOTEL = place({
  id: 'l3-hotel', place: 'Hotel', placeEmoji: '🏨', title: 'Hotel Life', subtitle: 'Vida de Hotel',
  theme: 'home', deco: ['🛎️', '🔑', '🛏️', '🌙'],
  lessons: sixLessons({
    id: 'l3-hotel', words1: HOTEL, words2: HOTEL_VERBS, gaps: HOTEL_GAPS, sentences: HOTEL_SENT, review: AIRPORT,
    titles: { w1: 'No hotel', w2: 'Ações', gr: 'Agora x Sempre' }, icons: { w1: '🔑', w2: '🧹' },
  }),
})

/* ---------- 3. Train station: want to / need to + verb ---------- */
const TRANSPORT = [
  w('train', 'trem', '🚆'), w('station', 'estação', '🚉'), w('track', 'trilho', '🛤️'), w('bridge', 'ponte', '🌉'),
  w('subway', 'metrô', '🚇'), w('taxi', 'táxi', '🚕'), w('bus', 'ônibus', '🚍'), w('clock', 'relógio (de parede)', '🕰️'),
]
const TIME_PLACE = [
  w('early', 'cedo', '🐓'), w('late', 'atrasado / tarde', '⌛'), w('next', 'próximo', '⏭️'), w('last', 'último', '🔚'),
  w('far', 'longe', '🔭'), w('near', 'perto', '📌'), w('city', 'cidade', '🏙️'),
]
const STATION_GAPS = [
  g('I want ___ take the train to the city.', 'to', ['to', 'for', 'of'], 'Eu quero pegar o trem para a cidade.', '🚆🏙️'),
  g('Do you want to ___ the subway?', 'take', ['take', 'taking', 'takes'], 'Você quer pegar o metrô?', '🚇'),
  g('We ___ to hurry. The train is leaving!', 'need', ['need', 'needs', 'needing'], 'Precisamos correr. O trem está saindo!', '🚆💨'),
  g('My sister ___ to sit next to the window.', 'wants', ['want', 'wants', 'wanting'], 'A minha irmã quer sentar perto da janela.', '👧🪟'),
  g("I don't want ___ the bus. It is very slow.", 'to take', ['to take', 'take', 'taking'], 'Eu não quero pegar o ônibus. Ele é muito lento.', '🚍🐌'),
  g('Is the station far ___ here?', 'from', ['from', 'of', 'to'], 'A estação fica longe daqui?', '🚉🔭'),
  g('The next train ___ at six fifteen.', 'leaves', ['leave', 'leaves', 'leaving'], 'O próximo trem sai às seis e quinze.', '🕰️'),
  g('Hurry! We ___ late for school.', 'are', ['are', 'is', 'have'], 'Rápido! Estamos atrasados para a escola.', '⌛🏫'),
]
const STATION_SENT = [
  s('I want to take the train to the city', 'Eu quero pegar o trem para a cidade', '🚆', 'walk'),
  s('Do you want to ride the subway?', 'Você quer andar de metrô?', '🚇', 'run'),
  s('We need to buy two tickets first', 'Nós precisamos comprar duas passagens primeiro', '🎫', 'bounce'),
  s("The last train leaves at eleven o'clock", 'O último trem sai às onze horas', '🔚', 'run'),
  s("The station is near my grandma's house", 'A estação fica perto da casa da minha avó', '📌', 'walk'),
  s('My dad wants to take a taxi', 'O meu pai quer pegar um táxi', '🚕', 'wiggle'),
  s("We don't want to be late again", 'Nós não queremos chegar atrasados de novo', '⌛', 'run'),
  s('The train is crossing a long bridge now', 'O trem está atravessando uma ponte longa agora', '🌉', 'run'),
]
const WORLD_STATION = place({
  id: 'l3-station', place: 'Estação de trem', placeEmoji: '🚉', title: 'Trains & City', subtitle: 'Trens e Cidade',
  theme: 'town', deco: ['🚆', '🏙️', '🕰️', '🌉'],
  lessons: sixLessons({
    id: 'l3-station', words1: TRANSPORT, words2: TIME_PLACE, gaps: STATION_GAPS, sentences: STATION_SENT, review: HOTEL,
    titles: { w1: 'Transportes', w2: 'Quando e onde', gr: 'Want to / Need to' }, icons: { w1: '🚆', w2: '⏭️' },
  }),
})

/* ---------- 4. Mall: some / any, how much / how many ---------- */
const MONEY = [
  w('money', 'dinheiro', '💵'), w('coin', 'moeda', '🪙'), w('wallet', 'carteira', '👛'), w('price', 'preço', '🏷️'),
  w('receipt', 'recibo / nota', '🧾'), w('gift', 'presente', '🎁'), w('cart', 'carrinho (de compras)', '🛒'),
]
const STORE = [
  w('bag', 'bolsa', '👜'), w('ring', 'anel', '💍'), w('hat', 'chapéu', '👒'), w('boots', 'botas', '👢'),
  w('shorts', 'bermuda / short', '🩳'), w('sandals', 'sandálias', '👡'), w('card', 'cartão', '💳'), w('mirror', 'espelho', '🪞'),
]
const MALL_GAPS = [
  g('Do you have ___ money in your wallet?', 'any', ['any', 'some', 'a'], 'Você tem algum dinheiro na carteira?', '👛'),
  g('I want to buy ___ new sandals.', 'some', ['some', 'any', 'a'], 'Eu quero comprar umas sandálias novas.', '👡'),
  g("There aren't ___ red hats in this store.", 'any', ['any', 'some', 'no'], 'Não tem nenhum chapéu vermelho nesta loja.', '👒'),
  g('How ___ is this ring?', 'much', ['much', 'many', 'old'], 'Quanto custa este anel?', '💍'),
  g('How ___ coins do you have?', 'many', ['many', 'much', 'old'], 'Quantas moedas você tem?', '🪙'),
  g('How much ___ these shorts cost?', 'do', ['do', 'does', 'are'], 'Quanto custa esta bermuda?', '🩳'),
  g('Mom ___ paying with her card now.', 'is', ['is', 'are', 'does'], 'A mamãe está pagando com o cartão agora.', '💳'),
  g("I ___ want this hat. It is too big.", "don't", ["don't", "doesn't", 'not'], 'Eu não quero este chapéu. Ele é grande demais.', '👒🙅'),
]
const MALL_SENT = [
  s('How much is this blue bag?', 'Quanto custa esta bolsa azul?', '👜', 'bounce'),
  s('I want to buy a gift for Mom', 'Eu quero comprar um presente para a mamãe', '🎁', 'walk'),
  s('Do you have any coins in your wallet?', 'Você tem moedas na carteira?', '🪙', 'wiggle'),
  s('We need some new sandals for summer', 'Nós precisamos de sandálias novas para o verão', '👡', 'walk'),
  s("There aren't any boots in my size", 'Não tem nenhuma bota do meu tamanho', '👢', 'wiggle'),
  s('How many hats are in the cart?', 'Quantos chapéus tem no carrinho?', '🛒', 'bounce'),
  s('Dad is looking at the price now', 'O papai está olhando o preço agora', '🏷️', 'read'),
  s('Can I pay with a card, please?', 'Posso pagar com cartão, por favor?', '💳', 'bounce'),
]
const WORLD_MALL = place({
  id: 'l3-mall', place: 'Shopping', placeEmoji: '🛍️', title: 'Shopping & Money', subtitle: 'Compras e Dinheiro',
  theme: 'town', deco: ['🛍️', '💳', '🎁', '🏷️'],
  lessons: sixLessons({
    id: 'l3-mall', words1: MONEY, words2: STORE, gaps: MALL_GAPS, sentences: MALL_SENT, review: TRANSPORT,
    titles: { w1: 'Dinheiro', w2: 'Na loja', gr: 'Some / Any · How much' }, icons: { w1: '💵', w2: '👜' },
  }),
})

/* ---------- 5. Movie theater: like / love / hate / enjoy + -ing ---------- */
const MOVIES = [
  w('movie', 'filme', '🎬'), w('popcorn', 'pipoca', '🍿'), w('screen', 'tela', '📽️'), w('actor', 'ator', '🧑‍🎤'),
  w('hero', 'herói', '🦸'), w('candy', 'bala / doce', '🍬'), w('soda', 'refrigerante', '🥤'), w('dark', 'escuro', '🌑'),
]
const OPINIONS = [
  w('awesome', 'demais (incrível)', '🤩'), w('amazing', 'impressionante', '😮'), w('silly', 'bobo', '🤪'), w('loud', 'alto (barulhento)', '🔊'),
  w('terrible', 'péssimo', '😖'), w('interesting', 'interessante', '🤔'), w('laugh', 'rir', '😆'), w('clap', 'aplaudir', '👏'),
]
const CINEMA_GAPS = [
  g('I love ___ movies with my family.', 'watching', ['watching', 'watch', 'watches'], 'Eu adoro assistir filmes com a minha família.', '🎬'),
  g('Ben hates ___ in the first row.', 'sitting', ['sitting', 'sit', 'sits'], 'O Ben odeia sentar na primeira fileira.', '💺'),
  g('Lily ___ eating popcorn at the movies.', 'likes', ['likes', 'like', 'liking'], 'A Lily gosta de comer pipoca no cinema.', '🍿'),
  g('We enjoy ___ at silly movies.', 'laughing', ['laughing', 'laugh', 'to laugh'], 'Nós gostamos de rir com filmes bobos.', '😆'),
  g("I don't like ___ in line.", 'waiting', ['waiting', 'wait', 'waits'], 'Eu não gosto de esperar na fila.', '🧍'),
  g('The movie is ___. Everybody is clapping!', 'awesome', ['awesome', 'terrible', 'boring'], 'O filme é incrível. Todo mundo está aplaudindo!', '👏'),
  g('___ your brother like cartoons?', 'Does', ['Does', 'Do', 'Is'], 'O seu irmão gosta de desenhos animados?', '📺'),
  g('The movie starts ___ seven thirty.', 'at', ['at', 'in', 'on'], 'O filme começa às sete e meia.', '🕢'),
]
const CINEMA_SENT = [
  s('I love eating popcorn at the movies', 'Eu adoro comer pipoca no cinema', '🍿', 'eat'),
  s('My sister hates sitting near the screen', 'A minha irmã odeia sentar perto da tela', '📽️', 'wiggle'),
  s('Do you like watching movies with friends?', 'Você gosta de assistir filmes com os amigos?', '🎬', 'bounce'),
  s('Everybody is laughing at the silly hero', 'Todo mundo está rindo do herói bobo', '🦸', 'dance'),
  s('Ben enjoys drinking soda during the movie', 'O Ben gosta de tomar refrigerante durante o filme', '🥤', 'drink'),
  s('The actor is very funny in this movie', 'O ator é muito engraçado neste filme', '🧑‍🎤', 'dance'),
  s("We don't like talking during the movie", 'Nós não gostamos de conversar durante o filme', '🤫', 'wiggle'),
  s('What kind of movies do you like?', 'De que tipo de filme você gosta?', '🤔', 'bounce'),
]
const WORLD_CINEMA = place({
  id: 'l3-cinema', place: 'Cinema', placeEmoji: '🎬', title: 'Movie Time', subtitle: 'Hora do Filme',
  theme: 'night', deco: ['🍿', '🎬', '⭐', '🎟️'],
  lessons: sixLessons({
    id: 'l3-cinema', words1: MOVIES, words2: OPINIONS, gaps: CINEMA_GAPS, sentences: CINEMA_SENT, review: MONEY,
    titles: { w1: 'No cinema', w2: 'Opiniões', gr: 'Love / Hate + -ing' }, icons: { w1: '🍿', w2: '🤩' },
  }),
})

/* ---------- 6. Amusement park: comparatives (-er than, more ... than) ---------- */
const RIDES = [
  w('roller coaster', 'montanha-russa', '🎢'), w('carousel', 'carrossel', '🎠'), w('Ferris wheel', 'roda-gigante', '🎡'),
  w('balloon', 'balão', '🎈'), w('target', 'alvo', '🎯'), w('prize', 'prêmio', '🎖️'), w('magic', 'mágica', '🪄'),
]
const SIZES = [
  w('big', 'grande', '🐘'), w('small', 'pequeno', '🐜'), w('tall', 'alto (pessoa, prédio)', '🦒'), w('fast', 'rápido', '🚀'),
  w('slow', 'lento', '🐌'), w('high', 'alto (lá em cima)', '🔝'), w('long', 'comprido / longo', '🐍'), w('strong', 'forte', '🦍'),
]
const FUNPARK_GAPS = [
  g('The roller coaster is ___ than the carousel.', 'faster', ['faster', 'fast', 'more fast'], 'A montanha-russa é mais rápida que o carrossel.', '🎢🎠'),
  g('The Ferris wheel is higher ___ the trees.', 'than', ['than', 'that', 'then'], 'A roda-gigante é mais alta que as árvores.', '🎡🌳'),
  g('My brother is ___ than me.', 'taller', ['taller', 'more tall', 'tall'], 'O meu irmão é mais alto que eu.', '🦒'),
  g('This line is ___ than that line.', 'longer', ['longer', 'more long', 'long'], 'Esta fila é mais longa que aquela fila.', '🚶‍♀️🚶🚶‍♂️'),
  g('An elephant is ___ than a mouse.', 'bigger', ['bigger', 'biger', 'more big'], 'Um elefante é maior que um rato.', '🐘🐭'),
  g('The magic show is ___ exciting than the carousel.', 'more', ['more', 'most', 'very'], 'O show de mágica é mais emocionante que o carrossel.', '🪄'),
  g('Look! Lily ___ riding the carousel.', 'is', ['is', 'are', 'does'], 'Olha! A Lily está andando no carrossel.', '🎠'),
  g('How ___ do you go to the amusement park? Once a year.', 'often', ['often', 'many', 'much'], 'Com que frequência você vai ao parque de diversões? Uma vez por ano.', '🎡📅'),
]
const FUNPARK_SENT = [
  s('The roller coaster is faster than the carousel', 'A montanha-russa é mais rápida que o carrossel', '🎢', 'run'),
  s('Is your brother taller than you?', 'O seu irmão é mais alto que você?', '🦒', 'jump'),
  s('This balloon is bigger than my head', 'Este balão é maior que a minha cabeça', '🎈', 'bounce'),
  s('The Ferris wheel is higher than the roller coaster', 'A roda-gigante é mais alta que a montanha-russa', '🎡', 'fly'),
  s('I want to win a prize today', 'Eu quero ganhar um prêmio hoje', '🎖️', 'dance'),
  s('The magic show is more exciting than the movie', 'O show de mágica é mais emocionante que o filme', '🪄', 'wiggle'),
  s('A snail is slower than a turtle', 'Um caracol é mais lento que uma tartaruga', '🐌', 'walk'),
  s('My little sister is riding the carousel now', 'A minha irmãzinha está andando no carrossel agora', '🎠', 'bounce'),
]
const WORLD_FUNPARK = place({
  id: 'l3-funpark', place: 'Parque de diversões', placeEmoji: '🎢', title: 'Rides & Games', subtitle: 'Brinquedos e Jogos',
  theme: 'day', deco: ['🎡', '🎠', '🎈', '🎪'],
  lessons: sixLessons({
    id: 'l3-funpark', words1: RIDES, words2: SIZES, gaps: FUNPARK_GAPS, sentences: FUNPARK_SENT, review: MOVIES,
    titles: { w1: 'Brinquedos', w2: 'Comparando', gr: 'Bigger than' }, icons: { w1: '🎡', w2: '📏' },
  }),
})

/* ---------- 7. Mountain lookout: weather now, seasons, more ... than, better / worse ---------- */
const SEASONS = [
  w('spring', 'primavera', '🌸'), w('summer', 'verão', '🌞'), w('fall', 'outono', '🍂'), w('winter', 'inverno', '⛄'),
  w('mountain', 'montanha', '🏔️'), w('snow', 'neve', '❄️'), w('fog', 'neblina', '🌫️'), w('sky', 'céu', '🌤️'),
]
const WEATHER = [
  w('warm', 'morno / quentinho', '🌡️'), w('cool', 'fresco', '🌬️'), w('wet', 'molhado', '💦'), w('dry', 'seco', '🏜️'),
  w('rain', 'chuva', '☔'), w('ice', 'gelo', '🧊'), w('sunset', 'pôr do sol', '🌇'), w('thunder', 'trovão', '🌩️'),
]
const MOUNTAIN_GAPS = [
  g('Winter is ___ than fall.', 'colder', ['colder', 'more cold', 'cold'], 'O inverno é mais frio que o outono.', '⛄🍂'),
  g('Summer is ___ than spring.', 'hotter', ['hotter', 'hoter', 'more hot'], 'O verão é mais quente que a primavera.', '🌞🌸'),
  g('Today the weather is ___ than yesterday.', 'better', ['better', 'gooder', 'more good'], 'Hoje o tempo está melhor do que ontem.', '🌤️'),
  g("The fog is ___ than the rain. I can't see anything!", 'worse', ['worse', 'badder', 'more bad'], 'A neblina está pior que a chuva. Não consigo ver nada!', '🌫️'),
  g('The mountain is more beautiful ___ the city.', 'than', ['than', 'that', 'of'], 'A montanha é mais bonita que a cidade.', '🏔️🏙️'),
  g('Look outside! It ___ snowing.', 'is', ['is', 'are', 'does'], 'Olha lá fora! Está nevando.', '❄️'),
  g('It ___ a lot here in the summer.', 'rains', ['rains', 'raining', 'is rain'], 'Chove muito aqui no verão.', '☔'),
  g('In the fall, the leaves are ___ the ground.', 'on', ['on', 'in', 'at'], 'No outono, as folhas ficam no chão.', '🍂'),
]
const MOUNTAIN_SENT = [
  s('It is snowing on the mountain right now', 'Está nevando na montanha agora', '❄️', 'wiggle'),
  s('Spring is warmer than winter in Brazil', 'A primavera é mais quente que o inverno no Brasil', '🌸', 'dance'),
  s('The sunset is more beautiful from the mountain', 'O pôr do sol é mais bonito da montanha', '🌇', 'bounce'),
  s('Is it raining in your city today?', 'Está chovendo na sua cidade hoje?', '☔', 'wiggle'),
  s('The weather is cooler in the fall', 'O tempo fica mais fresco no outono', '🍂', 'walk'),
  s('This summer is hotter than last summer', 'Este verão está mais quente que o verão passado', '🌞', 'bounce'),
  s('We never see snow in our city', 'Nós nunca vemos neve na nossa cidade', '🏙️', 'wiggle'),
  s('Hot chocolate is better on cold days', 'Chocolate quente é melhor nos dias frios', '🍫', 'drink'),
]
const WORLD_MOUNTAIN = place({
  id: 'l3-mountain', place: 'Mirante da montanha', placeEmoji: '🏔️', title: 'Weather & Seasons', subtitle: 'Clima e Estações',
  theme: 'weather', deco: ['🌸', '🍂', '❄️', '🌤️'],
  lessons: sixLessons({
    id: 'l3-mountain', words1: SEASONS, words2: WEATHER, gaps: MOUNTAIN_GAPS, sentences: MOUNTAIN_SENT, review: SIZES,
    titles: { w1: 'Estações', w2: 'O tempo', gr: 'Better / Worse' }, icons: { w1: '🍂', w2: '🌡️' },
  }),
})

/* ---------- 8. Snack bar & ice cream shop: polite requests and prices ---------- */
const SNACKS = [
  w('hamburger', 'hambúrguer', '🍔'), w('donut', 'rosquinha (donut)', '🍩'), w('waffle', 'waffle', '🧇'), w('pie', 'torta', '🥧'),
  w('cupcake', 'bolinho (cupcake)', '🧁'), w('lemonade', 'limonada', '🍋'), w('ice cream', 'sorvete', '🍦'), w('pretzel', 'pretzel', '🥨'),
]
const FLAVORS = [
  w('strawberry', 'morango', '🍓'), w('chocolate', 'chocolate', '🍫'), w('vanilla', 'baunilha', '🍨'), w('cherry', 'cereja', '🍒'),
  w('honey', 'mel', '🍯'), w('ketchup', 'ketchup', '🥫'), w('napkin', 'guardanapo', '🧻'), w('dollar', 'dólar', '💲'),
]
const SNACK_GAPS = [
  g('___ I have a chocolate donut, please?', 'Can', ['Can', 'Do', 'Am'], 'Posso pedir um donut de chocolate, por favor?', '🍩'),
  g("I'd ___ a strawberry milkshake, please.", 'like', ['like', 'want', 'likes'], 'Eu gostaria de um milk-shake de morango, por favor.', '🍓🥤'),
  g('___ you pass me a napkin, please?', 'Could', ['Could', 'Do', 'Are'], 'Você poderia me passar um guardanapo, por favor?', '🧻'),
  g('Would you ___ some ketchup?', 'like', ['like', 'want to', 'likes'], 'Você quer um pouco de ketchup?', '🥫'),
  g('How much ___ the waffles?', 'are', ['are', 'is', 'do'], 'Quanto custam os waffles?', '🧇'),
  g("We don't have ___ cherry pie today.", 'any', ['any', 'some', 'a'], 'Não temos torta de cereja hoje.', '🍒🥧'),
  g('The ice cream ___ three dollars.', 'costs', ['costs', 'cost', 'costing'], 'O sorvete custa três dólares.', '🍦💲'),
  g('What flavor ___ your sister want?', 'does', ['does', 'do', 'is'], 'Que sabor a sua irmã quer?', '🍨'),
]
const SNACK_SENT = [
  s('Can I have a hamburger and fries, please?', 'Posso pedir um hambúrguer com batata frita, por favor?', '🍔', 'eat'),
  s("I'd like a strawberry ice cream, please", 'Eu gostaria de um sorvete de morango, por favor', '🍓', 'eat'),
  s('Could you give me a napkin, please?', 'Você poderia me dar um guardanapo, por favor?', '🧻', 'bounce'),
  s('Would you like some honey on your waffle?', 'Você quer um pouco de mel no seu waffle?', '🍯', 'eat'),
  s('How much is the cherry pie?', 'Quanto custa a torta de cereja?', '🥧', 'bounce'),
  s('The lemonade costs two dollars and fifty cents', 'A limonada custa dois dólares e cinquenta centavos', '🍋', 'drink'),
  s('Do you have any vanilla cupcakes today?', 'Vocês têm cupcakes de baunilha hoje?', '🧁', 'wiggle'),
  s('My brother wants a pretzel and a lemonade', 'O meu irmão quer um pretzel e uma limonada', '🥨', 'eat'),
]
const WORLD_SNACKBAR = place({
  id: 'l3-snackbar', place: 'Lanchonete e sorveteria', placeEmoji: '🍦', title: 'Snacks & Treats', subtitle: 'Lanches e Doces',
  theme: 'food', deco: ['🍔', '🍩', '🧇', '🍓'],
  lessons: sixLessons({
    id: 'l3-snackbar', words1: SNACKS, words2: FLAVORS, gaps: SNACK_GAPS, sentences: SNACK_SENT, review: SEASONS,
    titles: { w1: 'Lanches', w2: 'Sabores', gr: "Can I have...? I'd like..." }, icons: { w1: '🍔', w2: '🍓' },
  }),
})

export const WORLDS = [WORLD_AIRPORT, WORLD_HOTEL, WORLD_STATION, WORLD_MALL, WORLD_CINEMA, WORLD_FUNPARK, WORLD_MOUNTAIN, WORLD_SNACKBAR]
