import type { SectionPhoto } from '../../lib/section-photos';
import parnaioca from '../../assets/secciones/faq/praia-da-parnaioca-ilha-grande.jpg';
import feiticeira from '../../assets/secciones/faq/cachoeira-da-feiticeira-ilha-grande.jpg';
import ruaDeTerra from '../../assets/secciones/faq/rua-de-terra-vila-do-abraao-ilha-grande.jpg';
import iaBotiquin from '../../assets/secciones/faq/botiquin-de-viaje-ia.jpg';
import iaQueLlevar from '../../assets/secciones/faq/mochila-que-llevar-ia.jpg';
import iaTarjetaBar from '../../assets/secciones/faq/tarjeta-jugo-maracuya-bar-ia.jpg';
import playaNoche from '../../assets/secciones/faq/playa-de-noche-luna-casas.jpg';

// Imágenes ILUSTRATIVAS generadas con IA (ai: true): no son un lugar ni un
// negocio real; van sin pie visible (solo alt).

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
    h2: 5, // Salud & farmacias — ilustrativa, generada con IA (3:2). Décima pasada: opción (c) — con la vela del H2 6
           // (en 3:2 o 16:9) la foto del H2 7 quedaba corrida 35–76 px; sin la vela, ninguna pasa de 16 px.
    src: iaBotiquin,
    ai: true,
    alt: {
      en: 'An open travel first-aid pouch on a wooden table with adhesive bandages, a rolled bandage, a spray bottle and a tube',
      fr: 'Une trousse de secours de voyage ouverte sur une table en bois, avec des pansements, une bande roulée, un flacon spray et un tube',
      pt: 'Uma necessaire de primeiros socorros aberta sobre uma mesa de madeira, com curativos, uma atadura enrolada, um frasco spray e um tubo',
      es: 'Un botiquín de viaje abierto sobre una mesa de madera, con curitas, una venda enrollada, un frasco con atomizador y un pomo',
    },
    format: '3:2',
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
  {
    h2: 8, // Qué llevar — ilustrativa, generada con IA (4:5)
    src: iaQueLlevar,
    ai: true,
    alt: {
      en: 'An open daypack on a wooden deck with hiking shoes, a yellow rain poncho, a spray bottle, a tube, a power bank and a card',
      fr: 'Un sac à dos ouvert sur un plancher en bois, avec des chaussures de randonnée, un poncho de pluie jaune, un flacon spray, un tube, une batterie externe et une carte',
      pt: 'Uma mochila aberta num deque de madeira, com tênis de trilha, uma capa de chuva amarela, um frasco spray, um tubo, um power bank e um cartão',
      es: 'Una mochila abierta sobre un piso de madera, con zapatillas de trekking, un poncho de lluvia amarillo, un frasco con atomizador, un pomo, un power bank y una tarjeta',
    },
    format: '4:5',
  },
  {
    h2: 1, // Dinero: traé tarjeta, no un fajo de billetes — ilustrativa, generada con IA (3:2)
    src: iaTarjetaBar,
    ai: true,
    alt: {
      en: 'A glass of passion fruit juice with ice and a bank card leaning on a small wooden bowl, on a weathered bar table',
      fr: 'Un verre de jus de fruit de la passion avec des glaçons et une carte bancaire appuyée contre une petite coupelle en bois, sur une table de bar patinée',
      pt: 'Um copo de suco de maracujá com gelo e um cartão apoiado numa cumbuca de madeira, sobre a mesa gasta de um bar',
      es: 'Un vaso de jugo de maracuyá con hielo y una tarjeta apoyada en un cuenquito de madera, sobre la mesa gastada de un bar',
    },
    format: '3:2',
  },
  {
    h2: 6, // Cortes de luz — foto real (16:9: en 3:2 corría 23–48 px la foto del H2 7)
    // Foto real de un álbum de viaje (sin crédito: no requiere atribución); registro en auditvig/fotos-secciones.md
    src: playaNoche,
    alt: {
      en: 'A sandy beach at night with boats by the shore, the moon over a forested headland and houses with their lights on among the trees',
      fr: 'Une plage de sable la nuit, des bateaux au bord, la lune au-dessus d’un morne boisé et des maisons éclairées entre les arbres',
      pt: 'Uma praia de areia à noite, com lanchas na beira, a lua sobre um morro de mata e casas com as luzes acesas entre as árvores',
      es: 'Una playa de arena de noche, con lanchas en la orilla, la luna sobre un morro de selva y casas con las luces encendidas entre los árboles',
    },
    caption: {
      en: 'A beach at night, with the moon over the hill',
      fr: 'Une plage la nuit, avec la lune au-dessus du morne',
      pt: 'Uma praia à noite, com a lua sobre o morro',
      es: 'Una playa de noche, con la luna sobre el morro',
    },
    format: '16:9',
    position: 'centre',
  },
] satisfies SectionPhoto[];
