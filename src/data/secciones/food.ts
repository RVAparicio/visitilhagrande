import type { SectionPhoto } from '../../lib/section-photos';
import feijoada from '../../assets/secciones/food/feijoada-cacarola.jpg';

// Fotos por sección de «Dónde comer» (2 H2). No hay fotos libres de Dom Mário ni de
// Banana da Terra: cada sección lleva el plato o el ingrediente que recomienda,
// identificado como foto ilustrativa (no del restaurante).
export default [
  {
    h2: 2, // Banana da Terra — no te pierdas la feijoada
    src: feijoada,
    alt: {
      en: 'Feijoada in a clay bowl: black beans with pieces of meat and sausage, topped with chopped herbs, and a spoon',
      fr: 'Feijoada dans un bol en terre cuite : haricots noirs, morceaux de viande et de saucisse, herbes ciselées et une cuillère',
      pt: 'Feijoada numa tigela de barro: feijão-preto com pedaços de carne e linguiça, cheiro-verde picado e uma colher',
      es: 'Feijoada en una cazuela de barro: porotos negros con trozos de carne y longaniza, hierbas picadas y una cuchara',
    },
    caption: {
      en: 'Feijoada (illustrative photo, not the restaurant’s)',
      fr: 'Feijoada (photo d’illustration, non prise au restaurant)',
      pt: 'Feijoada (foto ilustrativa, não é do restaurante)',
      es: 'Feijoada (foto ilustrativa, no es del restaurante)',
    },
    credit: { author: 'Helder Ribeiro', license: 'CC BY-SA 2.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Ca%C3%A7arola_com_feijoada_%C3%A0_brasileira.jpg',
    format: '3:2',
  },
] satisfies SectionPhoto[];
