import { MIYU_CONFIG, formatFcfaDots } from '../config/miyuConfig';

export type VisualVariant =
  | 'dining'
  | 'sushi'
  | 'wok'
  | 'grill'
  | 'cocktail'
  | 'rooftop'
  | 'party'
  | 'brunch';

export interface PhotoCrop {
  src: string;
  alt: string;
  caption?: string;
  visualVariant?: VisualVariant;
  objectPosition?: string;
  scaleClass?: string;
}

export type MenuSectionId = 'nouveaux' | 'signature' | 'famille' | 'gouter';

export interface MenuItem {
  id: string;
  section: MenuSectionId;
  name: string;
  priceNumeric: number | null;
  priceLabel: string;
  isFromPrice?: boolean;
  description: string;
  marketingNote?: string;
  ctaLabel?: string;
  photo: PhotoCrop;
}

export interface SpaceCardData {
  id: string;
  title: string;
  subtitle: string;
  highlights: string;
  buttonLabel: string;
  target: 'menu' | 'bar' | 'evenements';
  photo: PhotoCrop;
}

export interface CocktailPreviewItem {
  id: string;
  name: string;
  description: string;
  photo: PhotoCrop;
}

export interface EventCardData {
  id: string;
  dateTag: string;
  title: string;
  priceHighlight?: string;
  description: string;
  dressCode?: string;
  buttonLabel: string;
  photo: PhotoCrop;
  actionType: 'tropik' | 'christmas' | 'brunch';
}

export const HERO_PHOTO: PhotoCrop = {
  src: '/src/assets/images/boeuf_curry_rouge_1797338405895.jpg',
  alt: 'Bœuf au Curry Rouge Thaïlandais avec Riz Blanc servi sur table en marbre chez MIYU Pointe-Noire',
  objectPosition: '50% 50%',
  scaleClass: 'scale-[1.02]',
};

export const SPACES_DATA: SpaceCardData[] = [
  {
    id: 'restaurant',
    title: 'RESTAURANT',
    subtitle: 'Déjeuner & dîner',
    highlights: 'Bœuf au Curry Rouge, Poisson Spécial à la Congolaise, Robata Yaki Prawns',
    buttonLabel: 'Voir le Menu',
    target: 'menu',
    photo: {
      src: '/src/assets/images/poisson_special_congolaise_1797338406030.jpg',
      alt: 'Poisson Spécial à la Congolaise avec sauce tomate oignon, plantain doré et riz blanc',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.02]',
    },
  },
  {
    id: 'lounge-bar',
    title: 'LOUNGE BAR',
    subtitle: 'Cocktails & vins',
    highlights: 'Cocktail St-Germain, Kir Royal, Carte des Vins',
    buttonLabel: 'Voir le Bar',
    target: 'bar',
    photo: {
      src: '',
      alt: 'Comptoir du Lounge Bar MIYU en vert émeraude et lumière dorée',
      caption: 'Cocktails signature & carte des vins',
      visualVariant: 'cocktail',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'rooftop',
    title: 'ROOFTOP',
    subtitle: 'Soirées & afterworks',
    highlights: 'Tropik, Noël, Brunch',
    buttonLabel: 'Voir les Événements',
    target: 'evenements',
    photo: {
      src: '',
      alt: 'Rooftop MIYU Pointe-Noire — Soirées, afterworks, Tropik, Noël et Brunch',
      caption: 'Rooftop panoramique · Soirées & Afterworks',
      visualVariant: 'rooftop',
      objectPosition: '50% 50%',
      scaleClass: '',
    },
  },
];

