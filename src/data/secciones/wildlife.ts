// Fotos por sección de «Animales de Ilha Grande» (8 H2; la tabla del H2 1 y «Qué evitar» van sin foto,
// la nota de transparencia también). Apertura: una tortuga verde en Lopes Mendes, sacada en la isla.
// Las demás son fotos de referencia de cada especie (Wikimedia Commons): el pie dice dónde se tomaron
// cuando la ficha lo dice, y la nota de transparencia del texto avisa que no todas son de la isla.
// Los datos de cada animal salen del catálogo «Los bichos» de la guía de huéspedes de la pousada
// (proyecto guide, includes/fauna/*.php), armado sobre los inventarios científicos de la isla.
import type { SectionPhoto } from '../../lib/section-photos';
import tortuga from '../../assets/secciones/wildlife/tortuga-verde-lopes-mendes-ilha-grande.jpg';
import saracura from '../../assets/secciones/wildlife/saracura-aramides-cajaneus.jpg';
import boto from '../../assets/secciones/wildlife/boto-cinza-sotalia-guianensis.jpg';
import bugio from '../../assets/secciones/wildlife/bugio-alouatta-guariba.jpg';
import dormideira from '../../assets/secciones/wildlife/dormideira-dipsas-neuwiedi.jpg';
import saguis from '../../assets/secciones/wildlife/saguis-forte-do-leme-rio-de-janeiro.jpg';

