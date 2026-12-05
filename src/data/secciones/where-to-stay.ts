import type { SectionPhoto } from '../../lib/section-photos';
import ruaDeTerra from '../../assets/secciones/where-to-stay/rua-de-terra-vila-do-abraao-ilha-grande.jpg';
import vistaDoAlto from '../../assets/secciones/where-to-stay/vila-do-abraao-vista-do-alto-ilha-grande.jpg';

// Fotos por sección de «Dónde dormir» (3 H2). Ninguna muestra una pousada:
// el texto nombra tres, y no hay fotos libres de ellas (ver «Pedir a Ricardo»).
// Sin foto: 3 (consejos de reserva).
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
    // APERTURA de la guía (Vila do Abraão desde lo alto); H2 2 queda sin foto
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
] satisfies SectionPhoto[];
