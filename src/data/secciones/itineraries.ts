import type { SectionPhoto } from '../../lib/section-photos';
import escuna from '../../assets/secciones/itineraries/escuna-saindo-de-vila-do-abraao-ilha-grande.jpg';
import lopesMendes from '../../assets/lopes-mendes-aerial-surf-ilha-grande.jpg';
import feiticeira from '../../assets/cachoeira-da-feiticeira-ilha-grande.jpg';
import doisRios from '../../assets/secciones/itineraries/praia-de-dois-rios-ilha-grande.jpg';
import caxadaco from '../../assets/secciones/itineraries/caxadaco-ilha-grande.jpg';
import travessia from '../../assets/secciones/itineraries/barco-travessia-baia-ilha-grande.jpg';
import trilha from '../../assets/secciones/itineraries/trilha-pico-do-papagaio-ilha-grande.jpg';
import lopesPraia from '../../assets/lopes-mendes-beach-ilha-grande.jpg';
import aqueduto from '../../assets/aqueduto-ruins-ilha-grande.jpg';
import meros from '../../assets/meros-cove-ilha-grande.jpg';
import gruta from '../../assets/gruta-do-acaia-freedive-ilha-grande.jpg';
import presidio from '../../assets/dois-rios-prison-ruins-ilha-grande.jpg';
import abraaozinho from '../../assets/secciones/best-time/praia-do-abraaozinho-ilha-grande.jpg';
import picoCima from '../../assets/pico-do-papagaio-summit-sunrise-hikers-ilha-grande.jpg';
import ensenadaMirador from '../../assets/secciones/itineraries/ensenada-desde-mirador.jpg';
// Imágenes ILUSTRATIVAS generadas con IA (ai: true): no son un lugar ni un
// negocio real; van sin pie visible (solo alt).

