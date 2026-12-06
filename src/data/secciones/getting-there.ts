import type { SectionPhoto } from '../../lib/section-photos';
import caisAbraao from '../../assets/secciones/getting-there/cais-vila-do-abraao-escunas-ilha-grande.jpg';
import caisConceicao from '../../assets/secciones/getting-there/cais-conceicao-de-jacarei.jpg';
import tiete from '../../assets/secciones/getting-there/terminal-rodoviario-tiete-sao-paulo.jpg';
import paraty from '../../assets/secciones/getting-there/centro-historico-paraty.jpg';
import barcaMangaratiba from '../../assets/secciones/getting-there/barca-cais-mangaratiba.jpg';
import caisAngra from '../../assets/secciones/getting-there/cais-angra-dos-reis.jpg';
import tempestade from '../../assets/secciones/getting-there/tempestade-vila-do-abraao-ilha-grande.jpg';
import taxiBoats from '../../assets/secciones/getting-there/taxi-boats-vila-do-abraao-ilha-grande.jpg';
import chegada from '../../assets/secciones/getting-there/chegada-vila-do-abraao-ilha-grande.jpg';
import muelleAtardecer from '../../assets/secciones/getting-there/muelle-lanchas-atardecer.jpg';
import iaLlaves from '../../assets/secciones/getting-there/entrega-llaves-auto-ia.jpg';
// Imágenes ILUSTRATIVAS generadas con IA (ai: true): no son un lugar ni un
// negocio real; van sin pie visible (solo alt).

