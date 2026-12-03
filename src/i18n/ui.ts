// Textos de la "interfaz" (menú, footer, etiquetas) en los 4 idiomas.
// El CONTENIDO de los artículos vive en Markdown; esto es solo la ropa del sitio.
import type { Lang } from './config';

export type UIKey =
  | 'nav_home'
  | 'nav_getting_there'
  | 'nav_trails'
  | 'nav_beaches'
  | 'nav_about'
  | 'nav_best_time'
  | 'nav_faq'
  | 'nav_stay'
  | 'nav_food'
  | 'footer_explore'
  | 'skip'
  | 'contact_name'
  | 'contact_email'
  | 'contact_message'
  | 'contact_send'
  | 'contact_success'
  | 'faq_title'
  | 'author_prefix'
  | 'author_bio'
  | 'footer_disclosure'
  | 'nav_itineraries'
  | 'nav_money'
  | 'nav_arrival'
  | 'nav_label'
  | 'menu'
  | 'menu_all'
  | 'lang_label'
  | 'breadcrumb'
  | 'toc_title'
  | 'facts_title'
  | 'kind_beach'
  | 'kind_trail'
  | 'kind_tour'
  | 'read_more'
  | 'read_more_about'
  | 'related_title'
  | 'back_to_hub'
  | 'byline_lives'
  | 'updated'
  | 'home_featured'
  | 'home_facts'
  | 'journey_before'
  | 'journey_arrive'
  | 'journey_island'
  | 'filter_label'
  | 'filter_all'
  | 'filter_beaches'
  | 'filter_trails'
  | 'filter_tours';

