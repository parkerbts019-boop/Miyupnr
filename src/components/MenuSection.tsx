import { useState } from 'react';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS, type MenuItem, type MenuSectionId } from '../data/miyuData';
import { formatFcfaDots } from '../config/miyuConfig';
import { MiyuPhoto } from './MiyuPhoto';

export interface CartQuantities {
  [itemId: string]: number;
}

interface MenuSectionProps {
  quantities: CartQuantities;
  onUpdateQty: (itemId: string, delta: number) => void;
  onSetQtyAndOpenCart: (itemId: string) => void;
  onQuickReserveFamily: () => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const FILTER_TABS: { id: 'all' | MenuSectionId; label: string }[] = [
  { id: 'all', label: 'Tout le menu' },
  { id: 'nouveaux', label: 'Première fois' },
  { id: 'signature', label: 'Menu Signature' },
  { id: 'famille', label: 'Menu Famille' },
  { id: 'gouter', label: 'Goûter MIYU' },
];

export function MenuSection({
  quantities,
  onUpdateQty,
  onSetQtyAndOpenCart,
  onQuickReserveFamily,
  cartCount,
  cartTotal,
  onOpenCart,
}: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | MenuSectionId>('all');

  const nouveauxItems = MENU_ITEMS.filter((i) => i.section === 'nouveaux');
  const signatureItems = MENU_ITEMS.filter((i) => i.section === 'signature');
  const familleItems = MENU_ITEMS.filter((i) => i.section === 'famille');
  const gouterItems = MENU_ITEMS.filter((i) => i.section === 'gouter');

  const showSection = (id: MenuSectionId) => activeTab === 'all' || activeTab === id;

  const renderQtyControls = (item: MenuItem) => {
    const qty = quantities[item.id] ?? 0;
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, -1)}
          disabled={qty === 0}
          aria-label={`Retirer ${item.name}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A86A]/45 bg-[#0B2E2A] text-[#F7F4EC] transition-colors hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-[2rem] text-center text-sm font-semibold text-[#F7F4EC] tabular-nums">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, 1)}
          aria-label={`Ajouter ${item.name}`}
          className="miyu-gold-btn inline-flex h-10 w-10 items-center justify-center rounded-full transition-opacity"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <section
      id="menu"
      className="scroll-mt-28 border-b border-[#C9A86A]/20 bg-[#07211E] py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* En-tête Menu + Rappel Panier */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C9A86A]/20 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C9A86A] uppercase">
              La Carte MIYU · Commande WhatsApp directe
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
              Menu Restaurant &amp; Panier
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EC]/80 sm:text-base">
              Choisissez vos plats avec + / - puis envoyez votre commande en un
              clic sur WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="miyu-gold-btn inline-flex min-h-[44px] items-center justify-center gap-2.5 self-start rounded-full px-6 py-3 text-xs font-bold tracking-[0.12em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 uppercase sm:text-sm md:self-auto"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">
              Mon Panier ({cartCount}) · {formatFcfaDots(cartTotal)} FCFA
            </span>
          </button>
        </div>

        {/* Onglets de filtre fonctionnels */}
        <div
          role="tablist"
          aria-label="Catégories du menu"
          className="mt-6 flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  isActive
                    ? 'miyu-gold-btn font-bold'
                    : 'border border-[#C9A86A]/30 bg-[#0B2E2A] text-[#F7F4EC]/85 hover:border-[#D4AF37]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* A. PREMIÈRE FOIS CHEZ MIYU ? COMMENCEZ ICI */}
        {showSection('nouveaux') && (
          <div className="mt-10">
            <h3 className="font-display text-2xl font-semibold text-[#C9A86A] sm:text-3xl">
              PREMIÈRE FOIS CHEZ MIYU ? COMMENCEZ ICI
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-6">
              {nouveauxItems.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#C9A86A]/45 bg-[#0B2E2A] md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <MiyuPhoto
                      photo={item.photo}
                      aspectClass="aspect-[4/3] md:h-full md:aspect-auto"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h4 className="font-display text-2xl font-semibold text-[#F7F4EC] sm:text-3xl">
                          {item.name}
                        </h4>
                        <span className="text-xl font-bold text-[#C9A86A] tabular-nums sm:text-2xl">
                          {item.priceLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#F7F4EC]/85 sm:text-base">
                        {item.description}
                      </p>
                      {item.marketingNote && (
                        <p className="mt-4 border-t border-[#C9A86A]/20 pt-4 text-sm italic leading-relaxed text-[#F7F4EC]/90 sm:text-base">
                          {item.marketingNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSetQtyAndOpenCart(item.id)}
                        className="miyu-gold-btn inline-flex min-h-[44px] items-center justify-center rounded-full px-7 py-3 text-xs font-bold tracking-[0.14em] transition-opacity whitespace-nowrap uppercase sm:text-sm"
                      >
                        {item.ctaLabel ?? 'COMMANDER'}
                      </button>
                      {renderQtyControls(item)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* B. MENU SIGNATURE */}
        {showSection('signature') && (
          <div className="mt-14">
            <h3 className="font-display text-2xl font-semibold text-[#C9A86A] sm:text-3xl">
              MENU SIGNATURE
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {signatureItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#C9A86A]/25 bg-[#0B2E2A] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <MiyuPhoto photo={item.photo} aspectClass="aspect-[4/3]" />
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h4 className="font-display text-2xl font-semibold leading-snug text-[#F7F4EC]">
                        {item.name}
                      </h4>
                      <p className="mt-2 text-base font-bold text-[#C9A86A] tabular-nums">
                        {item.priceLabel}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EC]/80">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#C9A86A]/15 pt-4">
                      <span className="text-xs font-medium text-[#F7F4EC]/70">
                        Quantité
                      </span>
                      {renderQtyControls(item)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* C. MENU FAMILLE MIYU - LE PLATEAU ARC-EN-CIEL */}
        {showSection('famille') && (
          <div className="mt-14">
            {familleItems.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#C9A86A]/50 bg-[#0B2E2A] lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <MiyuPhoto
                    photo={item.photo}
                    aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F7F4EC] sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xl font-bold text-[#C9A86A] tabular-nums sm:text-2xl">
                      {item.priceLabel}
                    </p>
                    <p className="mt-3 text-sm font-medium text-[#F7F4EC]/90 sm:text-base">
                      {item.description}
                    </p>
                    {item.marketingNote && (
                      <p className="mt-4 border-t border-[#C9A86A]/20 pt-4 text-sm leading-relaxed text-[#F7F4EC]/85 sm:text-base">
                        {item.marketingNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={onQuickReserveFamily}
                      className="miyu-gold-btn inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3 text-xs font-bold tracking-[0.14em] transition-opacity whitespace-nowrap uppercase sm:text-sm"
                    >
                      {item.ctaLabel ?? 'JE RÉSERVE POUR MA FAMILLE'}
                    </button>
                    {renderQtyControls(item)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* D. GOÛTER MIYU */}
        {showSection('gouter') && (
          <div className="mt-14">
            <h3 className="font-display text-2xl font-semibold text-[#C9A86A] sm:text-3xl">
              GOÛTER MIYU
            </h3>
            <p className="mt-1.5 text-sm text-[#F7F4EC]/80">
              Pour les heures creuses 15h-17h, venez goûter.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {gouterItems.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#C9A86A]/25 bg-[#0B2E2A] sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <MiyuPhoto
                      photo={item.photo}
                      aspectClass="aspect-[4/3] sm:h-full sm:aspect-auto"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <h4 className="font-display text-2xl font-semibold text-[#F7F4EC]">
                        {item.name}
                      </h4>
                      <p className="mt-1.5 text-sm font-bold text-[#C9A86A]">
                        {item.priceLabel}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#F7F4EC]/80 sm:text-sm">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#C9A86A]/15 pt-3">
                      <span className="text-xs font-medium text-[#F7F4EC]/70">
                        Quantité
                      </span>
                      {renderQtyControls(item)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default MenuSection;

