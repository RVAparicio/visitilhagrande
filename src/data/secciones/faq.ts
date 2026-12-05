import type { SectionPhoto } from '../../lib/section-photos';
import parnaioca from '../../assets/secciones/faq/praia-da-parnaioca-ilha-grande.jpg';
import feiticeira from '../../assets/secciones/faq/cachoeira-da-feiticeira-ilha-grande.jpg';
import ruaDeTerra from '../../assets/secciones/faq/rua-de-terra-vila-do-abraao-ilha-grande.jpg';

export default [
  {
    h2: 2, // Internet & señal (cae en las playas remotas)
    src: parnaioca,
    alt: {
      en: 'Empty sandy beach at Parnaioca with large boulders in the shallows and forested hills around the bay',
      fr: 'Plage de sable déserte de Parnaioca, gros rochers dans l’eau peu profonde et collines boisées autour de la baie',
      pt: 'Praia deserta da Parnaioca, com grandes pedras na beira d’água e morros cobertos de mata em volta',
      es: 'Playa desierta de Parnaioca, con grandes piedras en la orilla y cerros de selva alrededor de la bahía',
    },
    caption: {
      en: 'Praia da Parnaioca, on the far side of the island',
      fr: 'Praia da Parnaioca, de l’autre côté de l’île',
      pt: 'Praia da Parnaioca, do outro lado da ilha',
      es: 'Praia da Parnaioca, del otro lado de la isla',
    },
    credit: { author: 'TMbux', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Parnaioca_Beach_Ilha_Grande_-_panoramio.jpg',
    format: '3:2',
  },
  {
    h2: 4, // Agua (agua de vertiente de la selva)
    src: feiticeira,
    alt: {
      en: 'The Cachoeira da Feiticeira waterfall running down a dark rock face into a pool, surrounded by forest',
      fr: 'La cascade Cachoeira da Feiticeira qui dévale une paroi de roche sombre jusqu’à un bassin, entourée de forêt',
      pt: 'A Cachoeira da Feiticeira descendo pela pedra escura até o poço, cercada de mata',
      es: 'La cascada Cachoeira da Feiticeira cayendo por la roca oscura hasta la pileta natural, rodeada de selva',
    },
    caption: {
      en: 'Cachoeira da Feiticeira, Ilha Grande',
      fr: 'Cachoeira da Feiticeira, Ilha Grande',
      pt: 'Cachoeira da Feiticeira, Ilha Grande',
      es: 'Cachoeira da Feiticeira, Ilha Grande',
    },
    credit: { author: 'MBelu', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Cachoeira_da_Feticeira,_Ilha_Grande.jpg',
    format: '4:5',
    // vertical: en línea también va vertical (compacta), si no se pierde la piscina
    inline: { format: '4:5' },
  },
  {
    h2: 7, // Moverse & equipaje (calles de tierra)
    src: ruaDeTerra,
    alt: {
      en: 'Unpaved sandy street in Vila do Abraão with an old whitewashed house and people walking, forested hill behind',
      fr: 'Rue de terre sablonneuse à Vila do Abraão, une vieille maison blanchie à la chaux, des passants et la colline boisée',
      pt: 'Rua de terra na Vila do Abraão com uma casa antiga caiada e gente caminhando, morro de mata ao fundo',
      es: 'Calle de tierra en Vila do Abraão con una casa antigua encalada y gente caminando, cerro de selva al fondo',
    },
    caption: {
      en: 'A dirt street in Vila do Abraão',
      fr: 'Une rue en terre à Vila do Abraão',
      pt: 'Rua de terra na Vila do Abraão',
      es: 'Una calle de tierra en Vila do Abraão',
    },
    credit: { author: 'Fulviusbsas', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:VilaAbraao-Street8.jpg',
    format: '3:2',
  },
] satisfies SectionPhoto[];