export default [
  {
    h2: 3, // Cómo funciona Ilha Grande (tipos de barco)
    src: caisAbraao,
    alt: {
      en: 'Wooden pier in Vila do Abraão with two schooners and small motorboats moored on clear blue water',
      fr: 'Ponton en bois de Vila do Abraão avec deux goélettes et de petits bateaux à moteur amarrés sur une eau bleue',
      pt: 'Píer de madeira na Vila do Abraão com duas escunas e pequenos barcos a motor atracados na água azul',
      es: 'Muelle de madera en Vila do Abraão con dos escunas y botes a motor amarrados sobre el agua azul',
    },
    caption: {
      en: 'Schooners and small boats · Vila do Abraão pier',
      fr: 'Goélettes et petits bateaux · ponton de Vila do Abraão',
      pt: 'Escunas e barcos pequenos · cais da Vila do Abraão',
      es: 'Escunas y botes · muelle de Vila do Abraão',
    },
    credit: { author: 'Vihgaby', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Cais_de_Ilha_Grande.jpg',
    format: '4:5',
    position: 'bottom',
    // vertical: en línea también va vertical (compacta), si no se pierden las escunas
    inline: { format: '4:5', position: 'bottom' },
  },
  {
    h2: 4, // Desde Río de Janeiro
    src: caisConceicao,
    alt: {
      en: 'Wooden pier at Conceição de Jacareí with motorboats moored alongside and green hills behind the village',
      fr: 'Ponton en bois de Conceição de Jacareí, des bateaux à moteur amarrés le long, collines vertes derrière le village',
      pt: 'Cais de madeira de Conceição de Jacareí com lanchas atracadas e morros verdes atrás da vila',
      es: 'Muelle de madera de Conceição de Jacareí con lanchas amarradas y cerros verdes detrás del pueblo',
    },
    caption: {
      en: 'The pier at Conceição de Jacareí, on the mainland',
      fr: 'Le ponton de Conceição de Jacareí, sur le continent',
      pt: 'Cais de Conceição de Jacareí, no continente',
      es: 'Muelle de Conceição de Jacareí, en el continente',
    },
    credit: { author: 'Assessoria de Imprensa Prefeitura de Mangaratiba', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:CAIS_DE_CONCEI%C3%87%C3%83O_DE_JACARE%C3%8D.jpg',
    format: '3:2',
  },
  {
    h2: 5, // Desde São Paulo
    src: tiete,
    alt: {
      en: 'Concourse of the Tietê bus terminal in São Paulo, with numbered green gate signs and travellers with backpacks',
      fr: 'Hall de la gare routière de Tietê à São Paulo, avec ses panneaux verts numérotés et des voyageurs chargés de sacs',
      pt: 'Saguão do Terminal Rodoviário Tietê, em São Paulo, com placas verdes numeradas das plataformas e viajantes de mochila',
      es: 'Hall de la terminal de ómnibus Tietê, en São Paulo, con carteles verdes numerados de las plataformas y viajeros con mochila',
    },
    caption: {
      en: 'Tietê bus terminal, São Paulo',
      fr: 'Gare routière de Tietê, São Paulo',
      pt: 'Terminal Rodoviário Tietê, São Paulo',
      es: 'Terminal de ómnibus Tietê, São Paulo',
    },
    credit: { author: 'Wilfredo Rodríguez', license: 'CC0 1.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Terminal_Rodovi%C3%A1rio_Tiet%C3%AA_53.jpg',
    format: '3:2',
  },
  {
    h2: 6, // Desde Paraty
    src: paraty,
    alt: {
      en: 'Cobbled street in historic Paraty flooded by the tide, reflecting white colonial houses with blue doors and hammocks for sale',
      fr: 'Rue pavée du centre historique de Paraty inondée par la marée, reflétant des maisons coloniales blanches aux portes bleues',
      pt: 'Rua de pedra do centro histórico de Paraty alagada pela maré, refletindo casarões brancos de portas azuis e redes à venda',
      es: 'Calle empedrada del centro histórico de Paraty inundada por la marea, que refleja casonas blancas de puertas azules',
    },
    caption: {
      en: 'Historic centre of Paraty at high tide',
      fr: 'Centre historique de Paraty à marée haute',
      pt: 'Centro histórico de Paraty na maré cheia',
      es: 'Centro histórico de Paraty con marea alta',
    },
    credit: { author: 'Marinelson Almeida', license: 'CC BY 2.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Centro_Hist%C3%B3rico_de_Paraty_-_RJ_(14064884301).jpg',
    format: '3:2',
  },
  {
    h2: 7, // Desde Mangaratiba
    src: barcaMangaratiba,
    alt: {
      en: 'The large white and blue public ferry moored at the pier in central Mangaratiba, with mountains across the bay',
      fr: 'Le grand ferry public blanc et bleu amarré au quai du centre de Mangaratiba, montagnes de l’autre côté de la baie',
      pt: 'A barca pública branca e azul atracada no cais do centro de Mangaratiba, com montanhas do outro lado da baía',
      es: 'La barca pública blanca y azul amarrada en el muelle del centro de Mangaratiba, con montañas del otro lado de la bahía',
    },
    caption: {
      en: 'The ferry at the Mangaratiba pier',
      fr: 'Le ferry au quai de Mangaratiba',
      pt: 'A barca no cais de Mangaratiba',
      es: 'La barca en el muelle de Mangaratiba',
    },
    credit: { author: 'Roberto Monsores / Assessoria de Imprensa Prefeitura de Mangaratiba', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:CAIS_CENTRO_DE_MANGARATIBA.jpg',
    format: '3:2',
  },
  {
    h2: 8, // Los puertos del continente
    src: caisAngra,
    alt: {
      en: 'Painted wooden boats moored along a pier in Angra dos Reis, with schooner masts and green hills behind',
      fr: 'Bateaux en bois peints amarrés le long d’un quai à Angra dos Reis, mâts de goélettes et collines vertes au fond',
      pt: 'Barcos de madeira pintados atracados num cais de Angra dos Reis, com mastros de escunas e morros verdes ao fundo',
      es: 'Barcos de madera pintados amarrados en un muelle de Angra dos Reis, con mástiles de escunas y cerros verdes al fondo',
    },
    caption: {
      en: 'Boats moored at a pier in Angra dos Reis',
      fr: 'Bateaux à quai à Angra dos Reis',
      pt: 'Barcos atracados num cais de Angra dos Reis',
      es: 'Barcos amarrados en un muelle de Angra dos Reis',
    },
    credit: { attribution: 'Photograph by Mike Peel (www.mikepeel.net)', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Angra_dos_Reis,_Brazil_2018_044.jpg',
    format: '3:2',
  },
  {
    h2: 10, // ¿Se cancelan los barcos por mal tiempo?
    src: tempestade,
    alt: {
      en: 'Dark storm clouds over the bay at Vila do Abraão, with people on the pier and boats at anchor',
      fr: 'Nuages d’orage sombres sur la baie de Vila do Abraão, des gens sur le ponton et des bateaux au mouillage',
      pt: 'Nuvens escuras de tempestade sobre a baía da Vila do Abraão, com gente no cais e barcos fundeados',
      es: 'Nubes oscuras de tormenta sobre la bahía de Vila do Abraão, con gente en el muelle y barcos fondeados',
    },
    caption: {
      en: 'A storm approaching Vila do Abraão',
      fr: 'Un orage approche de Vila do Abraão',
      pt: 'Tempestade chegando à Vila do Abraão',
      es: 'Una tormenta llegando a Vila do Abraão',
    },
    credit: { author: 'Cibele Brugnera', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Tempestade_se_aproximando_da_Vila_do_Abra%C3%A3o_em_Ilha_Grande,_RJ.jpg',
    format: '3:2',
  },
  {
    h2: 11, // Consejos de local (taxi boats)
    src: taxiBoats,
    alt: {
      en: 'Small motorboats with canopies pulled up on the sand at Vila do Abraão, more boats moored in the bay',
      fr: 'Petits bateaux à moteur à auvent tirés sur le sable à Vila do Abraão, d’autres bateaux au mouillage dans la baie',
      pt: 'Barcos pequenos com toldo encostados na areia da Vila do Abraão e outros fundeados na baía',
      es: 'Botes a motor con toldo apoyados en la arena de Vila do Abraão y otros fondeados en la bahía',
    },
    caption: {
      en: 'Taxi boats on the beach at Vila do Abraão',
      fr: 'Taxi boats sur la plage de Vila do Abraão',
      pt: 'Taxi boats na praia da Vila do Abraão',
      es: 'Taxi boats en la playa de Vila do Abraão',
    },
    credit: { author: 'TMbux', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Taxiboat_-_panoramio.jpg',
    format: '3:2',
  },
  {
    // APERTURA de la guía (llegada por mar a Vila do Abraão); H2 12 queda sin foto
    h2: 0,
    opener: true,
    src: chegada,
    alt: {
      en: 'Vila do Abraão seen from the water on arrival, with boats off the beach and Pico do Papagaio above the forest',
      fr: 'Vila do Abraão vue depuis l’eau à l’arrivée, bateaux devant la plage et Pico do Papagaio au-dessus de la forêt',
      pt: 'A Vila do Abraão vista do mar na chegada, com barcos diante da praia e o Pico do Papagaio acima da mata',
      es: 'Vila do Abraão vista desde el agua al llegar, con barcos frente a la playa y el Pico do Papagaio sobre la selva',
    },
    caption: {
      en: 'Arriving at Vila do Abraão by sea',
      fr: 'Arrivée par la mer à Vila do Abraão',
      pt: 'Chegando pelo mar à Vila do Abraão',
      es: 'Llegando por mar a Vila do Abraão',
    },
    credit: { author: 'Misstetei', license: 'CC BY-SA 3.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Ilha_Grande_-_Chegada.JPG',
    format: '3:2', // apertura horizontal: en vertical, media foto sería agua
    position: 'top',
  },
  {
    h2: 1, // Resumen rápido — foto real (4:5)
    // Foto real de un álbum de viaje (sin crédito: no requiere atribución); registro en auditvig/fotos-secciones.md
    src: muelleAtardecer,
    alt: {
      en: 'A wooden pier on the left, a motorboat at anchor on still water and the orange sunset sky behind the hills',
      fr: 'Un ponton en bois à gauche, une vedette au mouillage sur l’eau calme et le ciel orangé du couchant derrière les mornes',
      pt: 'Um píer de madeira à esquerda, uma lancha fundeada na água parada e o céu laranja do entardecer atrás dos morros',
      es: 'Un muelle de madera a la izquierda, una lancha fondeada en el agua quieta y el cielo naranja del atardecer detrás de los morros',
    },
    caption: {
      en: 'A wooden pier and boats at anchor at sunset',
      fr: 'Un ponton en bois et des bateaux au mouillage au coucher du soleil',
      pt: 'Um píer de madeira e lanchas fundeadas ao entardecer',
      es: 'Un muelle de madera y lanchas fondeadas al atardecer',
    },
    format: '4:5',
  },
  {
    h2: 9, // ¿Vas en auto? Dónde dejarlo — ilustrativa, generada con IA (4:5)
    src: iaLlaves,
    ai: true,
    alt: {
      en: 'One hand passes a set of car keys to another open hand, with parked cars blurred in the background',
      fr: 'Une main tend des clés de voiture à une autre main ouverte, avec des voitures garées floues au fond',
      pt: 'Uma mão entrega a chave do carro a outra mão aberta, com carros estacionados desfocados ao fundo',
      es: 'Una mano entrega las llaves de un auto a otra mano abierta, con autos estacionados desenfocados al fondo',
    },
    format: '4:5',
  },
] satisfies SectionPhoto[];
