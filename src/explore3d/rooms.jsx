// The 3D places. Walls: back at z = -4, left at x = -5, right at x = 5; the camera looks in from the front.
// Each item: word (English), pt, the object, where it stands, and a hit box (local) that is easy to tap.
import * as O from './objects'
import { Box, Cyl } from './parts'

const L = [0, Math.PI / 2, 0] // on the left wall, facing the room
const R = [0, -Math.PI / 2, 0] // on the right wall

export const ROOMS = [
  {
    id: 'bedroom',
    view: [-0.4, 0.8, 1], // camera from the side opposite the door, so the door wall faces it
    name: 'Quarto',
    emoji: '🛏️',
    wall: '#ffe3ec',
    wallDot: '#ffc9da',
    side: '#fff0d9',
    floor: ['#e7b98a', '#c9925e'],
    items: [
      { word: 'bed', pt: 'cama', C: O.Bed, pos: [-3.0, 0, -2.3], hit: [2.4, 1.6, 3.1], hy: 0.8 },
      { word: 'pillow', pt: 'travesseiro', C: O.Pillow, pos: [-3.0, 0.83, -3.3], hit: [1.4, 0.45, 0.75], hy: 0.15 },
      { word: 'lamp', pt: 'abajur', C: O.Lamp, pos: [-1.25, 0.62, -3.45], hit: [0.8, 1.1, 0.8], hy: 0.5 },
      { word: 'book', pt: 'livro', C: O.Book, pos: [-2.6, 0.92, -1.6], rot: [0, 0.3, 0], hit: [0.8, 0.4, 1], hy: 0.1 },
      { word: 'window', pt: 'janela', C: O.WindowPane, pos: [0.9, 2.3, -3.93], hit: [2.4, 2, 0.3], hy: 0 },
      { word: 'clock', pt: 'relógio', C: O.Clock, pos: [-1.35, 2.85, -3.9], hit: [1, 1, 0.3], hy: 0 },
      { word: 'closet', pt: 'guarda-roupa', C: O.Closet, pos: [3.6, 0, -3.45], hit: [1.8, 2.8, 1], hy: 1.4 },
      { word: 'door', pt: 'porta', C: O.Door, pos: [4.94, 0, 1.3], rot: R, hit: [1.5, 2.7, 0.3], hy: 1.3 },
      { word: 'mirror', pt: 'espelho', C: O.Mirror, pos: [-4.92, 1.7, 2.1], rot: L, hit: [1.2, 1.8, 0.3], hy: 0 },
      { word: 'shelf', pt: 'prateleira', C: O.Shelf, pos: [-4.78, 2.4, 0.15], hit: [0.6, 0.8, 2.1], hy: 0.1 },
      { word: 'rug', pt: 'tapete', C: O.Rug, pos: [0.6, 0, 0.1], hit: [3.2, 0.08, 3.2], hy: 0.04 },
      { word: 'teddy bear', pt: 'urso de pelúcia', C: O.TeddyBear, pos: [1.2, 0.04, -0.2], rot: [0, -0.5, 0], hit: [0.9, 1.25, 0.8], hy: 0.6 },
      { word: 'ball', pt: 'bola', C: O.BallToy, pos: [-0.4, 0, 1.3], hit: [0.75, 0.75, 0.75], hy: 0.3 },
    ],
    decor: () => (
      <>
        <Box size={[0.85, 0.62, 0.7]} pos={[-1.25, 0.31, -3.45]} color="#c9925e" r={0.06} />
        <Box size={[0.6, 0.05, 0.02]} pos={[-1.25, 0.4, -3.09]} color="#9c6a43" r={0.01} />
        <Box size={[1.2, 0.5, 0.04]} pos={[2.6, 0.25, -3.96]} color="#ffffff" r={0.02} />
        {/* toy box */}
        <Box size={[1.1, 0.6, 0.7]} pos={[3.8, 0.3, -1.2]} color="#ffd27f" r={0.08} />
        <Box size={[0.2, 0.2, 0.2]} pos={[3.6, 0.72, -1.2]} color="#7fd1a0" r={0.04} />
        <Cyl r={0.12} h={0.3} pos={[4.0, 0.75, -1.1]} color="#7c4dff" />
      </>
    ),
  },
  {
    id: 'kitchen',
    view: [0.4, 0.8, 1], // camera from the side opposite the door, so the door wall faces it
    name: 'Cozinha',
    emoji: '🍳',
    wall: '#e3f6ea',
    wallDot: '#c8ead6',
    side: '#fff6dc',
    floor: ['#f4ead9', '#dcc9ad'],
    tiles: true,
    items: [
      { word: 'fridge', pt: 'geladeira', C: O.Fridge, pos: [3.9, 0, -3.35], hit: [1.35, 2.8, 1.1], hy: 1.4 },
      { word: 'stove', pt: 'fogão', C: O.Stove, pos: [2.45, 0, -3.45], hit: [1.35, 1.2, 1], hy: 0.6 },
      { word: 'sink', pt: 'pia', C: O.Sink, pos: [0.4, 0, -3.45], hit: [2, 1.5, 1], hy: 0.75 },
      { word: 'window', pt: 'janela', C: O.WindowPane, pos: [0.4, 2.45, -3.93], hit: [2.4, 2, 0.3], hy: 0 },
      { word: 'bread', pt: 'pão', C: O.Bread, pos: [-1.9, 1.08, -3.35], rot: [0, 0.3, 0], hit: [0.8, 0.45, 0.5], hy: 0.15 },
      { word: 'milk', pt: 'leite', C: O.Milk, pos: [-1.0, 1.08, -3.35], hit: [0.5, 0.8, 0.5], hy: 0.35 },
      { word: 'table', pt: 'mesa', C: O.Table, pos: [-0.8, 0, 0.3], hit: [2.5, 1.05, 1.6], hy: 0.52 },
      { word: 'chair', pt: 'cadeira', C: O.Chair, pos: [-2.55, 0, 0.3], rot: [0, -Math.PI / 2, 0], hit: [0.9, 1.5, 0.9], hy: 0.72 },
      { word: 'plate', pt: 'prato', C: O.Plate, pos: [-1.35, 1.06, 0.45], hit: [0.75, 0.25, 0.75], hy: 0.1 },
      { word: 'spoon', pt: 'colher', C: O.Spoon, pos: [-0.75, 1.06, 0.75], hit: [0.6, 0.22, 0.6], hy: 0.08 },
      { word: 'cup', pt: 'xícara', C: O.Cup, pos: [-0.35, 1.06, -0.05], hit: [0.55, 0.5, 0.5], hy: 0.2 },
      { word: 'apple', pt: 'maçã', C: O.Apple, pos: [0.05, 1.06, 0.6], hit: [0.5, 0.5, 0.5], hy: 0.2 },
      { word: 'banana', pt: 'banana', C: O.Banana, pos: [-1.55, 1.06, -0.1], hit: [0.7, 0.3, 0.6], hy: 0.1 },
      { word: 'door', pt: 'porta', C: O.Door, pos: [-4.94, 0, 1.6], rot: L, hit: [1.5, 2.7, 0.3], hy: 1.3 },
    ],
    decor: () => (
      <>
        <Box size={[1.9, 1.0, 0.95]} pos={[-1.5, 0.5, -3.45]} color="#ffe6c7" r={0.06} />
        <Box size={[2, 0.08, 1]} pos={[-1.5, 1.04, -3.45]} color="#f6f2ee" r={0.03} />
        <Box size={[0.03, 0.55, 0.02]} pos={[-1.5, 0.5, -2.97]} color="#e9c9a3" r={0.01} />
        <Box size={[1.9, 0.85, 0.5]} pos={[-1.5, 2.65, -3.7]} color="#ffd7a8" r={0.06} />
        <Box size={[0.03, 0.7, 0.02]} pos={[-1.5, 2.65, -3.44]} color="#e9b882" r={0.01} />
        <Cyl r={0.18} r2={0.14} h={0.3} pos={[4.3, 0.15, -1.6]} color="#ff8a65" />
        <mesh position={[4.3, 0.55, -1.6]} castShadow>
          <icosahedronGeometry args={[0.32, 1]} />
          <meshStandardMaterial color="#5fbf6f" roughness={0.8} flatShading />
        </mesh>
      </>
    ),
  },
  {
    id: 'classroom',
    view: [-0.4, 0.8, 1], // camera from the side opposite the door, so the door wall faces it
    name: 'Sala de aula',
    emoji: '🏫',
    wall: '#fff4cf',
    wallDot: '#ffe8a3',
    side: '#e8f1ff',
    floor: ['#d7c4f2', '#b9a3dd'],
    tiles: true,
    items: [
      { word: 'board', pt: 'quadro', C: O.Board, pos: [0, 2.25, -3.92], hit: [4.3, 1.9, 0.3], hy: 0 },
      { word: 'desk', pt: 'carteira', C: O.Desk, pos: [-1.4, 0, 0.2], hit: [1.7, 0.95, 1.1], hy: 0.47 },
      { word: 'chair', pt: 'cadeira', C: O.Chair, pos: [-1.4, 0, -0.85], rot: [0, Math.PI, 0], props: { color: '#4fc3a1' }, hit: [0.9, 1.5, 0.9], hy: 0.72 },
      { word: 'book', pt: 'livro', C: O.Book, pos: [-1.85, 0.9, 0.12], rot: [0, -0.2, 0], hit: [0.75, 0.3, 0.9], hy: 0.1 },
      { word: 'pencil', pt: 'lápis', C: O.Pencil, pos: [-1.2, 0.9, 0.42], hit: [0.75, 0.22, 0.5], hy: 0.06 },
      { word: 'ruler', pt: 'régua', C: O.Ruler, pos: [-1.0, 0.9, -0.1], rot: [0, 0.4, 0], hit: [1, 0.15, 0.4], hy: 0.04 },
      { word: 'backpack', pt: 'mochila', C: O.Backpack, pos: [0.15, 0, 0.9], rot: [0, -0.35, 0], hit: [0.9, 1.15, 0.6], hy: 0.55 },
      { word: 'computer', pt: 'computador', C: O.Computer, pos: [2.3, 1.06, -2.6], hit: [1, 0.9, 0.8], hy: 0.42 },
      { word: 'scissors', pt: 'tesoura', C: O.Scissors, pos: [1.65, 1.06, -2.1], rot: [0, 0.6, 0], hit: [0.5, 0.2, 0.6], hy: 0.05 },
      { word: 'globe', pt: 'globo', C: O.Globe, pos: [-3.9, 1.12, -3.3], hit: [0.8, 0.95, 0.8], hy: 0.45 },
      { word: 'clock', pt: 'relógio', C: O.Clock, pos: [3.4, 2.75, -3.9], hit: [1, 1, 0.3], hy: 0 },
      { word: 'window', pt: 'janela', C: O.WindowPane, pos: [-4.93, 2.2, -0.3], rot: L, hit: [2.4, 2, 0.3], hy: 0 },
      { word: 'door', pt: 'porta', C: O.Door, pos: [4.94, 0, 1.0], rot: R, hit: [1.5, 2.7, 0.3], hy: 1.3 },
    ],
    decor: () => (
      <>
        <group position={[2.3, 0, -2.4]}>
          <O.Table w={1.9} d={1.1} top="#b7d7ff" />
        </group>
        <Box size={[1.4, 1.1, 0.8]} pos={[-3.9, 0.55, -3.3]} color="#7fb3ff" r={0.06} />
        <Box size={[0.03, 0.9, 0.02]} pos={[-3.9, 0.55, -2.89]} color="#5f93df" r={0.01} />
        {Array.from({ length: 11 }, (_, i) => (
          <mesh key={i} position={[-4.4 + i * 0.88, 3.55, -3.9]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.32, 0.32, 0.03]} />
            <meshStandardMaterial color={['#ff8a65', '#ffd54f', '#4fc3a1', '#7c4dff', '#4f8cff'][i % 5]} roughness={0.8} />
          </mesh>
        ))}
      </>
    ),
  },
  {
    id: 'hospital',
    view: [-0.4, 0.8, 1], // camera from the side opposite the door, so the door wall faces it
    name: 'Hospital',
    emoji: '🏥',
    wall: '#b9e8dc',
    wallDot: '#9fdccc',
    side: '#cfe2ff',
    floor: ['#dcefff', '#b3d2ef'],
    tiles: true,
    items: [
      { word: 'bed', pt: 'cama', C: O.HospitalBed, pos: [-2.7, 0, -2.2], hit: [2.2, 1.5, 3], hy: 0.75 },
      { word: 'stethoscope', pt: 'estetoscópio', C: O.Stethoscope, pos: [-2.5, 1.02, -1.35], hit: [0.8, 0.3, 0.8], hy: 0.05 },
      { word: 'medicine', pt: 'remédio', C: O.Medicine, pos: [-0.75, 0.95, -3.35], hit: [0.5, 0.6, 0.5], hy: 0.2 },
      { word: 'thermometer', pt: 'termômetro', C: O.Thermometer, pos: [-0.3, 0.95, -3.2], rot: [0, 0.4, 0], hit: [0.75, 0.25, 0.5], hy: 0.05 },
      { word: 'clock', pt: 'relógio', C: O.Clock, pos: [-0.5, 2.75, -3.9], hit: [1, 1, 0.3], hy: 0 },
      { word: 'window', pt: 'janela', C: O.WindowPane, pos: [1.5, 2.2, -3.93], hit: [2.4, 2, 0.3], hy: 0 },
      { word: 'first aid kit', pt: 'kit de primeiros socorros', C: O.FirstAidKit, pos: [3.7, 1.9, -3.85], hit: [1.1, 0.9, 0.4], hy: 0 },
      { word: 'sink', pt: 'pia', C: O.HandSink, pos: [4.6, 0, -1.4], rot: R, hit: [1, 2.4, 0.8], hy: 1.2 },
      { word: 'door', pt: 'porta', C: O.Door, pos: [4.94, 0, 1.7], rot: R, props: { color: '#7fb3ff' }, hit: [1.5, 2.7, 0.3], hy: 1.3 },
      { word: 'wheelchair', pt: 'cadeira de rodas', C: O.Wheelchair, pos: [1.9, 0, 0.6], rot: [0, -0.7, 0], hit: [1.1, 1.5, 1.1], hy: 0.7 },
      { word: 'chair', pt: 'cadeira', C: O.Chair, pos: [-0.4, 0, 0.2], rot: [0, -2.5, 0], props: { color: '#8fd8c4' }, hit: [0.9, 1.5, 0.9], hy: 0.72 },
      { word: 'bandage', pt: 'atadura', C: O.Bandage, pos: [-2.45, 1.06, 1.55], hit: [0.75, 0.4, 0.5], hy: 0.15 },
      { word: 'mask', pt: 'máscara', C: O.Mask, pos: [-1.65, 1.06, 1.6], rot: [0, -0.3, 0], hit: [0.7, 0.25, 0.5], hy: 0.05 },
      { word: 'plant', pt: 'planta', C: O.Plant, pos: [-4.3, 0, 3.4], hit: [0.9, 1.4, 0.9], hy: 0.6 },
    ],
    decor: () => (
      <>
        {/* bedside cabinet */}
        <Box size={[1.3, 0.95, 0.75]} pos={[-0.55, 0.475, -3.35]} color="#ffffff" r={0.06} />
        <Box size={[1.1, 0.04, 0.02]} pos={[-0.55, 0.6, -2.97]} color="#c9d6e4" r={0.01} />
        {/* tray table at the foot of the bed */}
        <group position={[-2.05, 0, 1.55]}>
          <O.Table w={1.6} d={0.8} top="#e9f4ff" />
        </group>
        {/* drip stand */}
        <Cyl r={0.03} h={2.3} pos={[-1.15, 1.15, -1.3]} color="#c9d1dc" metal={0.6} />
        <Cyl r={0.25} h={0.04} pos={[-1.15, 0.03, -1.3]} color="#c9d1dc" metal={0.6} />
        <Box size={[0.3, 0.42, 0.1]} pos={[-1.15, 2.05, -1.3]} color="#dff1ff" r={0.05} opacity={0.85} />
        {/* heart monitor on the left wall */}
        <Box size={[0.12, 0.8, 1.1]} pos={[-4.92, 2.2, -2.4]} color="#3a3f4e" r={0.05} />
        <mesh position={[-4.85, 2.2, -2.4]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.95, 0.62]} />
          <meshBasicMaterial color="#0f2a2a" toneMapped={false} />
        </mesh>
        <mesh position={[-4.84, 2.2, -2.4]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.8, 0.05]} />
          <meshBasicMaterial color="#5cffb0" toneMapped={false} />
        </mesh>
        {/* a red cross sign */}
        <Box size={[0.5, 0.15, 0.04]} pos={[1.5, 3.45, -3.95]} color="#ff3d5a" r={0.02} />
        <Box size={[0.15, 0.5, 0.04]} pos={[1.5, 3.45, -3.95]} color="#ff3d5a" r={0.02} />
      </>
    ),
  },
]
