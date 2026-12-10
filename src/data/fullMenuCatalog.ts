import { MENU_ITEMS } from './miyuData';

export type FullMenuTabId =
  | 'restaurant'
  | 'sushis'
  | 'grillades'
  | 'vins'
  | 'cocktails'
  | 'bar'
  | 'prestige';

export interface CatalogItem {
  id: string;
  name: string;
  priceNumeric: number | null;
  priceLabel: string;
  description: string;
}

export interface FullMenuCategory {
  title: string;
  items: CatalogItem[];
}

export interface FullMenuTabSection {
  id: FullMenuTabId;
  label: string;
  subtitle?: string;
  categories: FullMenuCategory[];
}

export const FULL_MENU_TABS: FullMenuTabSection[] = [
  {
    id: 'restaurant',
    label: 'RESTAURANT',
    categories: [
      {
        title: 'ENTRÉES',
        items: [
          {
            id: 'edamame-truffe',
            name: 'Edamame à la truffe & parmesan',
            priceNumeric: 12000,
            priceLabel: '12 000 M',
            description: 'Soja bouilli, truffe, parmesan et sel casher.',
          },
          {
            id: 'chicken-popcorn-coreenne',
            name: 'Chicken popcorn à la coréenne',
            priceNumeric: 14000,
            priceLabel: '14 000 M',
            description: 'Entrée signature MIYU.',
          },
          {
            id: 'crabe-carapace-molle',
            name: 'Crabe carapace molle, épices cajun',
            priceNumeric: 16000,
            priceLabel: '16 000 M',
            description: 'Entrée signature MIYU.',
          },
          {
            id: 'tataki-saumon',
            name: 'Tataki de saumon champagne-goma',
            priceNumeric: 15000,
            priceLabel: '15 000 M',
            description:
              'Saumon saisi, furikake, crème de sésame, edamame (6 pcs).',
          },
          {
            id: 'tartare-de-thon',
            name: 'Tartare de thon',
            priceNumeric: 23000,
            priceLabel: '23 000 M',
            description: 'Tataki, tartare & carpaccio.',
          },
          {
            id: 'carpaccio-boeuf-wagyu',
            name: 'Carpaccio de bœuf wagyu',
            priceNumeric: 23000,
            priceLabel: '23 000 M',
            description: 'Tataki, tartare & carpaccio.',
          },
          {
            id: 'bao-ouvert-miyu',
            name: 'Bao ouvert spécial MIYU (2 pcs)',
            priceNumeric: 8000,
            priceLabel: '8 000 M',
            description: 'Dim sum & bao.',
          },
          {
            id: 'har-gow-crevettes',
            name: 'Har gow aux crevettes (4 pcs)',
            priceNumeric: 7000,
            priceLabel: '7 000 M',
            description: 'Dim sum & bao.',
          },
          {
            id: 'ravioli-edamame-truffe',
            name: 'Ravioli edamame à la truffe (4 pcs)',
            priceNumeric: 7000,
            priceLabel: '7 000 M',
            description: 'Dim sum & bao.',
          },
          {
            id: 'salade-de-crabe',
            name: 'Salade de crabe',
            priceNumeric: 17500,
            priceLabel: '17 500 M',
            description: 'Salades & soupes.',
          },
          {
            id: 'soupe-miso-crabe-royal',
            name: "Soupe miso au crabe royal d'Alaska",
            priceNumeric: 13500,
            priceLabel: '13 500 M',
            description: 'Salades & soupes.',
          },
          {
            id: 'soupe-tom-yum',
            name: 'Soupe Tom Yum',
            priceNumeric: 12000,
            priceLabel: '12 000 M',
            description: 'Salades & soupes.',
          },
          {
            id: 'wagyu-sando',
            name: 'Wagyu sando',
            priceNumeric: 18000,
            priceLabel: '18 000 M',
            description: 'Bouchées lounge.',
          },
          {
            id: 'cheese-platter',
            name: 'Cheese platter',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Bouchées lounge.',
          },
        ],
      },
      {
        title: 'PLATS SIGNATURE',
        items: [
          {
            id: 'curry-vert-rouge-thai',
            name: 'Curry vert ou rouge thaï (Bœuf au Curry Rouge & Riz Blanc)',
            priceNumeric: 15000,
            priceLabel: 'dès 15 000 M',
            description: 'Notre plat le plus aimé. Cuisine thaïe, curry & riz.',
          },
          {
            id: 'tulipe-saumon-caviar',
            name: 'Tulipe de saumon, uni & caviar béluga',
            priceNumeric: 18000,
            priceLabel: '18 000 M',
            description: 'Signatures du chef.',
          },
          {
            id: 'pizza-thon-truffe',
            name: 'Pizza thon truffe nouvelle style',
            priceNumeric: 25000,
            priceLabel: '25 000 M',
            description: 'Signatures du chef.',
          },
          {
            id: 'duo-nigiri-tataki',
            name: 'Duo de nigiri tataki (4 pcs)',
            priceNumeric: 16000,
            priceLabel: '16 000 M',
            description: 'Signatures du chef.',
          },
          {
            id: 'poisson-special-congolaise',
            name: 'Poisson Spécial à la Congolaise',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Cuisine pan-asiatique — Japon x Congo x France.',
          },
        ],
      },
      {
        title: 'GRILLADES / ROBATA',
        items: [
          {
            id: 'wagyu-teriyaki-200g',
            name: 'Wagyu teriyaki 200 g (marbre 8-9)',
            priceNumeric: 42000,
            priceLabel: '42 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'boom-boom-kamo-kimchee',
            name: 'Boom Boom Kamo-Kimchee (canard)',
            priceNumeric: 24000,
            priceLabel: '24 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'cotelettes-agneau',
            name: "Côtelettes d'agneau (3 pcs)",
            priceNumeric: 23000,
            priceLabel: '23 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'hibachi-kushiyaki',
            name: 'Hibachi kushiyaki (5 brochettes)',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Bouchées lounge & grillades.',
          },
          {
            id: 'robata-yaki-prawns',
            name: 'Robata Yaki Prawns',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              "Crevettes royales grillées à la flamme Robata, yuzu kosho aux notes d'agrumes, kimchi épicé et wakamé frais.",
          },
          {
            id: 'brochettes-poulet-teriyaki',
            name: 'Brochettes de Poulet Teriyaki',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Brochettes grillées japonaises.',
          },
        ],
      },
      {
        title: 'PLATS PRINCIPAUX',
        items: [
          {
            id: 'pad-thai',
            name: 'Pad thaï aux nouilles',
            priceNumeric: 15000,
            priceLabel: 'dès 15 000 M',
            description: 'Nouilles de riz sautées, sauce tamarin, poulet...',
          },
          {
            id: 'poulet-pad-krapow',
            name: 'Poulet pad krapow',
            priceNumeric: 15000,
            priceLabel: '15 000 M',
            description: 'Cuisine thaïe, curry & riz.',
          },
          {
            id: 'nouilles-sautees-wok',
            name: 'Nouilles sautées',
            priceNumeric: 14000,
            priceLabel: 'dès 14 000 M',
            description: 'Sichuan, nouilles & wok.',
          },
          {
            id: 'crevettes-singapourienne',
            name: 'Crevettes à la singapourienne',
            priceNumeric: 18500,
            priceLabel: '18 500 M',
            description: 'Sichuan, nouilles & wok.',
          },
          {
            id: 'poulet-kung-pao',
            name: 'Poulet kung pao',
            priceNumeric: 15000,
            priceLabel: '15 000 M',
            description: 'Sichuan, nouilles & wok.',
          },
        ],
      },
      {
        title: 'ACCOMPAGNEMENTS',
        items: [
          {
            id: 'riz-blanc-parfume',
            name: 'Riz blanc parfumé',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Accompagnement pour currys et plats au wok.',
          },
          {
            id: 'legumes-sautes-wok',
            name: 'Légumes sautés au wok',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Légumes croquants préparés minute.',
          },
        ],
      },
      {
        title: 'DESSERTS',
        items: [
          {
            id: 'plateau-dessert-miyu',
            name: 'Plateau dessert spécial MIYU',
            priceNumeric: 16000,
            priceLabel: '16 000 M',
            description: 'Assortiment de desserts signature MIYU.',
          },
          {
            id: 'bombe-chocolat-chaud',
            name: 'Bombe au chocolat chaud',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Dessert chaud au chocolat.',
          },
          {
            id: 'creme-brulee-pandan',
            name: 'Crème brûlée pandan',
            priceNumeric: 7000,
            priceLabel: '7 000 M',
            description: 'Crème brûlée parfumée au pandan.',
          },
        ],
      },
    ],
  },
  {
    id: 'sushis',
    label: 'SUSHIS & MAKIS',
    categories: [
      {
        title: 'NIGIRI & SASHIMI',
        items: [
          {
            id: 'nigiri-thon-foie-gras',
            name: 'Nigiri thon au foie gras (2 pcs)',
            priceNumeric: 10000,
            priceLabel: '10 000 M',
            description: 'Nigiri & sashimi.',
          },
          {
            id: 'nigiri-wagyu-caille',
            name: 'Nigiri wagyu, œuf de caille (2 pcs)',
            priceNumeric: 10000,
            priceLabel: '10 000 M',
            description: 'Nigiri & sashimi.',
          },
          {
            id: 'sashimi-saumon-4',
            name: 'Sashimi saumon (4 tranches)',
            priceNumeric: 12000,
            priceLabel: '12 000 M',
            description: 'Nigiri & sashimi.',
          },
        ],
      },
      {
        title: 'MAKIS & ROLLS',
        items: [
          {
            id: 'california-maki-8',
            name: 'California maki (8 pcs)',
            priceNumeric: 15000,
            priceLabel: '15 000 M',
            description: 'Maki.',
          },
          {
            id: 'rouleau-volcan-homard',
            name: 'Rouleau volcan de homard épicé',
            priceNumeric: 22000,
            priceLabel: '22 000 M',
            description: 'Maki signature.',
          },
          {
            id: 'rouleau-chef-myo',
            name: 'Rouleau croustillant du chef Myo',
            priceNumeric: 22000,
            priceLabel: '22 000 M',
            description:
              "Crevette tempura, mayo truffe, avocat, tobiko, feuille d'or 24k (8 pcs).",
          },
          {
            id: 'salmon-avocado-maki',
            name: 'Salmon & Avocado Maki',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              'Makis au saumon et avocat, sésame noir, gingembre, wasabi.',
          },
        ],
      },
      {
        title: 'TEMAKI & GUNKAN',
        items: [
          {
            id: 'temaki-crevettes-tempura',
            name: 'Temaki crevettes tempura (2 pcs)',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Temaki & gunkan.',
          },
          {
            id: 'uni-gunkan-oursin',
            name: 'Uni gunkan, oursin (2 pcs)',
            priceNumeric: 10000,
            priceLabel: '10 000 M',
            description: 'Temaki & gunkan.',
          },
          {
            id: 'ikura-gunkan',
            name: 'Ikura gunkan (2 pcs)',
            priceNumeric: 9000,
            priceLabel: '9 000 M',
            description: 'Temaki & gunkan.',
          },
        ],
      },
      {
        title: 'PLATEAU ARC-EN-CIEL & PLATEAUX MIYU',
        items: [
          {
            id: 'plateau-arc-en-ciel',
            name: 'Plateau arc-en-ciel (30 pcs)',
            priceNumeric: 65000,
            priceLabel: '65 000 M',
            description:
              'Menu Famille 65.000 M - Pour 2 à 4 personnes - 30 pièces - 16.250 M par personne si vous êtes 4.',
          },
          {
            id: 'plateau-sashimi-ocean',
            name: 'Plateau sashimi océan (18 pcs)',
            priceNumeric: 52000,
            priceLabel: '52 000 M',
            description: 'Plateaux MIYU.',
          },
        ],
      },
    ],
  },
  {
    id: 'grillades',
    label: 'GRILLADES',
    categories: [
      {
        title: 'GRILLÉ SIGNATURE & ROBATA',
        items: [
          {
            id: 'wagyu-teriyaki-200g',
            name: 'Wagyu teriyaki 200 g (marbre 8-9)',
            priceNumeric: 42000,
            priceLabel: '42 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'boom-boom-kamo-kimchee',
            name: 'Boom Boom Kamo-Kimchee (canard)',
            priceNumeric: 24000,
            priceLabel: '24 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'cotelettes-agneau',
            name: "Côtelettes d'agneau (3 pcs)",
            priceNumeric: 23000,
            priceLabel: '23 000 M',
            description: 'Grillé signature.',
          },
          {
            id: 'hibachi-kushiyaki',
            name: 'Hibachi kushiyaki (5 brochettes)',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Brochettes grillées façon hibachi.',
          },
          {
            id: 'robata-yaki-prawns',
            name: 'Robata Yaki Prawns',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              "De majestueuses crevettes royales grillées à la flamme Robata, yuzu kosho, kimchi épicé et wakamé frais.",
          },
          {
            id: 'brochettes-poulet-teriyaki',
            name: 'Brochettes de Poulet Teriyaki',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Grillade japonaise laquée au teriyaki.',
          },
        ],
      },
    ],
  },
  {
    id: 'vins',
    label: 'VINS',
    subtitle: 'Carte des Vins - Demandez conseil à notre équipe',
    categories: [
      {
        title: 'VINS ROUGES',
        items: [
          {
            id: 'vin-rouge-margaux-prieure',
            name: 'Château Prieuré-Lichine, Margaux',
            priceNumeric: 130000,
            priceLabel: '130 000 M',
            description: 'Grand cru — Bordeaux, Margaux.',
          },
          {
            id: 'vin-rouge-pomerol-clos',
            name: 'Le Clos du Beau-Père, Pomerol',
            priceNumeric: 105000,
            priceLabel: '105 000 M',
            description: 'Bordeaux, Pomerol.',
          },
          {
            id: 'vin-rouge-st-emilion-charmes',
            name: 'Les Charmes de Grand Corbin, St-Émilion',
            priceNumeric: 45000,
            priceLabel: '45 000 M',
            description: 'Bordeaux, Saint-Émilion.',
          },
        ],
      },
      {
        title: 'VINS BLANCS',
        items: [
          {
            id: 'vin-blanc-chablis-baudouin',
            name: 'Baudouin Millet, Chablis 1er Cru Beauroy',
            priceNumeric: 100000,
            priceLabel: '100 000 M',
            description: 'Bourgogne, Chablis 1er Cru.',
          },
          {
            id: 'vin-blanc-chassagne-bachelet',
            name: 'Bertrand Bachelet, Chassagne-Montrachet',
            priceNumeric: 80000,
            priceLabel: '80 000 M',
            description: 'Bourgogne blanc.',
          },
          {
            id: 'vin-blanc-bottega-soave',
            name: 'Bottega Soave Classico',
            priceNumeric: 30000,
            priceLabel: '30 000 M',
            description: 'Vin blanc italien.',
          },
        ],
      },
      {
        title: 'VINS ROSÉS',
        items: [
          {
            id: 'vin-rose-emotion-provence',
            name: 'Émotion de Provence',
            priceNumeric: 30000,
            priceLabel: '30 000 M',
            description: 'Vin rosé de Provence.',
          },
          {
            id: 'vin-rose-clarendelle',
            name: 'Clarendelle Rosé',
            priceNumeric: 30000,
            priceLabel: '30 000 M',
            description: 'Vin rosé de Bordeaux.',
          },
          {
            id: 'vin-rose-anjou',
            name: "Rosé d'Anjou",
            priceNumeric: 20000,
            priceLabel: '20 000 M',
            description: 'Val de Loire.',
          },
        ],
      },
      {
        title: 'CHAMPAGNES',
        items: [
          {
            id: 'champagne-armand-brignac',
            name: 'Armand de Brignac Brut',
            priceNumeric: 680000,
            priceLabel: '680 000 M',
            description: 'Champagne de prestige.',
          },
          {
            id: 'champagne-dom-perignon',
            name: 'Dom Pérignon Brut',
            priceNumeric: 430000,
            priceLabel: '430 000 M',
            description: 'Champagne millésimé.',
          },
          {
            id: 'champagne-ruinart-blanc',
            name: 'Ruinart Blanc de Blancs',
            priceNumeric: 200000,
            priceLabel: '200 000 M',
            description: 'Maison Ruinart.',
          },
        ],
      },
    ],
  },
  {
    id: 'cocktails',
    label: 'COCKTAILS',
    categories: [
      {
        title: 'COCKTAILS SIGNATURE MIYU',
        items: [
          {
            id: 'cocktail-st-germain',
            name: 'Cocktail St-Germain',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              "Création élégante et rafraîchissante d'inspiration française : liqueur de fleur de sureau, gin et vin pétillant.",
          },
          {
            id: 'cocktail-ocean-cider',
            name: 'Ocean Cider',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Création signature fraîche du Lounge Bar MIYU.',
          },
          {
            id: 'cocktail-sous-cloche',
            name: 'Cocktail sous cloche fumée',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              'Signature du bar servie sous cloche avec fumée aromatique.',
          },
        ],
      },
      {
        title: 'COCKTAILS CLASSIQUES',
        items: [
          {
            id: 'cocktail-kir-royal',
            name: 'Kir Royal',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              'Classique pétillant (offert en bienvenue avec le menu Special Christmas).',
          },
          {
            id: 'cocktail-mimosa',
            name: 'Mimosa',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              'Classique fruité (offert en bienvenue avec le menu Special Christmas).',
          },
          {
            id: 'cocktail-mai-tai',
            name: 'Mai Tai',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description:
              'Cocktail tropical emblématique élaboré sur mesure au bar.',
          },
        ],
      },
    ],
  },
  {
    id: 'bar',
    label: 'BAR & BOISSONS',
    categories: [
      {
        title: 'BOISSONS, JUS, SOFTS, CAFÉS & THÉS',
        items: [
          {
            id: 'bar-mocktails',
            name: 'Mocktails signature & classiques',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Cocktails sans alcool préparés au bar.',
          },
          {
            id: 'bar-bieres-beaufort',
            name: 'Bières (dont Beaufort Lager)',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Carte des bières du Lounge Bar & Rooftop.',
          },
          {
            id: 'bar-spiritueux',
            name: 'Spiritueux & Digestifs',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Sélection de spiritueux du Lounge Bar MIYU.',
          },
          {
            id: 'bar-softs-jus',
            name: 'Softs & Jus frais',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Eaux, sodas et jus frais.',
          },
          {
            id: 'bar-cafes-thes',
            name: 'Cafés & Thés (boissons chaudes)',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Cafés et sélection de thés japonais.',
          },
        ],
      },
      {
        title: 'BOUCHÉES LOUNGE',
        items: [
          {
            id: 'wagyu-sando',
            name: 'Wagyu sando',
            priceNumeric: 18000,
            priceLabel: '18 000 M',
            description: 'Bouchées lounge.',
          },
          {
            id: 'hibachi-kushiyaki',
            name: 'Hibachi kushiyaki (5 brochettes)',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Bouchées lounge.',
          },
          {
            id: 'cheese-platter',
            name: 'Cheese platter',
            priceNumeric: 13000,
            priceLabel: '13 000 M',
            description: 'Bouchées lounge.',
          },
        ],
      },
    ],
  },
  {
    id: 'prestige',
    label: 'PRESTIGE',
    subtitle: 'Collection Prestige · Sur demande pour nos tables VIP',
    categories: [
      {
        title: 'CHAMPAGNES & GRANDS CRUS PRESTIGE',
        items: [
          {
            id: 'champagne-armand-brignac',
            name: 'Armand de Brignac Brut',
            priceNumeric: 680000,
            priceLabel: '680 000 M',
            description: 'Champagne Prestige.',
          },
          {
            id: 'champagne-dom-perignon',
            name: 'Dom Pérignon Brut',
            priceNumeric: 430000,
            priceLabel: '430 000 M',
            description: 'Champagne Prestige.',
          },
          {
            id: 'champagne-ruinart-blanc',
            name: 'Ruinart Blanc de Blancs',
            priceNumeric: 200000,
            priceLabel: '200 000 M',
            description: 'Champagne Prestige.',
          },
          {
            id: 'vin-rouge-margaux-prieure',
            name: 'Château Prieuré-Lichine, Margaux',
            priceNumeric: 130000,
            priceLabel: '130 000 M',
            description: 'Grand Cru Bordeaux — Vin rouge.',
          },
          {
            id: 'vin-rouge-pomerol-clos',
            name: 'Le Clos du Beau-Père, Pomerol',
            priceNumeric: 105000,
            priceLabel: '105 000 M',
            description: 'Pomerol — Vin rouge.',
          },
          {
            id: 'vin-blanc-chablis-baudouin',
            name: 'Baudouin Millet, Chablis 1er Cru Beauroy',
            priceNumeric: 100000,
            priceLabel: '100 000 M',
            description: 'Chablis 1er Cru — Vin blanc.',
          },
        ],
      },
      {
        title: 'CIGARES DE LUXE',
        items: [
          {
            id: 'cigare-davidoff',
            name: 'Davidoff',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Prix auprès de notre équipe.',
          },
          {
            id: 'cigare-olive',
            name: 'Olive Cigar',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Prix auprès de notre équipe.',
          },
          {
            id: 'cigare-gran-robusto-gold',
            name: 'Gran Robusto Gold Edition',
            priceNumeric: null,
            priceLabel: 'Prix sur demande WhatsApp',
            description: 'Prix auprès de notre équipe.',
          },
        ],
      },
    ],
  },
];

// Index unifié (plats vedettes de la page d'accueil + carte défilante complète) pour le panier principal
export const ALL_CART_ITEMS_MAP: Map<string, CatalogItem> = (() => {
  const map = new Map<string, CatalogItem>();

  for (const item of MENU_ITEMS) {
    map.set(item.id, {
      id: item.id,
      name: item.name,
      priceNumeric: item.priceNumeric,
      priceLabel: item.priceLabel,
      description: item.description,
    });
  }

  for (const tab of FULL_MENU_TABS) {
    for (const cat of tab.categories) {
      for (const item of cat.items) {
        if (!map.has(item.id)) {
          map.set(item.id, item);
        }
      }
    }
  }

  return map;
})();
