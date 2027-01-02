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
  | 'nav_wildlife'
  | 'nav_things_to_do'
  | 'nav_label'
  | 'menu'
  | 'menu_close'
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
  | 'home_island'
  | 'home_chapter'
  | 'home_chapters'
  | 'home_ch_plan'
  | 'home_ch_author'
  | 'home_all_beaches'
  | 'home_all_trails'
  | 'home_all_tours'
  | 'home_obs_beach'
  | 'journey_before'
  | 'journey_arrive'
  | 'journey_island'
  | 'filter_beaches'
  | 'filter_trails'
  | 'filter_tours'
  | 'ficha_directory'
  | 'map_enlarge'
  | 'postcards_title'
  | 'plan_title'
  | 'photo_credit'
  | 'photo_cropped'
  | 'photo_credits_title'
  | 'search_label'
  | 'search_placeholder'
  | 'search_guides'
  | 'search_entries'
  | 'search_more'
  | 'search_none'
  | 'search_none_help'
  | 'search_count_one'
  | 'search_count'
  | 'search_kind_guide'
  | 'search_dev_missing'
  | 'search_error';

export const ui: Record<Lang, Record<UIKey, string>> = {
  en: {
    ficha_directory: "View in the directory",
    map_enlarge: "Enlarge map",
    postcards_title: "Places on the island",
    plan_title: "Plan your trip",
    photo_credit: "Photo",
    photo_cropped: "cropped",
    photo_credits_title: "Photo credits",
    search_label: "Search Visit Ilha Grande",
    search_placeholder: "Beaches, trails, boats…",
    search_guides: "Guides",
    search_entries: "Posts",
    search_more: "See all {n}",
    search_none: "No results for “{q}”",
    search_none_help: "Try another word, or start with one of these sections:",
    search_count_one: "1 result",
    search_count: "{n} results",
    search_kind_guide: "Guide",
    search_dev_missing: "Search index not available in dev: run astro build once.",
    search_error: "Search failed. Please try again.",
    journey_before: "Before you go",
    journey_arrive: "When you arrive",
    journey_island: "On the island",
    filter_beaches: "Beaches",
    filter_trails: "Trails",
    filter_tours: "Boat trips",
    nav_itineraries: "Itinerary",
    nav_money: "Paying & money",
    nav_arrival: "From Rio de Janeiro",
    nav_wildlife: "Wildlife",
    nav_things_to_do: "Things to do",
    nav_label: "Main",
    menu: "Menu",
    menu_close: "Close",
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
    home_island: "The island",
    home_chapter: "Chapter",
    home_chapters: "Chapters",
    home_ch_plan: "Plan your trip",
    home_ch_author: "Who’s behind this guide",
    home_all_beaches: "See all beaches",
    home_all_trails: "See all trails",
    home_all_tours: "All about boat trips",
    home_obs_beach: "From the beach",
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
    author_bio: 'Lives on Ilha Grande · runs Pousada CostaVerde · recommended in Lonely Planet',
    footer_disclosure:
      'This guide is written and kept up to date by Ricardo Aparicio, who lives on Ilha Grande and runs Pousada CostaVerde. Recommendations come from local, first-hand experience.',
  },
  fr: {
    ficha_directory: "Voir dans le répertoire",
    map_enlarge: "Agrandir la carte",
    postcards_title: "Lieux de l’île",
    plan_title: "Pour préparer le voyage",
    photo_credit: "Photo",
    photo_cropped: "recadrée",
    photo_credits_title: "Crédits photo",
    search_label: "Rechercher sur Visit Ilha Grande",
    search_placeholder: "Plages, sentiers, bateaux…",
    search_guides: "Guides",
    search_entries: "Articles",
    search_more: "Voir les {n}",
    search_none: "Aucun résultat pour « {q} »",
    search_none_help: "Essayez un autre mot, ou commencez par l’une de ces rubriques :",
    search_count_one: "1 résultat",
    search_count: "{n} résultats",
    search_kind_guide: "Guide",
    search_dev_missing: "Index de recherche indisponible en dev : lancez astro build une fois.",
    search_error: "La recherche a échoué. Réessayez.",
    journey_before: "Avant de partir",
    journey_arrive: "À l’arrivée",
    journey_island: "Sur l’île",
    filter_beaches: "Plages",
    filter_trails: "Sentiers",
    filter_tours: "Sorties en bateau",
    nav_itineraries: "Itinéraire",
    nav_money: "Payer sur place",
    nav_arrival: "Depuis Rio de Janeiro",
    nav_wildlife: "Animaux",
    nav_things_to_do: "Que faire",
    nav_label: "Principal",
    menu: "Menu",
    menu_close: "Fermer",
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
    home_island: "L’île",
    home_chapter: "Chapitre",
    home_chapters: "Chapitres",
    home_ch_plan: "Préparer le voyage",
    home_ch_author: "Qui écrit ce guide",
    home_all_beaches: "Voir toutes les plages",
    home_all_trails: "Voir tous les sentiers",
    home_all_tours: "Tout sur les sorties en bateau",
    home_obs_beach: "Depuis la plage",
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
    author_bio: 'Vit à Ilha Grande · gère la Pousada CostaVerde · recommandée dans le Lonely Planet',
    footer_disclosure:
      "Ce guide est rédigé et tenu à jour par Ricardo Aparicio, qui vit à Ilha Grande et gère la Pousada CostaVerde. Les recommandations reposent sur une expérience locale et de première main.",
  },
  pt: {
    ficha_directory: "Ver no diretório",
    map_enlarge: "Ampliar mapa",
    postcards_title: "Lugares da ilha",
    plan_title: "Para planejar a viagem",
    photo_credit: "Foto",
    photo_cropped: "recortada",
    photo_credits_title: "Créditos das fotos",
    search_label: "Buscar na Visit Ilha Grande",
    search_placeholder: "Praias, trilhas, barcos…",
    search_guides: "Guias",
    search_entries: "Posts",
    search_more: "Ver os {n}",
    search_none: "Nenhum resultado para «{q}»",
    search_none_help: "Tente outra palavra ou comece por uma destas seções:",
    search_count_one: "1 resultado",
    search_count: "{n} resultados",
    search_kind_guide: "Guia",
    search_dev_missing: "Índice de busca indisponível em dev: rode astro build uma vez.",
    search_error: "Não foi possível buscar. Tente de novo.",
    journey_before: "Antes de viajar",
    journey_arrive: "Ao chegar",
    journey_island: "Na ilha",
    filter_beaches: "Praias",
    filter_trails: "Trilhas",
    filter_tours: "Passeios de barco",
    nav_itineraries: "Roteiro",
    nav_money: "Como pagar",
    nav_arrival: "Saindo do Rio",
    nav_wildlife: "Animais",
    nav_things_to_do: "O que fazer",
    nav_label: "Principal",
    menu: "Menu",
    menu_close: "Fechar",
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
    home_island: "A ilha",
    home_chapter: "Capítulo",
    home_chapters: "Capítulos",
    home_ch_plan: "Planeje a viagem",
    home_ch_author: "Quem escreve este guia",
    home_all_beaches: "Ver todas as praias",
    home_all_trails: "Ver todas as trilhas",
    home_all_tours: "Tudo sobre os passeios de barco",
    home_obs_beach: "Da praia",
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
    author_bio: 'Mora na Ilha Grande · administra a Pousada CostaVerde · recomendada no Lonely Planet',
    footer_disclosure:
      'Este guia é escrito e mantido por Ricardo Aparicio, que mora na Ilha Grande e administra a Pousada CostaVerde. As recomendações vêm da experiência local, em primeira mão.',
  },
  es: {
    ficha_directory: "Ver en el directorio",
    map_enlarge: "Ampliar mapa",
    postcards_title: "Lugares de la isla",
    plan_title: "Para planear el viaje",
    photo_credit: "Foto",
    photo_cropped: "recortada",
    photo_credits_title: "Créditos de las fotos",
    search_label: "Buscar en Visit Ilha Grande",
    search_placeholder: "Playas, senderos, barcos…",
    search_guides: "Guías",
    search_entries: "Entradas",
    search_more: "Ver los {n}",
    search_none: "Sin resultados para «{q}»",
    search_none_help: "Probá con otra palabra o empezá por una de estas secciones:",
    search_count_one: "1 resultado",
    search_count: "{n} resultados",
    search_kind_guide: "Guía",
    search_dev_missing: "Índice de búsqueda no disponible en dev: corré astro build una vez.",
    search_error: "No se pudo buscar. Probá de nuevo.",
    journey_before: "Antes de viajar",
    journey_arrive: "Al llegar",
    journey_island: "En la isla",
    filter_beaches: "Playas",
    filter_trails: "Senderos",
    filter_tours: "Paseos en barco",
    nav_itineraries: "Itinerario",
    nav_money: "Cómo pagar",
    nav_arrival: "Desde Argentina",
    nav_wildlife: "Animales",
    nav_things_to_do: "Qué hacer",
    nav_label: "Principal",
    menu: "Menú",
    menu_close: "Cerrar",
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
    home_island: "La isla",
    home_chapter: "Capítulo",
    home_chapters: "Capítulos",
    home_ch_plan: "Planeá el viaje",
    home_ch_author: "Quién te lo cuenta",
    home_all_beaches: "Ver todas las playas",
    home_all_trails: "Ver todos los senderos",
    home_all_tours: "Todo sobre los paseos en barco",
    home_obs_beach: "Desde la playa",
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
    author_bio: 'Vive en Ilha Grande · gestiona la Pousada CostaVerde · recomendada en Lonely Planet',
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
