import { EventCategory } from "../../../../@types";

export const categoryTerms: Record<EventCategory, string[]> = {
  [EventCategory.MUSIC]: [
    "música",
    "rock",
    "pop",
    "jazz",
    "blues",
    "clássica",
    "música clássica",
    "eletrônica",
    "hip hop",
    "rap",
    "sertanejo",
    "mpb",
    "reggae",
  ],

  [EventCategory.THEATER]: [
    "teatro",
    "drama",
    "musical",
    "teatro infantil",
    "ópera",
  ],

  [EventCategory.CINEMA]: [
    "filme",
    "cinema",
    "animação",
    "exibição",
    "sessão",
    "reexibição",
    "clássico",
  ],

  [EventCategory.DANCE]: ["dança", "balé", "ballet", "dança contemporânea"],

  [EventCategory.EXHIBITION]: [
    "belas artes",
    "arte",
    "artes visuais",
    "exposição",
    "museu",
    "galeria",
  ],

  [EventCategory.FAIR]: [
    "feira",
    "feiras e festivais",
    "festival",
    "feira comercial",
    "feira de artesanato",
    "mercado",
  ],

  [EventCategory.WORKSHOP]: [
    "workshop",
    "oficina",
    "palestra",
    "seminário",
    "aula",
    "curso",
    "treinamento",
  ],

  [EventCategory.LITERATURE]: [
    "literatura",
    "literário",
    "livro",
    "livros",
    "poesia",
    "leitura",
    "evento de autor",
    "autor",
  ],

  [EventCategory.POPULAR_CULTURE]: [
    "cultural",
    "cultura",
    "cultura popular",
    "folclore",
    "folclórico",
    "comunitário",
    "comunidade",
    "carnaval",
  ],

  [EventCategory.OTHER]: [],
};