export default [
  {
    // APERTURA: la única foto de la guía sacada en Ilha Grande (Lopes Mendes, febrero de 2010)
    h2: 0,
    opener: true,
    src: tortuga,
    alt: {
      en: 'A green sea turtle swimming over white sand in clear turquoise water',
      fr: 'Une tortue verte nageant au-dessus du sable blanc dans une eau turquoise et transparente',
      pt: 'Uma tartaruga-verde nadando sobre a areia branca em água turquesa e transparente',
      es: 'Una tortuga verde nadando sobre la arena blanca en agua turquesa y transparente',
    },
    caption: {
      en: 'A green turtle at Lopes Mendes, Ilha Grande',
      fr: 'Une tortue verte à Lopes Mendes, Ilha Grande',
      pt: 'Tartaruga-verde em Lopes Mendes, Ilha Grande',
      es: 'Una tortuga verde en Lopes Mendes, Ilha Grande',
    },
    credit: { author: 'Juniorilhagrande', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Tartaruga_Verde_ou_Aruan%C3%A3_-_Praia_de_Lopes_Mendes_-_Ilha_Grande_-_RJ.jpg',
    format: '4:5',
  },
  {
    h2: 2, // ¿Qué se ve sin salir de Vila do Abraão?
    src: saracura,
    alt: {
      en: 'A grey-cowled wood rail walking on grass: grey head, red eye, yellow bill, rufous breast and red legs',
      fr: 'Un râle de Cayenne marchant dans l’herbe : tête grise, œil rouge, bec jaune, poitrine rousse et pattes rouges',
      pt: 'Uma saracura-três-potes andando na grama: cabeça cinza, olho vermelho, bico amarelo, peito castanho e pernas vermelhas',
      es: 'Una saracura caminando sobre el pasto: cabeza gris, ojo rojo, pico amarillo, pecho canela y patas rojas',
    },
    caption: {
      en: 'A grey-cowled wood rail, photographed in Colombia',
      fr: 'Un râle de Cayenne, photographié en Colombie',
      pt: 'Saracura-três-potes, fotografada na Colômbia',
      es: 'Una saracura, fotografiada en Colombia',
    },
    credit: { author: 'Alejandro Bayer Tamayo', license: 'CC BY-SA 2.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Aramides_cajanea_(Chilacoa_colinegra)_(14636758294).jpg',
    format: '3:2',
  },
  {
    h2: 3, // ¿Qué hay en el mar?
    src: boto,
    alt: {
      en: 'A group of Guiana dolphins surfacing together in calm grey-blue water',
      fr: 'Un groupe de dauphins de Guyane faisant surface ensemble dans une eau calme gris-bleu',
      pt: 'Um grupo de botos-cinza subindo juntos à superfície em água calma, azul-acinzentada',
      es: 'Un grupo de delfines grises saliendo juntos a respirar en agua calma, azul grisácea',
    },
    caption: {
      en: 'Guiana dolphins (boto-cinza), the dolphin of the bay',
      fr: 'Dauphins de Guyane (boto-cinza), le dauphin de la baie',
      pt: 'Botos-cinza, o golfinho da baía',
      es: 'Delfines grises (boto-cinza), el delfín de la bahía',
    },
    credit: { author: 'Ícaro Gimenez', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Boto-Cinza_(Sotalia_guianensis)_-_panoramio.jpg',
    format: '3:2',
  },
  {
    h2: 4, // ¿Qué animales se ven en los senderos?
    src: bugio,
    alt: {
      en: 'A reddish-brown howler monkey sitting on a branch, its long tail hanging down',
      fr: 'Un singe hurleur roux assis sur une branche, sa longue queue pendante',
      pt: 'Um bugio-ruivo sentado num galho, com a cauda comprida pendurada',
      es: 'Un mono aullador rojizo sentado en una rama, con la cola larga colgando',
    },
    caption: {
      en: 'A brown howler monkey (bugio), the one that roars at dawn',
      fr: 'Un hurleur roux (bugio), celui qui rugit à l’aube',
      pt: 'Bugio-ruivo, o que ronca ao amanhecer',
      es: 'Un mono aullador rojizo (bugio), el que ruge al amanecer',
    },
    credit: { author: 'Peter Schoen', license: 'CC BY-SA 2.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Brown_Howler_Monkey_6.jpg',
    format: '3:2',
  },
  {
    h2: 5, // ¿Hay serpientes en Ilha Grande?
    src: dormideira,
    alt: {
      en: 'A slender brown snake with dark blotches coiled around a branch',
      fr: 'Un serpent mince, brun à taches sombres, enroulé autour d’une branche',
      pt: 'Uma cobra fina, marrom com manchas escuras, enrolada num galho',
      es: 'Una serpiente fina, marrón con manchas oscuras, enroscada en una rama',
    },
    caption: {
      en: 'A snail-eating snake (dormideira): harmless, despite looking like a lancehead. Zoology museum of the Federal University of Viçosa',
      fr: 'Une couleuvre dormeuse (dormideira) : inoffensive, même si elle ressemble à une jararaca. Musée de zoologie de l’Université fédérale de Viçosa',
      pt: 'Dormideira: inofensiva, apesar de parecer uma jararaca. Museu de Zoologia da UFV, em Viçosa (MG)',
      es: 'Una dormilona: inofensiva, aunque se parezca a la yarará. Museo de Zoología de la Universidad Federal de Viçosa',
    },
    credit: { author: 'Mateus S. Figueiredo', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Sibynomorphus_neuwiedi_MZUFV.JPG',
    format: '4:5',
  },
  {
    h2: 6, // Los titís: lindos, pero no son de acá
    src: saguis,
    alt: {
      en: 'A marmoset carrying its baby on its back among leaves and branches',
      fr: 'Un ouistiti portant son petit sur le dos, entre feuilles et branches',
      pt: 'Um sagui carregando o filhote nas costas, entre folhas e galhos',
      es: 'Un tití con su cría en la espalda, entre hojas y ramas',
    },
    caption: {
      en: 'Marmosets with a baby on board at Forte do Leme, Rio de Janeiro',
      fr: 'Ouistitis avec leur petit sur le dos au Forte do Leme, Rio de Janeiro',
      pt: 'Saguis com filhote nas costas no Forte do Leme, Rio de Janeiro',
      es: 'Titís con la cría a cuestas en el Forte do Leme, Río de Janeiro',
    },
    credit: { author: 'Mariokrav', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Fam%C3%ADlia_de_Saguis_no_Forte_do_Leme_2.jpg',
    format: '3:2',
  },
] satisfies SectionPhoto[];
