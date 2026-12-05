import type { SectionPhoto } from '../../lib/section-photos';
import escuna from '../../assets/secciones/itineraries/escuna-saindo-de-vila-do-abraao-ilha-grande.jpg';
import lopesMendes from '../../assets/lopes-mendes-aerial-surf-ilha-grande.jpg';
import feiticeira from '../../assets/cachoeira-da-feiticeira-ilha-grande.jpg';
import doisRios from '../../assets/secciones/itineraries/praia-de-dois-rios-ilha-grande.jpg';
import caxadaco from '../../assets/secciones/itineraries/caxadaco-ilha-grande.jpg';
import travessia from '../../assets/secciones/itineraries/barco-travessia-baia-ilha-grande.jpg';
import trilha from '../../assets/secciones/itineraries/trilha-pico-do-papagaio-ilha-grande.jpg';

// Fotos por sección del «Itinerario» (9 H2). Sin foto: 1 (tabla de noches) y 9 (nota de transparencia).
export default [
  {
    h2: 2, // Antes de los planes: cómo funciona un día en la isla
    src: escuna,
    alt: {
      en: 'A schooner with passengers sails off Vila do Abraão, with the island’s forested hills behind',
      fr: 'Une goélette avec des passagers navigue devant Vila do Abraão, avec les mornes boisés de l’île derrière',
      pt: 'Uma escuna com passageiros navega diante da Vila do Abraão, com os morros cobertos de mata ao fundo',
      es: 'Una escuna con pasajeros navega frente a Vila do Abraão, con los morros de selva de la isla detrás',
    },
    caption: {
      en: 'A schooner leaving Vila do Abraão for Lagoa Azul',
      fr: 'Une goélette quitte Vila do Abraão pour Lagoa Azul',
      pt: 'Escuna saindo da Vila do Abraão rumo à Lagoa Azul',
      es: 'Una escuna sale de Vila do Abraão rumbo a Lagoa Azul',
    },
    credit: { author: 'Ronaldo Leonardo', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Indo_para_a_Lagoa_Azul_-_panoramio.jpg',
    format: '3:2',
  },
  {
    h2: 3, // Itinerario de 2–3 noches (Día 1: Lopes Mendes)
    src: lopesMendes,
    alt: {
      en: 'Aerial of Lopes Mendes beach with turquoise surf, Ilha Grande',
      fr: 'Vue aérienne de la plage de Lopes Mendes et de ses vagues turquoise, Ilha Grande',
      pt: 'Vista aérea da praia de Lopes Mendes com ondas turquesa, Ilha Grande',
      es: 'Vista aérea de Lopes Mendes con olas turquesa, Ilha Grande',
    },
    caption: {
      en: 'Lopes Mendes from the air',
      fr: 'Lopes Mendes vue du ciel',
      pt: 'Lopes Mendes vista do alto',
      es: 'Lopes Mendes desde el aire',
    },
    post: 'lopes-mendes',
    format: '3:2',
  },
  {
    h2: 4, // Itinerario de 5 noches (Día 3: Feiticeira)
    src: feiticeira,
    alt: {
      en: 'The Cachoeira da Feiticeira waterfall in the rainforest, Ilha Grande',
      fr: 'La cascade Cachoeira da Feiticeira dans la forêt tropicale, Ilha Grande',
      pt: 'A Cachoeira da Feiticeira em meio à mata, Ilha Grande',
      es: 'La cascada Cachoeira da Feiticeira en la selva, Ilha Grande',
    },
    caption: {
      en: 'Cachoeira da Feiticeira, Ilha Grande',
      fr: 'La Cachoeira da Feiticeira, Ilha Grande',
      pt: 'Cachoeira da Feiticeira, Ilha Grande',
      es: 'La Cachoeira da Feiticeira, Ilha Grande',
    },
    post: 'feiticeira',
    format: '3:2',
  },
  {
    h2: 5, // Itinerario de 7+ noches (Día 5: Dois Rios)
    src: doisRios,
    alt: {
      en: 'Praia de Dois Rios: the dark river water meets the white sand beneath a forested hill',
      fr: 'La Praia de Dois Rios : l’eau sombre de la rivière rejoint le sable blanc au pied d’un morne boisé',
      pt: 'Praia de Dois Rios: a água escura do rio encontra a areia branca ao pé de um morro de mata',
      es: 'La Praia de Dois Rios: el agua oscura del río se encuentra con la arena blanca al pie de un morro de selva',
    },
    caption: {
      en: 'Praia de Dois Rios, where the river meets the sea',
      fr: 'La Praia de Dois Rios, où la rivière rejoint la mer',
      pt: 'Praia de Dois Rios, onde o rio encontra o mar',
      es: 'La Praia de Dois Rios, donde el río llega al mar',
    },
    credit: { author: 'Nathan Chor', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Praia_de_Dois_Rios,_Ilha_Grande_01.jpg',
    format: '3:2',
  },
  {
    h2: 6, // El mismo plan, según quién viaja (aventureros: T15 a Caxadaço)
    src: caxadaco,
    alt: {
      en: 'Turquoise water in the Caxadaço cove, with two motorboats at anchor, rocks and forest down to the shore',
      fr: 'Eau turquoise dans la crique de Caxadaço, avec deux vedettes au mouillage, des rochers et la forêt jusqu’au rivage',
      pt: 'Água turquesa na enseada do Caxadaço, com duas lanchas fundeadas, pedras e mata até a beira',
      es: 'Agua turquesa en la cala de Caxadaço, con dos lanchas fondeadas, piedras y selva hasta la orilla',
    },
    caption: {
      en: 'The Caxadaço cove, Ilha Grande',
      fr: 'La crique de Caxadaço, Ilha Grande',
      pt: 'A enseada do Caxadaço, Ilha Grande',
      es: 'La cala de Caxadaço, Ilha Grande',
    },
    credit: { author: 'VeronicaLimaVieira', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Ilha_Grande_-_Caxada%C3%A7o.jpg',
    format: '3:2',
  },
  {
    h2: 7, // La regla de oro: dejá que el cielo decida
    src: travessia,
    alt: {
      en: 'A passenger boat crosses the bay beneath a large white cloud resting on the mountains',
      fr: 'Un bateau de passagers traverse la baie sous un grand nuage blanc posé sur les montagnes',
      pt: 'Um barco de passageiros atravessa a baía sob uma grande nuvem branca sobre as montanhas',
      es: 'Un barco de pasajeros cruza la bahía bajo una gran nube blanca apoyada sobre las montañas',
    },
    caption: {
      en: 'A boat crossing from Ilha Grande to Angra dos Reis',
      fr: 'Un bateau traverse d’Ilha Grande à Angra dos Reis',
      pt: 'Barco na travessia da Ilha Grande para Angra dos Reis',
      es: 'Un barco cruza de Ilha Grande a Angra dos Reis',
    },
    credit: { author: 'Renan C.', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Buon_Viaggio.jpg',
    format: '3:2',
  },
  {
    h2: 8, // Qué evitar al armar el itinerario (subestimar los tiempos de caminata)
    src: trilha,
    alt: {
      en: 'A dirt trail through low vegetation, with the rock of Pico do Papagaio on top of the hill in the distance',
      fr: 'Un sentier de terre entre une végétation basse, avec le rocher du Pico do Papagaio au sommet du morne au loin',
      pt: 'Uma trilha de terra entre vegetação baixa, com a pedra do Pico do Papagaio no alto do morro ao fundo',
      es: 'Un sendero de tierra entre vegetación baja, con la roca del Pico do Papagaio en lo alto del morro, a lo lejos',
    },
    caption: {
      en: 'A trail on Ilha Grande, with Pico do Papagaio behind',
      fr: 'Un sentier d’Ilha Grande, avec le Pico do Papagaio au fond',
      pt: 'Trilha na Ilha Grande, com o Pico do Papagaio ao fundo',
      es: 'Un sendero de Ilha Grande, con el Pico do Papagaio al fondo',
    },
    credit: { author: 'Carlos Barbosa Ribeiro', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Trilha_-_ao_fundo_Pico_do_Papagaio,_Ilha_Grande,_Angra_dos_Reis,_Rio_de_Janeiro,_Brasil..JPG',
    format: '4:5',
    // vertical: en línea también va vertical (compacta), si no se pierde el sendero
    inline: { format: '4:5' },
  },
] satisfies SectionPhoto[];
