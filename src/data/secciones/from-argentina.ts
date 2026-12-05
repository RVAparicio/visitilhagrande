// Guía «from-argentina» (translationKey real: «arrival»; section-photos.ts acepta los dos nombres).
// OJO: en es hay 7 H2 (incluye «¿Venís desde Chile?» como 6.º) y en en/fr/pt hay 6; los H2 1–5 coinciden
// en los 4 idiomas, así que solo se usan esos.
import type { SectionPhoto } from '../../lib/section-photos';
import vilaDaMata from '../../assets/secciones/from-argentina/vila-do-abraao-vista-da-mata-ilha-grande.jpg';
import conceicaoAerea from '../../assets/secciones/from-argentina/conceicao-de-jacarei-vista-aerea.jpg';
import coco from '../../assets/secciones/from-argentina/agua-de-coco-praia-brasil.jpg';
import abraaoAerea from '../../assets/secciones/from-argentina/vila-do-abraao-vista-aerea-ilha-grande.jpg';

export default [
  {
    h2: 1, // Antes de venir: esto no es Río ni Floripa (isla aislada, sin autos)
    src: vilaDaMata,
    alt: {
      en: 'Vila do Abraão and its bay seen through the rainforest from a hillside, with the mainland mountains on the horizon',
      fr: 'Vila do Abraão et sa baie vues à travers la forêt depuis un versant, les montagnes du continent à l’horizon',
      pt: 'A Vila do Abraão e sua enseada vistas por entre a mata, do alto do morro, com as serras do continente no horizonte',
      es: 'Vila do Abraão y su bahía vistas entre la selva desde un cerro, con las montañas del continente en el horizonte',
    },
    caption: {
      en: 'Vila do Abraão seen from the forest',
      fr: 'Vila do Abraão vue depuis la forêt',
      pt: 'A Vila do Abraão vista da mata',
      es: 'Vila do Abraão vista desde la selva',
    },
    credit: { author: 'Matheusrs23photo', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Verdadeiro_Tesouro_de_Abra%C3%A3o.jpg',
    format: '3:2',
  },
  {
    h2: 2, // Cómo llegar (Río → Conceição de Jacareí + lancha)
    src: conceicaoAerea,
    alt: {
      en: 'High view over the bay of Conceição de Jacareí, with boats at anchor, a long beach and green hills',
      fr: 'Vue en hauteur sur la baie de Conceição de Jacareí, bateaux au mouillage, longue plage et collines vertes',
      pt: 'Vista do alto da enseada de Conceição de Jacareí, com barcos fundeados, praia comprida e morros verdes',
      es: 'Vista desde lo alto de la bahía de Conceição de Jacareí, con barcos fondeados, una playa larga y cerros verdes',
    },
    caption: {
      en: 'Conceição de Jacareí, a mainland port for the island',
      fr: 'Conceição de Jacareí, port du continent vers l’île',
      pt: 'Conceição de Jacareí, porto do continente para a ilha',
      es: 'Conceição de Jacareí, puerto del continente hacia la isla',
    },
    credit: { author: 'J. Alves Bahia / Assessoria de Imprensa Prefeitura de Mangaratiba', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:VISTA_A%C3%89REA_DE_CONCEI%C3%87%C3%83O_DE_JACARE%C3%8D.jpg',
    format: '3:2',
  },
  {
    h2: 3, // La plata (Pix: «hasta el agua de coco se paga con Pix»)
    src: coco,
    alt: {
      en: 'A green coconut with a straw on a beach in Brazil, with the sea behind',
      fr: 'Une noix de coco verte avec une paille, devant une plage et une mer calme au Brésil',
      pt: 'Um coco verde com canudo diante de uma praia de mar calmo no Brasil',
      es: 'Un coco verde con pajita frente a una playa de mar calmo en Brasil',
    },
    caption: {
      en: 'Coconut water on a Brazilian beach',
      fr: 'Eau de coco sur une plage brésilienne',
      pt: 'Água de coco numa praia brasileira',
      es: 'Agua de coco en una playa de Brasil',
    },
    credit: { author: 'MPMrocha', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Agua_de_c%C3%B4co_na_praia.jpg',
    format: '4:5',
  },
  {
    h2: 4, // Cuántas noches quedarte (y dónde: Vila do Abraão)
    src: abraaoAerea,
    alt: {
      en: 'Vila do Abraão from above: rooftops, the pier and dozens of boats in a turquoise bay ringed by forest',
      fr: 'Vila do Abraão vue d’en haut : toits, ponton et dizaines de bateaux dans une baie turquoise entourée de forêt',
      pt: 'A Vila do Abraão vista do alto: telhados, o cais e dezenas de barcos numa enseada turquesa cercada de mata',
      es: 'Vila do Abraão desde arriba: techos, el muelle y decenas de barcos en una bahía turquesa rodeada de selva',
    },
    caption: {
      en: 'Vila do Abraão, the island’s main village',
      fr: 'Vila do Abraão, le village principal de l’île',
      pt: 'Vila do Abraão, a vila principal da ilha',
      es: 'Vila do Abraão, el pueblo principal de la isla',
    },
    credit: { author: 'Zezinho68', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Abra%C3%A3o.jpg',
    format: '3:2',
  },
] satisfies SectionPhoto[];
