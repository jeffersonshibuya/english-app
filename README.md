# English Quest

Jogo para as crianças praticarem inglês: 6 mundos com 6 fases cada, ditado, estrelas, medalhas, sequência de dias, missão do dia, pontos trocados por prêmios reais, quebra-cabeças, treino dos erros e um perfil por jogador. O progresso fica salvo no próprio navegador (localStorage), sem login.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em dist/
```

### Jogar no tablet pelo Wi-Fi de casa

No computador (com Node.js instalado), dentro desta pasta:

```bash
npm install      # só na primeira vez
npm run casa
```

O terminal mostra um endereço "Network", por exemplo `http://192.168.0.15:4173`. Abra esse endereço no navegador do tablet (no mesmo Wi-Fi). O computador precisa ficar ligado com o comando rodando. O progresso fica salvo no navegador do tablet.

## Jogos

- Nas fases: completar a palavra, ache o erro (figura + palavra escrita errado), jogo da memória (figura e nome), caça-palavras e cruzadinha, além dos desafios anteriores.
- **Sala de jogos** (botão 🎮 no mapa): jogar livremente memória, caça-palavras, cruzadinha, ache o erro e complete a palavra com as palavras do mundo atual.
- Nos campos de digitar aparece o contador "digitado / total" (laranja enquanto falta, verde quando bate, vermelho se passar).

## App no celular (PWA)

O jogo pode ser instalado como app: ícone da coruja na tela inicial, tela cheia sem barra do navegador e funcionamento offline depois da primeira abertura.

- **iPhone/iPad:** abra no Safari → Compartilhar ⬆️ → "Adicionar à Tela de Início".
- **Android:** abra no Chrome → menu ⋮ → "Instalar app". Para a instalação completa e o modo offline, o Android exige o site em HTTPS (ou localhost).
- Na tela de jogadores há o botão "📲 Instalar o app", que mostra esses passos ou abre o pedido de instalação do próprio navegador.

Arquivos: `public/manifest.webmanifest`, `public/sw.js` (cache offline) e `public/icons/`. Ao mudar o `sw.js`, troque a versão em `CACHE` para os aparelhos pegarem a atualização.

## Recompensas

- **Jornada pela cidade:** a tela inicial é um mapa com 9 lugares em ordem (Primeiros passos, Zoológico, Casa, Mercado, Escola, Vizinhança, Festa, Loja de roupas, Centro da cidade). Cada lugar tem 6 fases e abre quando o anterior termina (ou se a criança já tem estrelas nele). Os nomes dos lugares ficam em `PLACES`, em `src/data/worlds.js`.
- **Revisão espaçada:** cada palavra ou frase acertada volta depois de 1, 3, 7, 15 e 30 dias; um erro faz ela recomeçar. A Missão do dia começa pelas revisões do dia (o número aparece no botão). Código em `src/lib/srs.js`.
- **Dificuldade que se ajusta:** com as últimas 40 respostas, se a criança acerta menos de 60% as fases trocam digitação por letras e ditado por blocos ("Com ajuda"); acima de 90% fica mais difícil ("Desafio").
- **Historinhas:** cada lugar tem uma história narrada em quadrinhos com 3 perguntas de compreensão (`src/data/stories.js`). Abre com estrelas na fase 3 do lugar; também ficam na Sala de jogos. Sem erros na primeira vez vale 10 pontos.
- **Sons das letras e Fale em inglês:** na Sala de jogos. O jogo de falar usa o reconhecimento de voz do navegador (Chrome, Edge, Safari) e só aparece onde funciona; nunca conta como erro.
- **Missão em casa:** uma tarefa por dia para usar o inglês na vida real (`src/data/home.js`). A criança toca em "Fiz!", o pedido vai para Área dos pais > Prêmios e, quando os pais confirmam, ela ganha 10 pontos.
- **Meta da família:** os pontos dos irmãos somam juntos para um prêmio da família (padrão: Cinema em família, 1500), sem diminuir o saldo de cada um. Os pais mudam a meta em "Pais: editar prêmios".
- **Pontos e prêmios:** a criança ganha pontos estudando e troca por prêmios reais na tela "Prêmios" (botão 🎁 no rodapé). Regras em `src/data/points.js`:
  - 5 pontos por estrela nova numa fase (3 estrelas na primeira vez = 15).
  - 20 pontos na Missão do dia e 30 de bônus a cada 7 dias seguidos jogando.
  - Jogos (2), treino dos erros (5) e repetir fase já com 3 estrelas (1) somam no máximo 15 pontos por dia, para ninguém "farmar" pontos.
  - Prêmios padrão: sorvete 150, bicicleta no parque 200, açaí 250, escolher o jantar 300, brinquedo até R$ 10 400, até R$ 20 800, até R$ 50 1800. Estudando todo dia dá uns 40 a 60 pontos por dia: o sorvete sai em poucos dias e o brinquedo de R$ 50 em umas 5 a 6 semanas.
  - Trocar um prêmio envia um pedido; os pontos ficam guardados até os pais confirmarem em Área dos pais > Prêmios (protegida pelo PIN). Lá também se muda a lista de prêmios e a meta da família.
  - A criança pode pedir um prêmio novo ("Quer um prêmio diferente?"). Os pais aprovam dizendo quantos pontos vale (o prêmio aparece só para ela) ou recusam com um motivo. Os pais também podem dar pontos extras em Crianças > criança > Dar pontos.
