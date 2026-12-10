// Configuration centrale MIYU V1.0 — Modifiez facilement le numéro WhatsApp et les tarifs ici.
export const MIYU_CONFIG = {
  brandName: 'MIYU',
  fullName: 'MIYU - Restaurant & Lounge Bar - Pointe-Noire',
  officialSlogan:
    'Une maison élégante, pensée pour prendre le temps. Tables en marbre, lumière dorée, service attentionné : chez MIYU, chaque détail prépare la soirée.',
  heroSubtitle:
    'Une maison élégante, pensée pour prendre le temps. Tables en marbre, lumière dorée, service attentionné.',
  heroLocationSubtitle:
    'Restaurant - Lounge bar - Rooftop - K Galerie, 205 Avenue François Charles, Pointe-Noire',
  cuisine: 'Pan-asiatique - Japon x Congo x France',
  address:
    'K Galerie, Bloc 143, 205 Avenue François Charles Centre Ville, REF : Nouveau SNPC Bâtiment, Pointe-Noire, République du Congo',
  // Numéro WhatsApp unique pour tout le site (format international sans + ni espaces pour wa.me)
  whatsappDigits: '242057739999',
  whatsappDisplay: '+242 05 773 9999',
  instagramHandle: '@miyu_pnr',
  instagramUrl: 'https://www.instagram.com/miyu_pnr/',
  hashtags: '#MIYU #miyuexperience #pointenoire',
  loyaltyUrl: 'https://cartedefidelitemiyu.netlify.app/',
  christmasBannerText:
    '🎄 SPECIAL CHRISTMAS 25 & 26 DÉC - 45.000 F / personne - Kir Royal + Mimosa de bienvenue offerts - Réservez avant le 20 Déc',
  // Mettre 15000 si le tarif est confirmé ; laisser null pour afficher "Plat Signature - Demandez le prix sur WhatsApp"
  signatureBeefCurryPrice: null as number | null,
  corporateLunchBoxPrice: 18000,
  corporateFreeDeliveryMinQty: 6,
  christmasMenuPricePerPerson: 45000,
  tropikPafPrice: 5000,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${MIYU_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatFcfaDots(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
