export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  objectPosition?: string;
  kicker: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
}

export interface PillarCard {
  id: string;
  label: string;
  targetId: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface UniversRow {
  id: string;
  label: string;
  targetId: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface MenuCourse {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  image: string;
  alt: string;
  imageClassName?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition?: string;
  scaleClass?: string;
}

export const IMAGES = {
  heroWinter: '/src/assets/images/hero_winter_floral_1796332262092.jpg',
  weddingArch: '/src/assets/images/wedding_terracotta_arch_1796332262759.jpg',
  floralCourtyard: '/src/assets/images/floral_atelier_courtyard_1796332263282.jpg',
  yellowPlateDish: '/src/assets/images/nude_yellow_plate_dish_1796332263206.jpg',
  silverCatering: '/src/assets/images/nude_silver_catering_1796332264389.jpg',
  ikebanaCompote: '/src/assets/images/christmas_ikebana_compote_1796332263741.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'ACCUEIL', targetId: 'accueil' },
  { label: 'MARIAGES', targetId: 'realisations' },
  { label: 'ATELIER FLORAL', targetId: 'maison' },
  { label: 'RESTAURANT', targetId: 'table' },
  { label: 'CHEZ VOUS', targetId: 'chez-vous' },
  { label: 'WORKSHOPS', targetId: 'workshop' },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'fleurs-table-fetes',
    image: IMAGES.heroWinter,
    alt: "Bouquet d'hiver composé de sapin, baies rouges et hortensias bordeaux tenu à l'Atelier Nude",
    objectPosition: 'center 35%',
    kicker: 'NUDE CREATIVE HOUSE · CASABLANCA',
    titlePrefix: 'Fleurs, table',
    titleItalic: '& fêtes',
    subtitle:
      'Un atelier floral contemporain et un restaurant. Des bouquets du quotidien aux mariages de grande échelle.',
  },
  {
    id: 'mariages-architecture',
    image: IMAGES.weddingArch,
    alt: 'Cérémonie de mariage sous une arche marocaine en terre cuite ornée de drapés crème et fleurs bordeaux',
    objectPosition: 'center 35%',
    kicker: 'MARIAGES & SCÉNOGRAPHIE · CASABLANCA',
    titlePrefix: 'Décors rares',
    titleItalic: '& instants',
    subtitle:
      "Des installations florales sculpturales pensées pour sublimer l'architecture marocaine et vos célébrations.",
  },
  {
    id: 'table-de-saison',
    image: IMAGES.yellowPlateDish,
    alt: 'Tartare de thon rouge en corolle croustillante servi sur assiette en céramique jaune à la table de Nude',
    objectPosition: 'center center',
    kicker: 'LA TABLE DE NUDE · RUE AÏN EL AOUDA',
    titlePrefix: 'Cuisine vive',
    titleItalic: '& de saison',
    subtitle:
      'Petit-déjeuner, brunch et déjeuner méditerranéen dans une maison lumineuse au cœur de Casablanca.',
  },
  {
    id: 'nude-chez-vous',
    image: IMAGES.floralCourtyard,
    alt: 'Cour marocaine baignée de soleil avec arches ocres, voiles de lin et compositions florales blanches et vert sauge',
    objectPosition: 'center 42%',
    kicker: 'ATELIER FLORAL & CHEZ VOUS',
    titlePrefix: 'L’art floral',
    titleItalic: 'sur mesure',
    subtitle:
      'Bouquets signatures, ateliers ikebana et réceptions privées orchestrées de notre cuisine à votre table.',
  },
];

export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'mariages',
    label: 'MARIAGES & ÉVÉNEMENTS',
    targetId: 'realisations',
    image: IMAGES.weddingArch,
    alt: 'Arche de mariage en terre cuite et installations florales signées Atelier Nude',
    objectPosition: 'center 40%',
  },
  {
    id: 'atelier-floral',
    label: 'ATELIER FLORAL',
    targetId: 'maison',
    image: IMAGES.floralCourtyard,
    alt: 'Compositions botaniques contemporaines dans une cour ensoleillée',
    objectPosition: 'center 45%',
  },
  {
    id: 'restaurant',
    label: 'RESTAURANT',
    targetId: 'table',
    image: IMAGES.yellowPlateDish,
    alt: 'Assiette signature méditerranéenne servie sur céramique jaune vintage',
    objectPosition: 'center center',
  },
  {
    id: 'chez-vous',
    label: 'NUDE CHEZ VOUS',
    targetId: 'chez-vous',
    image: IMAGES.silverCatering,
    alt: "Plat mijoté au safran présenté sur plateau d'argenterie pour vos réceptions",
    objectPosition: 'center center',
  },
];