export const LOUNGE_BAR_SHOWCASE: CocktailPreviewItem[] = [
  {
    id: 'st-germain',
    name: 'Cocktail St-Germain',
    description:
      "Création élégante et rafraîchissante d'inspiration française, associant liqueur florale de fleur de sureau, gin et vin pétillant.",
    photo: {
      src: '',
      alt: 'Cocktail St-Germain servi avec menthe fraîche et concombre chez MIYU',
      caption: 'Cocktail St-Germain · Fleur de sureau & bulles',
      visualVariant: 'cocktail',
      objectPosition: '50% 52%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'mai-tai',
    name: 'Mai Tai & Classiques',
    description:
      'Cocktail tropical emblématique élaboré sur mesure au bar, servi sur table en marbre sous la lumière dorée.',
    photo: {
      src: '',
      alt: 'Cocktail Mai Tai garni de citron déshydraté et menthe chez MIYU',
      caption: 'Mai Tai & Classiques sur mesure',
      visualVariant: 'cocktail',
      objectPosition: '50% 53%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'ocean-cider',
    name: 'Ocean Cider & Carte des Vins',
    description:
      'Signatures du bar, Kir Royal, Mimosa et sélection de vins pour vos apéritifs et soirées à Pointe-Noire.',
    photo: {
      src: '',
      alt: 'Cocktail Ocean Cider au Lounge Bar MIYU',
      caption: 'Ocean Cider & Vins sélectionnés',
      visualVariant: 'brunch',
      objectPosition: '50% 49%',
      scaleClass: 'scale-[1.04]',
    },
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // A. PREMIÈRE FOIS CHEZ MIYU ? COMMENCEZ ICI - PLAT DES NOUVEAUX
  {
    id: 'edamame-truffe',
    section: 'nouveaux',
    name: 'Edamame à la Truffe & Parmesan',
    priceNumeric: 12000,
    priceLabel: '12.000 M',
    description: 'Soja bouilli, truffe, parmesan et sel casher.',
    marketingNote:
      "C'est notre plat le plus accessible. Goûtez MIYU sans vous ruiner.",
    ctaLabel: 'JE GOÛTE POUR 12.000 M',
    photo: {
      src: '',
      alt: 'Edamame à la Truffe & Parmesan servis sur table en marbre',
      caption: 'Edamame Truffe & Parmesan',
      visualVariant: 'dining',
      objectPosition: '50% 53%',
      scaleClass: 'scale-[1.04]',
    },
  },

  // B. MENU SIGNATURE
  {
    id: 'boeuf-curry-rouge',
    section: 'signature',
    name: 'Bœuf au Curry Rouge Thaïlandais avec Riz Blanc',
    priceNumeric: MIYU_CONFIG.signatureBeefCurryPrice,
    priceLabel: MIYU_CONFIG.signatureBeefCurryPrice
      ? `${formatFcfaDots(MIYU_CONFIG.signatureBeefCurryPrice)} M`
      : 'Plat Signature - Demandez le prix sur WhatsApp',
    description: 'Notre plat le plus aimé. Le préféré des familles.',
    photo: {
      src: '/src/assets/images/boeuf_curry_rouge_1797338405895.jpg',
      alt: 'Bœuf au Curry Rouge Thaïlandais crémeux avec bol de riz blanc parfumé',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.02]',
    },
  },
  {
    id: 'tataki-saumon',
    section: 'signature',
    name: 'Tataki de Saumon Champagne-Goma',
    priceNumeric: 15000,
    priceLabel: '15.000 M',
    description: 'Saumon saisi, furikake, crème de sésame, edamame (6 pcs).',
    photo: {
      src: '',
      alt: 'Tataki de saumon saisi au furikake et crème de sésame',
      caption: 'Tataki de Saumon · 6 pièces',
      visualVariant: 'sushi',
      objectPosition: '50% 60%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'pad-thai',
    section: 'signature',
    name: 'Pad Thaï aux Nouilles',
    priceNumeric: 15000,
    priceLabel: 'dès 15.000 M',
    isFromPrice: true,
    description: 'Nouilles de riz sautées, sauce tamarin, poulet...',
    photo: {
      src: '',
      alt: 'Pad Thaï aux nouilles sautées au wok et sauce tamarin',
      caption: 'Wok Pad Thaï · Sauce tamarin',
      visualVariant: 'wok',
      objectPosition: '50% 56%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'rouleau-chef-myo',
    section: 'signature',
    name: 'Rouleau Croustillant du Chef MYO',
    priceNumeric: 22000,
    priceLabel: '22.000 M',
    description: "Crevette tempura, mayo truffe, avocat, tobiko, feuille d'or 24k (8 pcs).",
    photo: {
      src: '',
      alt: 'Rouleau croustillant du Chef MYO à la feuille d’or 24k',
      caption: 'Création Sushi · Feuille d’or 24k',
      visualVariant: 'sushi',
      objectPosition: '50% 55%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'robata-yaki-prawns',
    section: 'signature',
    name: 'Robata Yaki Prawns',
    priceNumeric: null,
    priceLabel: 'Sur demande WhatsApp',
    description:
      "De majestueuses crevettes royales grillées à la flamme Robata, accompagnées de yuzu kosho aux notes d'agrumes, de kimchi épicé et de wakamé frais.",
    photo: {
      src: '',
      alt: 'Robata Yaki Prawns grillées sur brasero japonais chez MIYU',
      caption: 'Grillade Robata · Yuzu Kosho',
      visualVariant: 'grill',
      objectPosition: '50% 45%',
      scaleClass: 'scale-[1.04]',
    },
  },
  {
    id: 'salmon-avocado-maki',
    section: 'signature',
    name: 'Salmon & Avocado Maki',
    priceNumeric: null,
    priceLabel: 'Sur demande WhatsApp',
    description: 'Makis au saumon et avocat, sésame noir, gingembre, wasabi.',
    photo: {
      src: '',
      alt: 'Salmon & Avocado Maki servis avec gingembre et wasabi',
      caption: 'Makis Saumon & Avocat · Sésame noir',
      visualVariant: 'sushi',
      objectPosition: '50% 56%',
      scaleClass: 'scale-[1.04]',
    },
  },

  // C. MENU FAMILLE MIYU - LE PLATEAU ARC-EN-CIEL
  {
    id: 'plateau-arc-en-ciel',
    section: 'famille',
    name: '👨‍👩‍👧‍👦 MENU FAMILLE MIYU - LE PLATEAU ARC-EN-CIEL',
    priceNumeric: 65000,
    priceLabel: '65.000 M - Pour 2 à 4 personnes',
    description: '30 pièces de sushis, sashimis et makis, à partager.',
    marketingNote:
      "Soit seulement 16.250 M par personne si vous êtes 4. C'est moins cher qu'un plat seul à 22.000 M, et vous goûtez à tout. Venez en famille, on s'occupe de tout. Un seul prix pour toute la famille.",
    ctaLabel: 'JE RÉSERVE POUR MA FAMILLE',
    photo: {
      src: '/src/assets/images/plateau_arc_en_ciel_1797338406074.jpg',
      alt: 'Grand plateau noir avec 30 pièces de sushis, sashimis et makis colorés au saumon, thon et avocat',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.02]',
    },
  },

  // D. GOÛTER MIYU - POUR LES HEURES CREUSES
  {
    id: 'brochettes-poulet-teriyaki',
    section: 'gouter',
    name: 'Brochettes de Poulet Teriyaki',
    priceNumeric: null,
    priceLabel: 'Sur demande WhatsApp',
    description: 'Pour les heures creuses 15h-17h, venez goûter.',
    photo: {
      src: '/src/assets/images/brochettes_poulet_teriyaki_1797338405585.jpg',
      alt: 'Brochettes de poulet teriyaki grillées caramélisées aux graines de sésame',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.02]',
    },
  },
  {
    id: 'nouilles-sautees-poulet',
    section: 'gouter',
    name: 'Nouilles Sautées au Poulet',
    priceNumeric: null,
    priceLabel: 'Sur demande WhatsApp',
    description: 'Pour les heures creuses 15h-17h, venez goûter.',
    photo: {
      src: '',
      alt: 'Bol de nouilles sautées au poulet et légumes colorés avec baguettes',
      caption: 'Nouilles Sautées au Poulet & Légumes',
      visualVariant: 'wok',
      objectPosition: '50% 49%',
      scaleClass: 'scale-[1.04]',
    },
  },
];

export const CORPORATE_LUNCH_PHOTO: PhotoCrop = {
  src: '/src/assets/images/corporate_lunch_box_1797338404924.jpg',
  alt: 'Corporate Lunch Box noire élégante avec riz, poulet teriyaki, légumes et sushis',
  objectPosition: '50% 50%',
  scaleClass: 'scale-[1.02]',
};

export const EVENTS_DATA: EventCardData[] = [
  {
    id: 'tropik',
    dateTag: '11 DÉC - TROPIK x ZÉRO HEURE - Dès 19H00',
    title: 'TROPIK - LET THE RHYTHM TAKE OVER',
    priceHighlight: 'PAF : 5.000 FCFA',
    description:
      'En collaboration avec @zero_heure. One last time. Bigger, bolder, louder. Partenariat Beaufort Lager. Sponsors : Sada Motors, Valencia, PNC Britone. Musique : Warm up Anemonedib, Main set 242_jg b2b Eliezakhour - Tribal House.',
    dressCode: 'COME AS YOU ARE, YOUR VIBE IS YOUR DRESS CODE',
    buttonLabel: 'JE RÉSERVE POUR TROPIK',
    photo: {
      src: '',
      alt: 'Soirée TROPIK x Zéro Heure Final Act — 11 Décembre dès 19h00 sur le Rooftop MIYU',
      caption: '11 DÉC · TROPIK x ZÉRO HEURE',
      visualVariant: 'party',
      objectPosition: '50% 10%',
      scaleClass: '',
    },
    actionType: 'tropik',
  },
  {
    id: 'special-christmas',
    dateTag: '25 & 26 DÉC - SPECIAL CHRISTMAS',
    title: '🎄 SPECIAL CHRISTMAS - 25 & 26 DÉCEMBRE 2026',
    priceHighlight: '45.000 CFA PAR PERSONNE',
    description:
      'Kir Royal + Mimosa de bienvenue offerts avec chaque menu. Musique : Holiday Bells. Ambiance dorée, sapins dorés.',
    buttonLabel: 'JE RÉSERVE NOËL',
    photo: {
      src: '/src/assets/images/christmas_table_noel_1797338403700.jpg',
      alt: 'Table de Noël festive chez MIYU avec bougies dorées et décor rouge et or',
      objectPosition: '50% 50%',
      scaleClass: 'scale-[1.02]',
    },
    actionType: 'christmas',
  },
  {
    id: 'brunch-27',
    dateTag: '27 DÉC 18H00 - TEASER SANS PRIX',
    title: '🎄 27 DÉC - 18H00 - CHRISTMAS & NEW YEAR BRUNCH',
    description:
      "Le Brunch du soir, comme nulle part ailleurs à Pointe-Noire. Un brunch pas comme les autres. Le soir. En famille. Avec l'ambiance MIYU. Places très limitées - 1 seul service. Prix révélé très bientôt - Réservez votre place sur liste d'attente.",
    buttonLabel: 'JE VEUX MA PLACE POUR LE BRUNCH DU 27',
    photo: {
      src: '',
      alt: 'Christmas & New Year Brunch Dimanche 27 Décembre 18h00 chez MIYU',
      caption: '27 DÉC · Brunch du Soir 18h00',
      visualVariant: 'brunch',
      objectPosition: '50% 48%',
      scaleClass: 'scale-[1.03]',
    },
    actionType: 'brunch',
  },
];

export const CHRISTMAS_DAY_SCHEDULE = [
  {
    time: '13h',
    title: 'Mini-Chef MIYU',
    description:
      'Vos enfants apprennent à rouler un maki avec le chef. Atelier 30 min, photo offerte.',
  },
  {
    time: '20h',
    title: 'Soirée Japon x Congo',
    description: 'DJ, Quiz MIYU, Compte à rebours sur le Rooftop.',
  },
];

export const PARTNERS = [
  'Beaufort Lager Bracongo',
  'Sada Motors',
  'Valencia Congo',
  'PNC Britone',
];