// Fotos por sección del «Itinerario» (9 H2 y 10 H3, los días). H2 1 (tabla de noches): imagen
// ilustrativa generada con IA. Sin foto: H2 9 (nota de transparencia), H3 1 (tarde de llegada: Praia Preta, sin foto en el sitio),
// H3 3 (día en el agua, corto) y H3 6 (Feiticeira: la cascada ya está en el H2 4).
// Ritmo: en los H3 cortos (< ~460 px a 1440) la foto va 3:2 en el margen para no
// empujar a la siguiente; 4:5 solo donde el tramo es más alto que la figura.
// Las fotos de entradas del blog enlazan a su entrada (post), con el pie de su Markdown.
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
  {
    h3: 2, // Día 1: Lopes Mendes, la joya (a nivel de la arena; la aérea va en el H2 3)
    src: lopesPraia,
    alt: {
      en: 'Lopes Mendes beach from the rocks: white sand, turquoise water and forested hills under a blue sky',
      fr: 'La plage de Lopes Mendes depuis les rochers : sable blanc, eau turquoise et mornes boisés sous un ciel bleu',
      pt: 'A praia de Lopes Mendes vista das pedras: areia branca, água turquesa e morros de mata sob o céu azul',
      es: 'La playa de Lopes Mendes desde las piedras: arena blanca, agua turquesa y morros de selva bajo el cielo azul',
    },
    caption: {
      en: 'Lopes Mendes beach',
      fr: 'La plage de Lopes Mendes',
      pt: 'A praia de Lopes Mendes',
      es: 'La playa de Lopes Mendes',
    },
    post: 'lopes-mendes',
    format: '4:5',
  },
  {
    h3: 4, // Mañana de salida: el Circuito Histórico (tramo corto: 3:2)
    src: aqueduto,
    alt: {
      en: 'The stone arches of the 19th-century aqueduct ruins, covered in green, in the forest on the Historic Circuit (T1)',
      fr: 'Les arches de pierre des ruines de l’aqueduc du XIXe siècle, couvertes de verdure, dans la forêt du Circuit Historique (T1)',
      pt: 'Os arcos de pedra das ruínas do aqueduto do século XIX, cobertos de verde, na mata do Circuito Histórico (T1)',
      es: 'Los arcos de piedra de las ruinas del acueducto del siglo XIX, cubiertos de verde, en la selva del Circuito Histórico (T1)',
    },
    caption: {
      en: 'The 19th-century aqueduct on the Historic Circuit',
      fr: 'L’aqueduc du XIXe siècle sur le Circuit Historique',
      pt: 'O aqueduto do século XIX no Circuito Histórico',
      es: 'El acueducto del siglo XIX en el Circuito Histórico',
    },
    post: 'historic-circuit',
    format: '3:2',
  },
  {
    h3: 5, // Día 2: la Volta à Ilha (parada en Meros; tramo corto: 3:2)
    src: meros,
    alt: {
      en: 'The calm turquoise cove of Praia do Meros, with boats at anchor, a paddleboard and forested hills',
      fr: 'La crique turquoise et calme de Praia do Meros, avec des bateaux au mouillage, un paddle et des mornes boisés',
      pt: 'A enseada turquesa e calma da Praia do Meros, com barcos ancorados, uma prancha de stand-up e morros de mata',
      es: 'La cala turquesa y tranquila de Praia do Meros, con barcos fondeados, una tabla de stand-up y morros de selva',
    },
    caption: {
      en: 'Praia do Meros, a stop on the Volta à Ilha',
      fr: 'Praia do Meros, une escale de la Volta à Ilha',
      pt: 'Praia do Meros, parada da Volta à Ilha',
      es: 'Praia do Meros, una parada de la Volta à Ilha',
    },
    post: 'remote-beaches',
    format: '3:2',
  },
  {
    h3: 7, // Día 4: el segundo barco, a elección (Gruta do Acaiá; tramo corto: 3:2)
    src: gruta,
    alt: {
      en: 'A freediver swims through the glowing blue water of the Gruta do Acaiá sea cave',
      fr: 'Une apnéiste nage dans l’eau bleue lumineuse de la grotte marine de la Gruta do Acaiá',
      pt: 'Uma mergulhadora nada na água azul luminosa da gruta marinha do Acaiá',
      es: 'Una buceadora nada en el agua azul luminosa de la cueva marina de la Gruta do Acaiá',
    },
    caption: {
      en: 'Freediving in the Gruta do Acaiá',
      fr: 'En apnée dans la Gruta do Acaiá',
      pt: 'Mergulho livre na Gruta do Acaiá',
      es: 'Buceo libre en la Gruta do Acaiá',
    },
    post: 'lagoons',
    format: '3:2',
  },
  {
    h3: 8, // Día 5: Dois Rios (800×600: en 4:5 no llega a 640 de ancho → 3:2)
    src: presidio,
    alt: {
      en: 'Aerial of Dois Rios: the white buildings of the former Cândido Mendes prison among palm trees, with forested hills behind',
      fr: 'Vue aérienne de Dois Rios : les bâtiments blancs de l’ancienne prison Cândido Mendes entre les palmiers, avec les mornes boisés derrière',
      pt: 'Vista aérea de Dois Rios: os prédios brancos do antigo presídio Cândido Mendes entre palmeiras, com os morros de mata ao fundo',
      es: 'Vista aérea de Dois Rios: los edificios blancos del antiguo presidio Cândido Mendes entre palmeras, con los morros de selva detrás',
    },
    caption: {
      en: 'The former Cândido Mendes prison at Dois Rios',
      fr: 'L’ancienne prison Cândido Mendes à Dois Rios',
      pt: 'O antigo presídio Cândido Mendes, em Dois Rios',
      es: 'El antiguo presidio Cândido Mendes, en Dois Rios',
    },
    post: 'dois-rios',
    format: '3:2',
  },
  {
    h3: 9, // Día 6: las playas de la puerta de casa (Abraãozinho; tramo corto: 3:2)
    src: abraaozinho,
    alt: {
      en: 'A corner of Praia do Abraãozinho: pale sand, clear green water, one small boat at anchor and the forest behind, framed by leaves',
      fr: 'Un coin de la Praia do Abraãozinho : sable clair, eau verte transparente, une petite barque au mouillage et la forêt derrière, encadrés de feuilles',
      pt: 'Canto da Praia do Abraãozinho: areia clara, água verde transparente, um barquinho fundeado e a mata ao fundo, emoldurados por folhas',
      es: 'Un rincón de la Praia do Abraãozinho: arena clara, agua verde transparente, un bote fondeado y la selva detrás, enmarcados por hojas',
    },
    caption: {
      en: 'Praia do Abraãozinho',
      fr: 'La Praia do Abraãozinho',
      pt: 'Praia do Abraãozinho',
      es: 'La Praia do Abraãozinho',
    },
    credit: { author: 'Renata Paganotto', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Abra%C3%A3ozinho.jpg',
    format: '3:2',
  },
  {
    h3: 10, // Días extra: los premios grandes (Pico do Papagaio al amanecer)
    src: picoCima,
    alt: {
      en: 'Two hikers sitting on the rock at the Pico do Papagaio summit at sunrise',
      fr: 'Deux randonneurs assis sur le rocher au sommet du Pico do Papagaio, au lever du soleil',
      pt: 'Dois trilheiros sentados na pedra do cume do Pico do Papagaio, ao amanhecer',
      es: 'Dos senderistas sentados en la roca de la cima del Pico do Papagaio, al amanecer',
    },
    caption: {
      en: 'Sunrise on the Pico do Papagaio summit',
      fr: 'Lever du soleil au sommet du Pico do Papagaio',
      pt: 'Amanhecer no cume do Pico do Papagaio',
      es: 'Amanecer en la cima del Pico do Papagaio',
    },
    post: 'pico-do-papagaio',
    format: '4:5',
    position: 'right', // los dos senderistas están sobre la roca, a la derecha
  },
  {
    h2: 1, // ¿Cuántas noches necesito? — foto real (4:5)
    // Foto real de un álbum de viaje (sin crédito: no requiere atribución); registro en auditvig/fotos-secciones.md
    src: ensenadaMirador,
    alt: {
      en: 'From high above the vegetation: a cove with a curving beach at the foot of forested hills',
      fr: 'D’en haut, au-dessus de la végétation : une anse avec une plage en courbe au pied de mornes boisés',
      pt: 'Do alto, por cima da vegetação: uma enseada com uma praia em curva ao pé de morros de mata',
      es: 'Desde lo alto, sobre la vegetación: una ensenada con una playa en curva al pie de morros de selva',
    },
    caption: {
      en: 'A cove seen from a viewpoint',
      fr: 'Une anse vue depuis un belvédère',
      pt: 'Uma enseada vista de um mirante',
      es: 'Una ensenada vista desde un mirador',
    },
    format: '4:5',
  },
] satisfies SectionPhoto[];
