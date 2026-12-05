// H2 3, 4 y 6 sin foto (3: el tema cambia según el idioma; 4: la calle pasó a la apertura; 6: la del muelle no explicaba la tasa).
// H2 3 sin foto a propósito: el tema cambia según el idioma (es: Argentina/Pix; en/fr: cobro en reales vs. conversión
// dinámica; pt: resolver el dinero antes de la barca).
import type { SectionPhoto } from '../../lib/section-photos';
import nota20 from '../../assets/secciones/money/nota-20-reais.jpg';
import aceitoPix from '../../assets/secciones/money/placa-aceito-pix-vicosa.jpg';
import ruaComercial from '../../assets/secciones/money/rua-comercial-vila-do-abraao-ilha-grande.jpg';

export default [
  {
    h2: 1, // ¿Qué llevar en la billetera?
    src: nota20,
    alt: {
      en: 'A 20 Brazilian real banknote, showing the golden lion tamarin',
      fr: 'Un billet de 20 réais brésiliens, illustré du tamarin-lion doré',
      pt: 'Uma nota de 20 reais, com o mico-leão-dourado',
      es: 'Un billete de 20 reales brasileños, con el tití león dorado',
    },
    caption: {
      en: 'A 20-real note, Brazil’s currency',
      fr: 'Un billet de 20 réais, la monnaie du Brésil',
      pt: 'Nota de 20 reais',
      es: 'Un billete de 20 reales, la moneda de Brasil',
    },
    credit: { author: 'Oleg Yunakov', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:20_Brazilian_Real_banknote_featuring_a_Golden_Lion_Tamarin_monkey.jpg',
    format: '3:2',
    position: 'left',
  },
  {
    h2: 2, // ¿Cómo funciona el Pix?
    src: aceitoPix,
    alt: {
      en: 'Street stall selling strawberries with a sign reading «Morango 3 por 12,00 R$ – Aceito Pix»',
      fr: 'Étal de fraises dans la rue avec une pancarte « Morango 3 por 12,00 R$ – Aceito Pix »',
      pt: 'Banca de rua vendendo morangos com a placa «Morango 3 por 12,00 R$ – Aceito Pix»',
      es: 'Puesto callejero de frutillas con un cartel que dice «Morango 3 por 12,00 R$ – Aceito Pix»',
    },
    caption: {
      en: '«I accept Pix»: a street stall in Viçosa, Minas Gerais',
      fr: '« J’accepte le Pix » : un étal à Viçosa, Minas Gerais',
      pt: '«Aceito Pix»: banca de rua em Viçosa (MG)',
      es: '«Acepto Pix»: un puesto callejero en Viçosa, Minas Gerais',
    },
    credit: { author: 'Mateus S. Figueiredo', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:Vendedor_de_morango.jpg',
    format: '3:2',
  },
  {
    // APERTURA de la guía (calle comercial de Vila do Abraão); H2 4 queda sin foto
    h2: 0,
    opener: true,
    src: ruaComercial,
    alt: {
      en: 'Cobbled street in Vila do Abraão lined with a guesthouse and a shop selling sarongs and beachwear',
      fr: 'Rue pavée de Vila do Abraão bordée d’une pousada et d’une boutique de paréos et d’articles de plage',
      pt: 'Rua de paralelepípedo na Vila do Abraão com uma pousada e uma loja de cangas e artigos de praia',
      es: 'Calle empedrada de Vila do Abraão con una pousada y un negocio de pareos y artículos de playa',
    },
    caption: {
      en: 'Shops and guesthouses in Vila do Abraão',
      fr: 'Boutiques et pousadas à Vila do Abraão',
      pt: 'Lojas e pousadas na Vila do Abraão',
      es: 'Negocios y pousadas en Vila do Abraão',
    },
    credit: { author: 'Fulviusbsas', license: 'CC BY-SA 4.0' },
    source: 'https://commons.wikimedia.org/wiki/File:VilaAbraaoStreet1.jpg',
    format: '4:5', // apertura: vertical en el margen
  },
] satisfies SectionPhoto[];