- **Quebra-cabeça:** fica na Sala de jogos. Cada mundo tem uma figura de 9 peças; cada estrela ganha no mundo vale 1 peça, e a Missão do dia dá 1 peça bônus. Cada peça traz uma palavra em inglês e cada lugar mostra uma figura.
- **Missão do dia:** 7 desafios misturados do que a criança já jogou. Uma vez por dia dá peça bônus.
- **Nuvem:** o progresso fica guardado na conta da família (Ajustes → Nuvem da família).

## Áudio (gratuito)

O jogo fala de três jeitos, nesta ordem:

1. **Arquivos MP3 seus** em `public/audio/`, se existirem.
2. **Voz neural grátis do Microsoft Edge** (Jenny ou Aria "Natural"): abrindo o jogo no Edge, ela é usada automaticamente.
3. A voz padrão do navegador, nos outros casos.

Para usar arquivos próprios (gravados por vocês, ou baixados de um banco gratuito com licença que permita o uso):

```bash
npm run audio:list   # gera audio-list.csv: cada palavra/frase e o nome de arquivo esperado
# coloque os MP3 em public/audio/ com esses nomes, por exemplo cat.mp3, the-cat-is-sleeping.mp3
npm run audio        # liga os arquivos ao jogo (public/audio/manifest.json) e mostra o que falta
npm run build
```

Não precisa ter todos: o que não tiver arquivo usa a voz do navegador. Use MP3, que funciona também no iPad e no iPhone.

## Sincronizar entre aparelhos (conta da família)

O jogo continua funcionando offline. Na tela de perfis, **☁️ Salvar na nuvem** (área dos pais) liga o aparelho à conta Google dos pais (Neon Auth). Depois disso, cada mudança vira um registro numa fila no aparelho; com internet, a fila vai para o banco pela Data API do Neon e os registros dos outros aparelhos voltam. Regras: pontos = soma do que foi ganho menos os prêmios trocados; estrelas = a maior; dias, medalhas e missões = todos; revisão, erros, nomes e configurações = a mudança mais recente. Código: `src/lib/sync.js`, `src/lib/auth.js`, `src/lib/useCloudSync.js`. Testes: `npm run test:sync`.

Cada família só vê os próprios dados: as regras de acesso (RLS) estão em `db/schema.js` e são aplicadas pelo próprio Postgres.

Banco (Neon Postgres, versões com Drizzle):

1. No Neon, ative a **Data API** com **Use Neon Auth** (ela cria o papel `authenticated` e a função `auth.user_id()`, que as migrações usam).
2. Copie `.env.example` para `.env` e cole a connection string do Neon em `DATABASE_URL` (o `.env` não vai para o git).
3. `npm run db:migrate` aplica as versões de `db/migrations`. Use sempre `migrate` (não `drizzle-kit push`).
4. Para mudar o banco: edite `db/schema.js`, rode `npm run db:generate` e depois `npm run db:migrate`.

