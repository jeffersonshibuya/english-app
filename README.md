# English Quest

Jogo para as crianças praticarem inglês: 6 mundos com 6 fases cada, ditado, estrelas, medalhas, sequência de dias, missão do dia, quebra-cabeças com prêmio, treino dos erros e um perfil por jogador. O progresso fica salvo no próprio navegador (localStorage), sem login.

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

- **Quebra-cabeça:** cada mundo tem uma figura de 9 peças. Cada estrela ganha no mundo vale 1 peça, e a Missão do dia dá 1 peça bônus. Cada peça traz uma palavra em inglês do mundo, e cada lugar do tabuleiro mostra uma figura: a criança precisa saber o que a palavra significa para encaixar a peça. Ao completar, aparece o prêmio.
- **Prêmio:** no quebra-cabeça, "Pais: escolher o prêmio" pede uma conta de multiplicação e deixa os pais escreverem o prêmio de cada mundo (vale para todos os jogadores do aparelho).
- **Missão do dia:** 7 desafios misturados do que a criança já jogou. Uma vez por dia dá peça bônus.
- **Backup:** na tela de jogadores, "Backup do progresso" mostra um código para copiar e colar em outro aparelho.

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

## Estrutura

- `src/data/world1.js` e `src/data/worlds.js`: todo o conteúdo (palavras, verbos, frases, lacunas e o plano de cada fase).
- `src/data/medals.js`: as medalhas.
- `src/data/puzzles.js`: as figuras dos quebra-cabeças.
- `src/challenges/`: tipos de desafio (ouvir e escolher, soletrar com letras, digitar, verbo animado, montar frase, completar lacuna, ditado, completar a palavra, ache o erro, memória, caça-palavras, cruzadinha).
- `src/components/`: perfis, mapa de mundos, fase, resultado, medalhas, mascote, cena animada.
- `src/lib/`: voz (arquivos gravados ou voz do navegador), efeitos sonoros, armazenamento.
- `scripts/audio.mjs`: lista os áudios esperados e liga os arquivos MP3 ao jogo.

## Mundos

1. Animals & Actions: animais, verbos de ação, "The cat is sleeping".
2. Family & Home: família, casa, he/she/my, is/are, on/in.
3. Food & Colors: comida, cores, like/likes, do/does.
4. School & Numbers: material escolar, números 1 a 20, have/has, idade.
5. My Day: rotina, dias da semana, presente simples com -s.
6. Questions & Feelings: sentimentos, What/Where/Who/When/How, respostas curtas.
