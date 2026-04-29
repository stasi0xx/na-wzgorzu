// ============================================================
// KONFIGURACJA OBIEKTU — edytuj ten plik dla każdego nowego zlecenia
// ============================================================

export const property = {

  // ----------------------------------------------------------
  // META & SEO
  // ----------------------------------------------------------
  meta: {
    title: "Na Wzgórzu | Domki z Bali — Jacuzzi, Bania, SPA",
    description:
      "Drewniane domki z bali w Bieszczadach — Polańczyk. Prywatne jacuzzi, bania ogrzewana drewnem, SPA i masaże. Do 6 osób. Rezerwacje bezpośrednie online.",
    language: "pl",
  },

  // ----------------------------------------------------------
  // PODSTAWOWE INFO
  // ----------------------------------------------------------
  name: "Na Wzgórzu",
  location: "Polańczyk, Bieszczady",
  tagline: "Gdzie góry spotykają się z ogniem i parą.",
  description:
    "Drewniane domki z bali na wzgórzu — jacuzzi, bania i cisza Bieszczad na wyciągnięcie ręki.",
  narrative:
    "Tu nie ma pośpiechu. Jest para unosząca się nad jacuzzi i zapach drewna z bani. Jest widok na bieszczadzkie wzgórza i cisza, której szukałeś od miesięcy. Zanurzasz się w gorącej wodzie, patrzysz w gwiazdy i rozumiesz — tutaj czas nie istnieje.",

  // ----------------------------------------------------------
  // DANE OBIEKTU
  // ----------------------------------------------------------
  capacity: {
    min: 2,
    max: 6,
  },
  area: {
    interior: "do uzupełnienia",
    terrace: "do uzupełnienia",
  },
  distanceToLake: "8,5 km do Zalewu Solina",

  // ----------------------------------------------------------
  // KONTAKT
  // ----------------------------------------------------------
  contact: {
    phones: ["+48 503 012 663"],
    email: "nawzgorzudomkizbali@gmail.com",
    facebook: "https://www.facebook.com/na.wzgorzu.domki.z.bali",
    instagram: "https://www.instagram.com",
  },

  // ----------------------------------------------------------
  // CENNIK
  // ----------------------------------------------------------
  pricing: {
    currency: "zł",
    seasons: [
      { months: [1, 2, 3, 11, 12], rate: 580 },
      { months: [4, 10],           rate: 580 },
      { months: [5, 9],            rate: 580 },
      { months: [6],               rate: 580 },
      { months: [7, 8],            rate: 580 },
    ],
    weekendSurcharge: 0,
    minNights: 2,
    maxNights: 14,
    maxGuests: 6,
    displayFrom: "580 zł",
    displaySuffix: "za noc · rezerwacja bezpośrednia",
  },

  cancellationPolicy: "Bezpłatne odwołanie do 7 dni przed przyjazdem",

  // ----------------------------------------------------------
  // STATYSTYKI (sekcja Description)
  // ----------------------------------------------------------
  stats: [
    { value: "2–6",       label: "Osób" },
    { value: "Bieszczady", label: "Lokalizacja" },
    { value: "Jacuzzi + Bania", label: "Wellness" },
    { value: "8,5 km",   label: "Zapora Solina" },
  ],

  // ----------------------------------------------------------
  // UDOGODNIENIA (AmenitiesGrid — bento 3×3)
  // ----------------------------------------------------------
  amenities: [
    {
      id: "nature",
      label: "Widok na góry",
      desc: "Domki na wzgórzu z panoramą bieszczadzkich lasów",
      image: "/na-wzgorzu/widok.jpg",
      large: true,
    },
    {
      id: "jacuzzi",
      label: "Prywatne jacuzzi",
      desc: "Zewnętrzne jacuzzi z widokiem na las",
      image: "/na-wzgorzu/jacuzii.jpg",
    },
    {
      id: "bania",
      label: "Bania drewniana",
      desc: "Ogrzewana drewnem, tradycyjna rosyjska bania",
      image: null,
    },
    {
      id: "parking",
      label: "Parking",
      desc: "Bezpłatny parking przy domkach",
      image: null,
    },
    {
      id: "kitchen",
      label: "Pełna kuchnia",
      desc: "Aneks z mikrofalą, lodówką, ekspresem i zmywarką",
      image: "/na-wzgorzu/kuchnia.jpg",
      wide: true,
    },
  ],

  // ----------------------------------------------------------
  // MARQUEE — tagi przewijające się w pasku
  // ----------------------------------------------------------
  marquee: [
    "JACUZZI",
    "BANIA DREWNIANA",
    "DO 6 OSÓB",
    "SZYBKI WIFI",
    "PARKING",
    "GRILL",
    "TARAS Z WIDOKIEM",
    "SPA & MASAŻE",
    "BIESZCZADY",
    "ZAPORA SOLINA 8,5 KM",
    "WIDOK NA GÓRY",
    "CZYNNE CAŁY ROK",
  ],

  // ----------------------------------------------------------
  // KARTY ZDJĘCIOWE (sekcja Description)
  // ----------------------------------------------------------
  descriptionCards: [
    { image: "/na-wzgorzu/zewnatrz-latem.jpg",       caption: "Domek w letniej zieleni",         note: "Dwa niezależne domki z bali" },
    { image: "/na-wzgorzu/jacuzii.jpg",               caption: "Jacuzzi na świeżym powietrzu",    note: "Podgrzewane całą dobę" },
    { image: "/na-wzgorzu/taras.jpg",                 caption: "Taras z widokiem na wzgórza",     note: "Grill do dyspozycji gości" },
    { image: "/na-wzgorzu/salon.jpg",                 caption: "Przytulny salon",                 note: "Sofa, TV, ciepłe wnętrze" },
    { image: "/na-wzgorzu/kuchnia.jpg",               caption: "W pełni wyposażona kuchnia",      note: "Lodówka, mikrofalówka, ekspres" },
    { image: "/na-wzgorzu/widok.jpg",                 caption: "Bieszczady za oknem",             note: "Niezapomniany widok na góry" },
    { image: "/na-wzgorzu/sypialnia.jpg",             caption: "Sypialnia",                       note: "Ciche noce w górach" },
    { image: "/na-wzgorzu/zewn%C4%85trz%20zim%C4%85.jpg", caption: "Domek zimą",              note: "Otwarty cały rok" },
    { image: "/na-wzgorzu/widok1.jpg",                caption: "Panorama bieszczadzkich wzgórz",  note: "Idealne miejsce na odpoczynek" },
    { image: "/na-wzgorzu/zjezdzalnia.jpg",           caption: "Atrakcje dla dzieci",             note: "Plac zabaw na posesji" },
  ],

  // ----------------------------------------------------------
  // GALERIA
  // ----------------------------------------------------------
  gallery: [
    { src: "/na-wzgorzu/zewnatrz-latem.jpg",  alt: "Domki Na Wzgórzu latem" },
    { src: "/na-wzgorzu/jacuzii.jpg",          alt: "Jacuzzi zewnętrzne" },
    { src: "/na-wzgorzu/widok.jpg",            alt: "Widok na Bieszczady" },
    { src: "/na-wzgorzu/salon.jpg",            alt: "Salon w domku" },
    { src: "/na-wzgorzu/kuchnia.jpg",          alt: "Kuchnia" },
    { src: "/na-wzgorzu/taras.jpg",            alt: "Taras z grillem" },
    { src: "/na-wzgorzu/zewn%C4%85trz%20zim%C4%85.jpg", alt: "Domki zimą" },
  ],

  // ----------------------------------------------------------
  // OPINIE GOŚCI
  // ----------------------------------------------------------
  reviews: [
    {
      name: "Marta Kowalczyk",
      date: "Lipiec 2024",
      text: "Cicho i spokojnie. Czysty, zadbany domek. Właściciel bardzo pomocny i przyjazny. Jacuzzi wieczorami to coś niesamowitego — gwiazdy nad głową i para unosząca się w chłodnym powietrzu. Na pewno wrócimy.",
      image: "https://picsum.photos/seed/portrait-marta/200/200",
    },
    {
      name: "Tomasz Wiśniewski",
      date: "Sierpień 2024",
      text: "Idealne miejsce na długi weekend we dwoje. Bania na drewnie, jacuzzi i absolutna cisza — tego właśnie szukaliśmy. Domek czysty i przytulny, z pięknymi widokami na lasy. Szczerze polecam.",
      image: "https://picsum.photos/seed/portrait-tomasz/200/200",
    },
    {
      name: "Agnieszka Nowak",
      date: "Październik 2024",
      text: "Bieszczady jesienią to magia — a tu jeszcze jacuzzi i bania po górskim spacerze. Domki są przepiękne, właściciel bardzo pomocny. Wrócimy na zimę, bo zdjęcia ze śniegiem wyglądają bajecznie.",
      image: "https://picsum.photos/seed/portrait-agnieszka/200/200",
    },
  ],

  // ----------------------------------------------------------
  // ATRAKCJE W OKOLICY
  // ----------------------------------------------------------
  attractions: [
    {
      km: "0.2",
      name: "Jazda konna",
      tag: "Sport & Rekreacja",
      desc: "Stajnia zaledwie 200 m od domków — przejażdżki konne po bieszczadzkich szlakach dla całej rodziny, również dla dzieci.",
      image: "/na-wzgorzu/widok2.jpg",
      side: "right" as const,
      suffix: "km od domku",
    },
    {
      km: "8.5",
      name: "Zapora na Solinie",
      tag: "Jezioro & Widoki",
      desc: "Jedna z największych zapór w Polsce — rejs statkiem, kajaki, wędkowanie i plaże nad Jeziorem Solińskim. Idealna wycieczka na pół dnia.",
      image: "/na-wzgorzu/widok1.jpg",
      side: "left" as const,
      suffix: "km od domku",
    },
    {
      km: "30",
      name: "Skansen w Sanoku",
      tag: "Kultura & Historia",
      desc: "Jeden z największych skansenów w Polsce — zabytkowa architektura Podkarpacia wśród malowniczych wzgórz. Wyjątkowa wycieczka całodniowa.",
      image: "https://picsum.photos/seed/sanok-skansen-museum/640/420",
      side: "right" as const,
      suffix: "km od domku",
    },
  ],

  // ----------------------------------------------------------
  // KOPIE UI (CTA, nagłówki sekcji)
  // ----------------------------------------------------------
  copy: {
    heroCta:         "Zarezerwuj pobyt",
    heroCtaSecondary: "Odkryj domki",
    bookingLabel:    "Rezerwacja",
    bookingHeading:  "Zaplanuj swój pobyt.",
    bookingSubhead:  "Rezerwacja bezpośrednia — bez pośredników i ukrytych opłat. Wybierz termin i sprawdź dostępność.",
    bookingSubmit:   "Zarezerwuj teraz",
    footerTagline:   "Domki wypoczynkowe dla par i rodzin. Rezerwacje 7 dni w tygodniu.",
    copyright:       "© 2026 Na Wzgórzu. Wszelkie prawa zastrzeżone.",
  },

} as const

export type Property = typeof property