Num aparelho novo, entre na conta antes de criar jogadores: os jogadores que já existem aparecem sozinhos.

Dois responsáveis na mesma família (por exemplo pai e mãe, cada um com sua conta Google):

1. Na Área dos pais → Família, digite o **e-mail Google** do outro responsável e toque em **Convidar** (vale 7 dias, uma vez só).
2. Mande o link pelo botão **Enviar por e-mail** (abre o seu app de e-mail), **Compartilhar** (WhatsApp etc.) ou **Copiar link**.
3. A pessoa abre o link, entra com aquele Google e já cai na família. Mesmo sem o link, ao entrar pela primeira vez com aquele e-mail, ela entra sozinha.
4. Depois de atualizar, rode `npm run db:migrate` e, no Neon, Data API → **Refresh schema cache**.
3. Esse aparelho passa a usar a família de quem convidou (os jogadores dele também vão para ela). O que essa conta tinha enviado antes fica guardado, mas não aparece mais.

O banco cuida disso sozinho (migrações `0003` a `0005`: tabela `family_members`, tabela `invites` e gatilhos que conferem o código). Depois de atualizar o código, rode `npm run db:migrate` de novo.

## Estrutura

- `src/data/levels/`: todo o conteúdo, um nível por pasta (`l1/` … `l5/`). Como escrever um nível novo: `src/data/levels/CONTENT-GUIDE.md`. Lista de níveis, dificuldade e regras da prova: `src/data/levels/index.js`.
- `src/lib/levels.js`: em que nível a criança está, desbloqueio e resultado da prova.
- `src/data/medals.js`: as medalhas.
- `src/data/puzzles.js`: as figuras dos quebra-cabeças.
- `src/challenges/`: tipos de desafio (ouvir e escolher, soletrar com letras, digitar, verbo animado, montar frase, completar lacuna, ditado, completar a palavra, ache o erro, memória, caça-palavras, cruzadinha).
- `src/components/`: perfis, mapa de mundos, fase, resultado, medalhas, mascote, cena animada.
- `src/lib/`: voz (arquivos gravados ou voz do navegador), efeitos sonoros, armazenamento.
- `scripts/audio.mjs`: lista os áudios esperados e liga os arquivos MP3 ao jogo.

## Níveis

Cada nível tem a própria jornada (lugares com 6 lições), Sala de jogos, Montar frases, diálogos, historinhas e missões em casa. No fim da trilha fica o **Castelo da prova**: abre quando todos os lugares estão completos e a média é de 2 estrelas; passa com 80% (ou 90% para pular o nível sem jogar as lições). Ao passar, o próximo nível abre, com cerimônia, certificado, medalha e 150 pontos.

| Nível | Nome | CEFR | Foco |
| --- | --- | --- | --- |
| 1 | Explorador | Pre-A1 | se apresentar, frases de 3 a 5 palavras |
| 2 | Aventureiro | A1 | presente completo, perguntas, rotina e gostos |
| 3 | Viajante | A1+ | presente contínuo, comparativos, pedidos |
| 4 | Herói | A2 | passado (was/were, regulares e irregulares) |
| 5 | Mestre | A2+ | futuro, superlativos, should/must, opiniões |

Para adicionar um nível: crie `src/data/levels/l6/index.js` seguindo o guia, importe-o em `src/data/levels/index.js` e rode `npm run check:content -- L6` (precisa dar 0 erros). Telas e jogos não mudam. Ids de nível, lugar e lição nunca mudam depois de publicados, porque ficam nos saves e na nuvem.

## Mundos do Nível 1

1. Animals & Actions: animais, verbos de ação, "The cat is sleeping".
2. Family & Home: família, casa, he/she/my, is/are, on/in.
3. Food & Colors: comida, cores, like/likes, do/does.
4. School & Numbers: material escolar, números 1 a 20, have/has, idade.
5. My Day: rotina, dias da semana, presente simples com -s.
6. Questions & Feelings: sentimentos, What/Where/Who/When/How, respostas curtas.
