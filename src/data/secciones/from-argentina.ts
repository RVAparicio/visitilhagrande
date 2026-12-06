// Guía «from-argentina» (translationKey real: «arrival»; section-photos.ts acepta los dos nombres).
// OJO: en es hay 7 H2 (incluye «¿Venís desde Chile?» como 6.º) y en en/fr/pt hay 6; los H2 1–5 coinciden
// en los 4 idiomas. Lo que solo existe en un idioma va con only. Pasada 10b: en es, la valija (IA) va en el H2 2
// «Cómo llegar…» y la foto real de Conceição baja al H3 2 «De Río de Janeiro a Ilha Grande» (el tramo del cruce);
// en en/fr/pt Conceição sigue en su H2 2. Las dos entradas de Conceição comparten el archivo (only sin pisarse).
import type { SectionPhoto } from '../../lib/section-photos';
import vilaDaMata from '../../assets/secciones/from-argentina/vila-do-abraao-vista-da-mata-ilha-grande.jpg';
import bahiaDesdeElAire from '../../assets/secciones/from-argentina/bahia-y-pueblo-desde-el-aire.jpg';
import conceicaoAerea from '../../assets/secciones/from-argentina/conceicao-de-jacarei-vista-aerea.jpg';
import coco from '../../assets/secciones/from-argentina/agua-de-coco-praia-brasil.jpg';
import abraaoAerea from '../../assets/secciones/from-argentina/vila-do-abraao-vista-aerea-ilha-grande.jpg';
import iaOmnibus from '../../assets/secciones/from-argentina/asientos-omnibus-larga-distancia-ia.jpg';
import iaMapa from '../../assets/secciones/from-argentina/mapa-brujula-lapiz-ia.jpg';
import iaAvion from '../../assets/secciones/from-argentina/ala-de-avion-amanecer-ia.jpg';
// Imágenes ILUSTRATIVAS generadas con IA (ai: true): no son un lugar ni un
// negocio real; van sin pie visible (solo alt).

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
    h2: 2, // en/fr/pt: Cómo llegar (Río → Conceição de Jacareí + lancha)
    only: ['en', 'fr', 'pt'],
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
    h2: 2, // es: Cómo llegar a Ilha Grande desde Argentina — foto real (16:9)
    only: ['es'],
    // Foto real de un álbum de viaje (sin crédito: no requiere atribución); registro en auditvig/fotos-secciones.md
    src: bahiaDesdeElAire,
    alt: {
      en: 'Aerial view of forested hills and, below, a bay with a coastal village and many boats at anchor; islands and the mainland in the distance',
      fr: 'Vue aérienne de mornes couverts de forêt et, en contrebas, une baie avec un village côtier et de nombreux bateaux au mouillage ; des îles et le continent au loin',
      pt: 'Vista aérea de morros cobertos de mata e, abaixo, uma baía com um vilarejo costeiro e muitos barcos fundeados; ilhas e o continente ao fundo',
      es: 'Vista aérea de morros cubiertos de selva y, abajo, una bahía con un pueblo costero y muchos barcos fondeados; islas y el continente al fondo',
    },
    caption: {
      en: 'The bay and the village from the air',
      fr: 'La baie et le village vus du ciel',
      pt: 'A baía e o vilarejo vistos do alto',
      es: 'La bahía y el pueblo vistos desde el aire',
    },
    format: '16:9',
  },
  {
    h3: 2, // es: De Río de Janeiro a Ilha Grande (el tramo del cruce por Conceição); misma foto que el H2 2 de en/fr/pt
    only: ['es'],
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
    format: '4:5',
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
    format: '3:2', // décima pasada: 3:2 (en pt empujaba 110 px la del H2 4)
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
  {
    h3: 3, // es: La opción económica: el ómnibus — ilustrativa, generada con IA (3:2)
    only: ['es'],
    src: iaOmnibus,
    ai: true,
    alt: {
      en: 'Upholstered reclining seats inside a long-distance coach, a backpack on one of them and green trees blurred through the window',
      fr: 'Des sièges inclinables rembourrés dans un autocar longue distance, un sac à dos posé sur l’un d’eux et des arbres flous derrière la vitre',
      pt: 'Poltronas reclináveis estofadas dentro de um ônibus de viagem, uma mochila numa delas e árvores borradas pela janela',
      es: 'Asientos reclinables tapizados dentro de un ómnibus de larga distancia, una mochila sobre uno de ellos y árboles borrosos por la ventanilla',
    },
    format: '3:2',
  },
  {
    h2: 5, // Errores frecuentes del argentino — ilustrativa, generada con IA (4:5)
    src: iaMapa,
    ai: true,
    alt: {
      en: 'A folded paper map of a coastline with a metal compass and a pencil on a weathered wooden table',
      fr: 'Une carte papier pliée d’un littoral, avec une boussole métallique et un crayon, sur une table en bois patinée',
      pt: 'Um mapa de papel dobrado de um litoral, com uma bússola metálica e um lápis, sobre uma mesa de madeira gasta',
      es: 'Un mapa de papel plegado de una costa, con una brújula metálica y un lápiz, sobre una mesa de madera gastada',
    },
    format: '4:5',
  },
  {
    h2: 6, // es: ¿Venís desde Chile? (en/fr/pt: el H2 6 es la nota de transparencia) — ilustrativa, generada con IA (3:2)
    only: ['es'],
    src: iaAvion,
    ai: true,
    alt: {
      en: 'Through an aircraft window, the wing over a sea of clouds with an orange sunrise sky',
      fr: 'Par le hublot d’un avion, l’aile au-dessus d’une mer de nuages sous un ciel orangé de lever du soleil',
      pt: 'Pela janela do avião, a asa sobre um mar de nuvens com o céu alaranjado do amanhecer',
      es: 'Por la ventanilla de un avión, el ala sobre un mar de nubes con el cielo naranja del amanecer',
    },
    format: '3:2',
  },
] satisfies SectionPhoto[];
