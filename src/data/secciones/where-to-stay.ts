import type { SectionPhoto } from '../../lib/section-photos';
import ruaDeTerra from '../../assets/secciones/where-to-stay/rua-de-terra-vila-do-abraao-ilha-grande.jpg';
import vistaDoAlto from '../../assets/secciones/where-to-stay/vila-do-abraao-vista-do-alto-ilha-grande.jpg';
import costaVerde from '../../assets/secciones/where-to-stay/pousada-costa-verde-frente-vila-do-abraao.webp';
import costaVerdeSuite from '../../assets/secciones/where-to-stay/pousada-costa-verde-suite-tripla-vila-do-abraao.webp';
import iaLlave from '../../assets/secciones/where-to-stay/llave-celular-cafe-ia.jpg';
// Imágenes ILUSTRATIVAS generadas con IA (ai: true): no son un lugar ni un
// negocio real; van sin pie visible (solo alt).

// Fotos por sección de «Dónde dormir» (3 H2 y, en el H2 2, 3 H3: MPB,
// CostaVerde, Bonito Paraíso). Las dos de CostaVerde son fotos propias de la
// pousada del autor (sitio pousadacostaverde.com, mismo dueño): sin crédito,
// como las demás fotos propias del sitio; el pie la nombra. La suite va en la
// intro del H2 2 (junto a «Gama media = habitación privada en una pousada del
// pueblo»), el frente de la casa en su H3. MPB y Bonito Paraíso son otros
// negocios: sin foto hasta tener una verdadera de cada uno.
// H2 3 (consejos de reserva): imagen ilustrativa generada con IA. Sin foto: H3 1 (MPB) y H3 3 (Bonito Paraíso).
export default [
  {
    h2: 1, // Primero: en qué parte de Vila do Abraão
    src: ruaDeTerra,
    alt: {
      en: 'An unpaved sandy street in Vila do Abraão, with colourful shops and the forested hill behind',
      fr: 'Une rue de sable non pavée à Vila do Abraão, avec des boutiques colorées et le morne boisé derrière',
      pt: 'Uma rua de areia sem calçamento na Vila do Abraão, com lojinhas coloridas e o morro de mata ao fundo',
      es: 'Una calle de arena sin pavimentar en Vila do Abraão, con comercios de colores y el morro de selva detrás',
    },
    caption: {
      en: 'An unpaved street in Vila do Abraão',
      fr: 'Une rue en terre à Vila do Abraão',
      pt: 'Rua de terra na Vila do Abraão',
      es: 'Una calle de tierra en Vila do Abraão',
    },
    credit: { author: 'Fulviusbsas', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:VilaAbraao-Street9.jpg',
    format: '3:2',
  },
  {
    h2: 2, // Dónde dormir, por presupuesto (intro: qué significa cada categoría)
    src: costaVerdeSuite,
    alt: {
      en: 'A bedroom at Pousada CostaVerde: a double bed and a single bed with blue throws, rolled towels and small framed pictures on a white wall',
      fr: 'Une chambre de la Pousada CostaVerde : un lit double et un lit simple avec des plaids bleus, des serviettes roulées et de petits cadres sur un mur blanc',
      pt: 'Um quarto da Pousada CostaVerde: uma cama de casal e uma de solteiro com mantas azuis, toalhas enroladas e quadrinhos numa parede branca',
      es: 'Una habitación de la Pousada CostaVerde: una cama doble y una individual con mantas azules, toallas enrolladas y cuadritos en una pared blanca',
    },
    caption: {
      en: 'A triple suite at Pousada CostaVerde',
      fr: 'Une suite triple de la Pousada CostaVerde',
      pt: 'Uma suíte tripla da Pousada CostaVerde',
      es: 'Una suite triple de la Pousada CostaVerde',
    },
    format: '4:5',
    position: 'centre',
  },
  {
    h3: 2, // Gama media — Pousada CostaVerde: la casa, lado oeste empedrado
    src: costaVerde,
    alt: {
      en: 'The front of Pousada CostaVerde: a white house with blue doors and shutters, an outside staircase to the upper floor and a terracotta-tiled roof',
      fr: 'La façade de la Pousada CostaVerde : une maison blanche aux portes et volets bleus, un escalier extérieur vers l’étage et un toit de tuiles',
      pt: 'A frente da Pousada CostaVerde: uma casa branca com portas e janelas azuis, uma escada externa para o andar de cima e telhado de telhas',
      es: 'El frente de la Pousada CostaVerde: una casa blanca con puertas y postigos azules, una escalera exterior al piso de arriba y techo de tejas',
    },
    caption: {
      en: 'Pousada CostaVerde, in Vila do Abraão',
      fr: 'La Pousada CostaVerde, à Vila do Abraão',
      pt: 'A Pousada CostaVerde, na Vila do Abraão',
      es: 'La Pousada CostaVerde, en Vila do Abraão',
    },
    format: '4:5',
    position: 'centre',
  },
  {
    // APERTURA de la guía (Vila do Abraão desde lo alto)
    h2: 0,
    opener: true,
    src: vistaDoAlto,
    alt: {
      en: 'Vila do Abraão seen from the forest above: houses along the bay, boats at anchor and the mainland in the distance',
      fr: 'Vila do Abraão vue depuis la forêt : les maisons au bord de la baie, des bateaux au mouillage et le continent au loin',
      pt: 'A Vila do Abraão vista do alto da mata: casas à beira da baía, barcos fundeados e o continente ao longe',
      es: 'Vila do Abraão vista desde la selva: las casas junto a la bahía, barcos fondeados y el continente a lo lejos',
    },
    caption: {
      en: 'Vila do Abraão from above',
      fr: 'Vila do Abraão vue d’en haut',
      pt: 'A Vila do Abraão vista do alto',
      es: 'Vila do Abraão desde lo alto',
    },
    credit: { author: 'TMbux', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Ilha_Grande_-_panoramio_(24).jpg',
    format: '4:5', // apertura: vertical en el margen
    position: 'bottom', // el pueblo está abajo: en 21:9 y 3:2 no se pierde
  },
  {
    h2: 3, // Algunos consejos de reserva — ilustrativa, generada con IA (3:2)
    src: iaLlave,
    ai: true,
    alt: {
      en: 'A room key on a wooden key tag, a mobile phone and a cup of black coffee on a wooden table, with a hammock blurred behind',
      fr: 'Une clé de chambre avec un porte-clés en bois, un téléphone portable et une tasse de café noir sur une table en bois, avec un hamac flou derrière',
      pt: 'Uma chave de quarto com chaveiro de madeira, um celular e uma xícara de café preto sobre uma mesa de madeira, com uma rede desfocada ao fundo',
      es: 'Una llave de habitación con llavero de madera, un celular y una taza de café negro sobre una mesa de madera, con una hamaca desenfocada detrás',
    },
    format: '3:2',
  },
] satisfies SectionPhoto[];