export const ui: Record<Lang, Record<UIKey, string>> = {
  en: {
    journey_before: "Before you go",
    journey_arrive: "When you arrive",
    journey_island: "On the island",
    filter_label: "Filter by type",
    filter_all: "All",
    filter_beaches: "Beaches",
    filter_trails: "Trails",
    filter_tours: "Boat trips",
    nav_itineraries: "Itinerary",
    nav_money: "Paying & money",
    nav_arrival: "From Rio de Janeiro",
    nav_label: "Main",
    menu: "Menu",
    menu_all: "All guides",
    lang_label: "Language",
    breadcrumb: "Breadcrumb",
    toc_title: "On this page",
    facts_title: "At a glance",
    kind_beach: "Beach",
    kind_trail: "Trail",
    kind_tour: "Boat trip",
    read_more: "Read more",
    read_more_about: "Read more about {x}",
    related_title: "Keep reading",
    back_to_hub: "Back to {x}",
    byline_lives: "lives on the island",
    updated: "Updated",
    home_featured: "Places and boat trips",
    home_facts: "Ilha Grande in numbers",
    nav_home: 'Home',
    nav_getting_there: 'Getting there',
    nav_trails: 'Trails',
    nav_beaches: 'Beaches',
    nav_about: 'About',
    nav_best_time: 'Best time to visit',
    nav_faq: 'Practical FAQ',
    nav_stay: 'Where to stay',
    nav_food: 'Where to eat',
    footer_explore: 'Explore the guide',
    skip: 'Skip to content',
    contact_name: 'Your name',
    contact_email: 'Your email',
    contact_message: 'Your message',
    contact_send: 'Send message',
    contact_success: 'Thank you — your message has been sent. I’ll get back to you soon.',
    faq_title: 'Frequently asked questions',
    author_prefix: 'Written by',
    author_bio: 'Lives on Ilha Grande · runs Pousada CostaVerde · listed in Lonely Planet',
    footer_disclosure:
      'This guide is written and kept up to date by Ricardo Aparicio, who lives on Ilha Grande and runs Pousada CostaVerde. Recommendations come from local, first-hand experience.',
  },
  fr: {
    journey_before: "Avant de partir",
    journey_arrive: "À l’arrivée",
    journey_island: "Sur l’île",
    filter_label: "Filtrer par type",
    filter_all: "Tout",
    filter_beaches: "Plages",
    filter_trails: "Sentiers",
    filter_tours: "Sorties en bateau",
    nav_itineraries: "Itinéraire",
    nav_money: "Payer sur place",
    nav_arrival: "Depuis Rio de Janeiro",
    nav_label: "Principal",
    menu: "Menu",
    menu_all: "Tous les guides",
    lang_label: "Langue",
    breadcrumb: "Fil d’Ariane",
    toc_title: "Sur cette page",
    facts_title: "En bref",
    kind_beach: "Plage",
    kind_trail: "Sentier",
    kind_tour: "Sortie en bateau",
    read_more: "Lire la suite",
    read_more_about: "En savoir plus sur {x}",
    related_title: "À lire aussi",
    back_to_hub: "Retour : {x}",
    byline_lives: "vit sur l’île",
    updated: "Mis à jour",
    home_featured: "Lieux et sorties en bateau",
    home_facts: "Ilha Grande en chiffres",
    nav_home: 'Accueil',
    nav_getting_there: 'Comment venir',
    nav_trails: 'Sentiers',
    nav_beaches: 'Plages',
    nav_about: 'À propos',
    nav_best_time: 'Quand venir',
    nav_faq: 'Infos pratiques',
    nav_stay: 'Où dormir',
    nav_food: 'Où manger',
    footer_explore: 'Explorer le guide',
    skip: 'Aller au contenu',
    contact_name: 'Votre nom',
    contact_email: 'Votre e-mail',
    contact_message: 'Votre message',
    contact_send: 'Envoyer le message',
    contact_success: 'Merci — votre message a été envoyé. Je vous répondrai bientôt.',
    faq_title: 'Questions fréquentes',
    author_prefix: 'Écrit par',
    author_bio: 'Vit à Ilha Grande · gère la Pousada CostaVerde · cité dans le Lonely Planet',
    footer_disclosure:
      "Ce guide est rédigé et tenu à jour par Ricardo Aparicio, qui vit à Ilha Grande et gère la Pousada CostaVerde. Les recommandations reposent sur une expérience locale et de première main.",
  },
  pt: {
    journey_before: "Antes de viajar",
    journey_arrive: "Ao chegar",
    journey_island: "Na ilha",
    filter_label: "Filtrar por tipo",
    filter_all: "Todos",
    filter_beaches: "Praias",
    filter_trails: "Trilhas",
    filter_tours: "Passeios de barco",
    nav_itineraries: "Roteiro",
    nav_money: "Como pagar",
    nav_arrival: "Saindo do Rio",
    nav_label: "Principal",
    menu: "Menu",
    menu_all: "Todos os guias",
    lang_label: "Idioma",
    breadcrumb: "Navegação estrutural",
    toc_title: "Nesta página",
    facts_title: "Em resumo",
    kind_beach: "Praia",
    kind_trail: "Trilha",
    kind_tour: "Passeio de barco",
    read_more: "Leia mais",
    read_more_about: "Leia mais sobre {x}",
    related_title: "Continue lendo",
    back_to_hub: "Voltar para {x}",
    byline_lives: "mora na ilha",
    updated: "Atualizado",
    home_featured: "Lugares e passeios",
    home_facts: "Ilha Grande em números",
    nav_home: 'Início',
    nav_getting_there: 'Como chegar',
    nav_trails: 'Trilhas',
    nav_beaches: 'Praias',
    nav_about: 'Sobre',
    nav_best_time: 'Melhor época',
    nav_faq: 'Dicas práticas',
    nav_stay: 'Onde ficar',
    nav_food: 'Onde comer',
    footer_explore: 'Explore o guia',
    skip: 'Ir para o conteúdo',
    contact_name: 'Seu nome',
    contact_email: 'Seu e-mail',
    contact_message: 'Sua mensagem',
    contact_send: 'Enviar mensagem',
    contact_success: 'Obrigado — sua mensagem foi enviada. Retornarei em breve.',
    faq_title: 'Perguntas frequentes',
    author_prefix: 'Escrito por',
    author_bio: 'Mora na Ilha Grande · administra a Pousada CostaVerde · citado no Lonely Planet',
    footer_disclosure:
      'Este guia é escrito e mantido por Ricardo Aparicio, que mora na Ilha Grande e administra a Pousada CostaVerde. As recomendações vêm da experiência local, em primeira mão.',
  },
  es: {
    journey_before: "Antes de viajar",
    journey_arrive: "Al llegar",
    journey_island: "En la isla",
    filter_label: "Filtrar por tipo",
    filter_all: "Todo",
    filter_beaches: "Playas",
    filter_trails: "Senderos",
    filter_tours: "Paseos en barco",
    nav_itineraries: "Itinerario",
    nav_money: "Cómo pagar",
    nav_arrival: "Desde Argentina",
    nav_label: "Principal",
    menu: "Menú",
    menu_all: "Todas las guías",
    lang_label: "Idioma",
    breadcrumb: "Migas de pan",
    toc_title: "En esta página",
    facts_title: "De un vistazo",
    kind_beach: "Playa",
    kind_trail: "Sendero",
    kind_tour: "Paseo en barco",
    read_more: "Leer más",
    read_more_about: "Leer más sobre {x}",
    related_title: "Seguí leyendo",
    back_to_hub: "Volver a {x}",
    byline_lives: "vive en la isla",
    updated: "Actualizado",
    home_featured: "Lugares y paseos",
    home_facts: "Ilha Grande en números",
    nav_home: 'Inicio',
    nav_getting_there: 'Cómo llegar',
    nav_trails: 'Senderos',
    nav_beaches: 'Playas',
    nav_about: 'Acerca de',
    nav_best_time: 'Cuándo ir',
    nav_faq: 'Info práctica',
    nav_stay: 'Dónde dormir',
    nav_food: 'Dónde comer',
    footer_explore: 'Explorá la guía',
    skip: 'Ir al contenido',
    contact_name: 'Tu nombre',
    contact_email: 'Tu email',
    contact_message: 'Tu mensaje',
    contact_send: 'Enviar mensaje',
    contact_success: 'Gracias — tu mensaje fue enviado. Te responderé pronto.',
    faq_title: 'Preguntas frecuentes',
    author_prefix: 'Escrito por',
    author_bio: 'Vive en Ilha Grande · gestiona la Pousada CostaVerde · citado en Lonely Planet',
    footer_disclosure:
      'Esta guía la escribe y mantiene Ricardo Aparicio, que vive en Ilha Grande y gestiona la Pousada CostaVerde. Las recomendaciones surgen de la experiencia local, de primera mano.',
  },
};

// Texto con un hueco {x} (ej. "Leer más sobre {x}").
export function tf(lang: Lang, key: UIKey, x: string): string {
  return t(lang, key).replace('{x}', x);
}

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}
