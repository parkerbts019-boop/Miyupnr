import { useState, type MouseEvent } from 'react';
import { Briefcase, MessageCircle } from 'lucide-react';
import { CORPORATE_LUNCH_PHOTO } from '../data/miyuData';
import {
  MIYU_CONFIG,
  buildWhatsAppUrl,
  formatFcfaDots,
} from '../config/miyuConfig';
import { MiyuPhoto } from './MiyuPhoto';

export function LunchBoxSection() {
  const [boxCount, setBoxCount] = useState(6);
  const [companyName, setCompanyName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState('');

  const isFreeDelivery = boxCount >= MIYU_CONFIG.corporateFreeDeliveryMinQty;
  const estimatedTotal = boxCount * MIYU_CONFIG.corporateLunchBoxPrice;

  const cleanCompany = companyName.trim();
  const cleanAddress = deliveryAddress.trim();
  const whatsappUrl = buildWhatsAppUrl(
    `Bonjour MIYU, je veux commander ${boxCount} Corporate Lunch Box à 18.000 FCFA. Nom entreprise : ${cleanCompany}. Adresse livraison : ${cleanAddress}.`
  );

  const handleOrderClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!cleanCompany || !cleanAddress) {
      e.preventDefault();
      setFormError(
        "Veuillez indiquer le nom de l'entreprise et l'adresse de livraison."
      );
      return;
    }
    setFormError('');
  };

  return (
    <section
      id="lunchbox"
      className="miyu-waves-bg border-b border-[#C9A86A]/20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#C9A86A]/35 bg-[#07211E] lg:grid-cols-12">
          {/* Visuel Corporate Lunch Box */}
          <div className="lg:col-span-5">
            <MiyuPhoto
              photo={CORPORATE_LUNCH_PHOTO}
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
            />
          </div>

          {/* Contenu + Commande entreprise */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#C9A86A] uppercase">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Entreprises &amp; Bureaux à Pointe-Noire</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
                💼 MIYU À VOTRE PORTE - CORPORATE LUNCH BOX
              </h2>

              <p className="mt-3 text-lg font-bold text-[#C9A86A] tabular-nums sm:text-xl">
                18.000 FCFA - Livraison offerte dès 6 lunch boxes
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/85 sm:text-base">
                Le déjeuner au bureau, version gastronomique. Spicy salmon maki,
                bœuf grillé teriyaki, légumes sautés... préparé avec soin par nos
                chefs et livré directement à votre bureau. Vous êtes une
                entreprise ? Commandez pour votre équipe, on livre.
              </p>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#C9A86A]/20 pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="lunchbox-qty"
                    className="block text-xs font-medium text-[#F7F4EC]/85"
                  >
                    Nombre de boxes
                  </label>
                  <input
                    id="lunchbox-qty"
                    type="number"
                    min={1}
                    max={100}
                    value={boxCount}
                    onChange={(e) =>
                      setBoxCount(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="mt-1 w-full rounded-lg border border-[#C9A86A]/35 bg-[#0B2E2A] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EC] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lunchbox-company"
                    className="block text-xs font-medium text-[#F7F4EC]/85"
                  >
                    Nom entreprise *
                  </label>
                  <input
                    id="lunchbox-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Votre société"
                    className="mt-1 w-full rounded-lg border border-[#C9A86A]/35 bg-[#0B2E2A] px-3.5 py-2.5 text-sm text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lunchbox-address"
                    className="block text-xs font-medium text-[#F7F4EC]/85"
                  >
                    Adresse livraison *
                  </label>
                  <input
                    id="lunchbox-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Centre-Ville, Côte Sauvage..."
                    className="mt-1 w-full rounded-lg border border-[#C9A86A]/35 bg-[#0B2E2A] px-3.5 py-2.5 text-sm text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#F3D79A]">{formError}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#F7F4EC]/80 sm:text-sm">
                  <span className="font-semibold text-[#C9A86A] tabular-nums">
                    Total : {formatFcfaDots(estimatedTotal)} FCFA
                  </span>
                  <span className="mx-2 text-[#C9A86A]/50">·</span>
                  <span>
                    {isFreeDelivery
                      ? 'Livraison offerte incluse'
                      : 'Livraison offerte dès 6 boxes'}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOrderClick}
                  className="miyu-gold-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap uppercase sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>COMMANDER MA LUNCH BOX</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LunchBoxSection;

