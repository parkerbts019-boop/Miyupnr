import { ExternalLink, MapPin, Phone, Instagram } from 'lucide-react';
import { MIYU_CONFIG, buildWhatsAppUrl } from '../config/miyuConfig';
import { PARTNERS } from '../data/miyuData';
import { MiyuBrandLogo } from './MiyuBrandLogo';

interface LoyaltyAndFooterProps {
  onOpenPrestigeMenu: () => void;
}

export function LoyaltyAndFooter({
  onOpenPrestigeMenu,
}: LoyaltyAndFooterProps) {
  return (
    <>
      {/* SECTION CARTE FIDÉLITÉ */}
      <section
        id="fidelite"
        className="miyu-waves-bg border-b border-[#C9A86A]/20 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-xl border border-[#C9A86A]/40 bg-[#07211E] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
                  🎁 CARTE FIDÉLITÉ MIYU - 1 visite = 1 point. 5 visites = 1 plat
                  offert.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#C9A86A] sm:text-base">
                  🎄 Vous êtes venu pour Noël ? Merci. Votre fidélité continue
                  en Janvier. Revenez en Janvier et gagnez 2 points au lieu de 1.
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#F7F4EC]/75 sm:text-sm">
                  Noël 25 &amp; 26 Déc = 1 point normal. Janvier = 2 points par
                  visite.
                </p>

                <p className="mt-4 border-t border-[#C9A86A]/20 pt-4 text-sm font-medium leading-relaxed text-[#F7F4EC]/90 sm:text-base">
                  Carte Famille MIYU : Toute la famille gagne des points sur la
                  même carte. Elle avance 4x plus vite.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={MIYU_CONFIG.loyaltyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="miyu-gold-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap uppercase sm:text-sm"
                >
                  <span>VOIR MA CARTE MIYU</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER + COLLECTION PRESTIGE CACHÉE */}
      <footer
        id="contact"
        className="scroll-mt-28 bg-[#061A17] py-12 text-[#F7F4EC]/85 sm:scroll-mt-32 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-[#C9A86A]/20 pb-10 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <MiyuBrandLogo variant="footer" />
              <p className="mt-4 text-sm leading-relaxed text-[#F7F4EC]/80">
                {MIYU_CONFIG.officialSlogan}
              </p>
              <p className="mt-3 text-xs tracking-wide text-[#C9A86A]/85">
                {MIYU_CONFIG.hashtags}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-xs font-semibold tracking-wider text-[#C9A86A] uppercase">
                Adresse &amp; Contact
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A86A]"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{MIYU_CONFIG.address}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C9A86A]"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppUrl('Bonjour MIYU Pointe-Noire.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#F7F4EC] hover:text-[#C9A86A] tabular-nums"
                >
                  WhatsApp : {MIYU_CONFIG.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram
                  className="h-4 w-4 shrink-0 text-[#C9A86A]"
                  aria-hidden="true"
                />
                <a
                  href={MIYU_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A86A]"
                >
                  Instagram : {MIYU_CONFIG.instagramHandle}
                </a>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C9A86A] uppercase">
                  Horaires &amp; Espaces
                </p>
                <ul className="mt-2 space-y-1.5 text-[#F7F4EC]/80">
                  <li>Restaurant · Déjeuner &amp; dîner</li>
                  <li>Lounge bar · Apéritifs</li>
                  <li>Rooftop · Soirées &amp; afterworks</li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C9A86A] uppercase">
                  Partenaires
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F7F4EC]/75">
                  {PARTNERS.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="font-display text-base italic text-[#C9A86A]">
              MIYU - Une maison élégante, pensée pour prendre le temps.
            </p>

            {/* COLLECTION PRESTIGE - Lien discret en tout petit en gris ouvrant l'onglet caché PRESTIGE */}
            <button
              type="button"
              onClick={onOpenPrestigeMenu}
              className="text-[11px] text-neutral-500 transition-colors hover:text-neutral-300"
            >
              Collection Prestige - Sur demande
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

export default LoyaltyAndFooter;