export const STAT_METRICS: StatMetric[] = [
  { value: '27,7K+', label: 'ABONNÉS INSTAGRAM' },
  { value: '470+', label: 'PUBLICATIONS' },
  { value: '4', label: 'UNIVERS' },
  { value: '1', label: 'ADRESSE À CASABLANCA' },
];

export const UNIVERS_ROWS: UniversRow[] = [
  {
    id: 'u-mariages',
    label: 'MARIAGES & ÉVÉNEMENTS',
    targetId: 'realisations',
    image: IMAGES.weddingArch,
    alt: 'Scénographie de mariage sous arche marocaine et compositions florales Atelier Nude',
    objectPosition: 'center 42%',
  },
  {
    id: 'u-floral',
    label: 'ATELIER FLORAL',
    targetId: 'maison',
    image: IMAGES.floralCourtyard,
    alt: 'Installations botaniques blanches et sauge dans une cour ensoleillée',
    objectPosition: 'center 48%',
  },
  {
    id: 'u-restaurant',
    label: 'RESTAURANT',
    targetId: 'table',
    image: IMAGES.yellowPlateDish,
    alt: 'Assiette signature méditerranéenne servie à la table de Nude',
    objectPosition: 'center center',
  },
  {
    id: 'u-chez-vous',
    label: 'NUDE CHEZ VOUS',
    targetId: 'chez-vous',
    image: IMAGES.silverCatering,
    alt: "Service traiteur d'exception sur plateau d'argenterie",
    objectPosition: 'center center',
  },
  {
    id: 'u-workshops',
    label: 'WORKSHOPS',
    targetId: 'workshop',
    image: IMAGES.ikebanaCompote,
    alt: 'Atelier floral ikebana avec branches et baies hivernales',
    objectPosition: 'center 45%',
  },
];

export const MENU_COURSES: MenuCourse[] = [
  {
    id: 'dejeuner',
    title: 'DÉJEUNER',
    description: 'Cuisine méditerranéenne et européenne légère, produits de saison.',
    priceLabel: 'ENTRÉES DÈS 95 MAD',
    image: IMAGES.yellowPlateDish,
    alt: 'Tartare de thon rouge en corolle croustillante aux agrumes et herbes fraîches',
    imageClassName: 'object-center scale-105',
  },
  {
    id: 'pates-plats',
    title: 'PÂTES & PLATS',
    description: 'Rigatoni, ravioli et plats du jour mijotés, faits maison.',
    priceLabel: 'PLATS DÈS 165 MAD',
    image: IMAGES.silverCatering,
    alt: 'Épaule confite au safran et échalotes glacées servie sur plateau argenté',
    imageClassName: 'object-center scale-110',
  },
  {
    id: 'desserts',
    title: 'DESSERTS & ACCORDS',
    description: 'Tiramisu, medovik, pavlova de saison et coupes de la maison.',
    priceLabel: 'DOUCEURS DÈS 80 MAD',
    image: IMAGES.yellowPlateDish,
    alt: 'Service de table du midi avec verre cristallin et assiette artisanale',
    imageClassName: 'object-[75%_18%] scale-125 brightness-95 contrast-105',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Riad & Drapés',
    subtitle: 'Cérémonie sous arche ocre',
    image: IMAGES.weddingArch,
    alt: 'Cérémonie de mariage sous une arche marocaine drappée de lin ivoire',
    objectPosition: 'center 35%',
  },
  {
    id: 'p2',
    title: 'Cour Solaire',
    subtitle: 'Installation florale sauge',
    image: IMAGES.floralCourtyard,
    alt: 'Colonnes florales blanches et oliviers sous voiles de lin au soleil',
    objectPosition: 'center 50%',
  },
  {
    id: 'p3',
    title: 'Collection Hiver',
    subtitle: 'Bouquet pin & baies rouges',
    image: IMAGES.heroWinter,
    alt: 'Bouquet hivernal sombre et structuré porté sur manteau crème',
    objectPosition: '56% 42%',
    scaleClass: 'scale-110',
  },
  {
    id: 'p4',
    title: 'Atelier Ikebana',
    subtitle: 'Sculpture végétale sur socle',
    image: IMAGES.ikebanaCompote,
    alt: 'Composition ikebana de branches et baies rouges dans une coupe argentée',
    objectPosition: 'center 45%',
  },
];
