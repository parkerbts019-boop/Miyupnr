import { useEffect, useRef } from 'react';
import { X, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
import {
  FULL_MENU_TABS,
  ALL_CART_ITEMS_MAP,
  type FullMenuTabId,
} from '../data/fullMenuCatalog';
import { buildWhatsAppUrl, formatFcfaDots } from '../config/miyuConfig';
import { MiyuBrandLogo } from './MiyuBrandLogo';
import type { CartQuantities } from './MenuSection';

interface FullMenuModalProps {
  isOpen: boolean;
  activeTab: FullMenuTabId;
  prestigeUnlocked: boolean;
  quantities: CartQuantities;
  cartCount: number;
  cartTotal: number;
  onChangeTab: (tab: FullMenuTabId) => void;
  onAddItem: (itemId: string) => void;
  onOpenCart: () => void;
  onClose: () => void;
}

export function FullMenuModal({
  isOpen,
  activeTab,
  prestigeUnlocked,
  quantities,
  cartCount,
  cartTotal,
  onChangeTab,
  onAddItem,
  onOpenCart,
  onClose,
}: FullMenuModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pushedHistoryRef = useRef(false);

  // Remonter en haut lors d'un changement d'onglet
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Fermeture avec Échap et bouton Retour (historique mobile/navigateur)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    try {
      window.history.pushState({ miyuFullMenuOpen: true }, '');
      pushedHistoryRef.current = true;
    } catch {
      pushedHistoryRef.current = false;
    }

    const handlePopState = () => {
      pushedHistoryRef.current = false;
      onClose();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        try {
          if (window.history.state?.miyuFullMenuOpen) {
            window.history.back();
          }
        } catch {
          // Ignore history cleanup errors
        }
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const visibleTabs = FULL_MENU_TABS.filter(
    (tab) => tab.id !== 'prestige' || prestigeUnlocked
  );

  const currentTabData =
    visibleTabs.find((tab) => tab.id === activeTab) ?? visibleTabs[0];

  // Construire le lien WhatsApp pour "COMMANDER CE PLAT SUR WHATSAPP"
  const cartSummaryEntries = Object.entries(quantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = ALL_CART_ITEMS_MAP.get(id);
      if (!item) return null;
      const priceStr = item.priceNumeric
        ? `${formatFcfaDots(item.priceNumeric)} M`
        : 'Sur demande';
      return `${qty}x ${item.name} (${priceStr})`;
    })
    .filter(Boolean);

  const whatsappText =
    cartSummaryEntries.length > 0
      ? `Bonjour MIYU, je souhaite commander depuis la carte (${currentTabData.label}) : ${cartSummaryEntries.join(', ')} — Total estimé : ${formatFcfaDots(cartTotal)} FCFA.`
      : `Bonjour MIYU, je consulte la carte (${currentTabData.label}) et je souhaite commander ou réserver une table.`;

  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carte complète du restaurant MIYU"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-5"
    >
      {/* Carte défilante — 95% écran mobile, 90% écran ordinateur */}
      <div className="miyu-waves-bg relative flex h-[95dvh] w-[95vw] flex-col overflow-hidden rounded-2xl border border-[#D4AF37] shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:h-[90vh] sm:w-[90vw] sm:max-w-5xl">
        {/* En-tête fixe de la carte */}
        <div className="shrink-0 border-b border-[#D4AF37]/30 bg-[#07211E]/95 px-4 pt-3.5 pb-3 sm:px-7 sm:pt-4">
          <div className="flex items-center justify-between gap-3">
            <MiyuBrandLogo variant="header" />

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Voir mon panier"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#0B2E2A] px-3 py-1 text-[11px] font-semibold text-[#F7F4EC] transition-colors hover:border-[#D4AF37] whitespace-nowrap sm:text-xs"
              >
                <ShoppingBag
                  className="h-3.5 w-3.5 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {cartCount} · {formatFcfaDots(cartTotal)} F
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la carte"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#0B2E2A] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B2E2A] sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Onglets de navigation de la carte */}
          <div
            role="tablist"
            aria-label="Sections de la carte MIYU"
            className="mt-3.5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
          >
            {visibleTabs.map((tab) => {
              const isActive = tab.id === currentTabData.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeTab(tab.id)}
                  className={`min-h-[36px] shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] transition-colors whitespace-nowrap uppercase sm:px-4 sm:text-xs ${
                    isActive
                      ? 'miyu-gold-btn text-[#0B2E2A]'
                      : 'border border-[#D4AF37]/35 bg-[#0B2E2A]/90 text-[#F7F4EC]/85 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Corps défilant verticalement — style carte de restaurant chic sans photos */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8"
        >
          {currentTabData.subtitle && (
            <div className="mb-6 rounded-xl border border-[#D4AF37]/35 bg-[#07211E]/90 px-4 py-3 text-center">
              <p className="font-display text-lg italic text-[#D4AF37] sm:text-xl">
                {currentTabData.subtitle}
              </p>
            </div>
          )}

          <div className="space-y-9">
            {currentTabData.categories.map((category) => (
              <section key={category.title}>
                <h3 className="border-b border-[#D4AF37]/35 pb-2 font-display text-xl font-semibold tracking-[0.14em] text-[#D4AF37] uppercase sm:text-2xl">
                  {category.title}
                </h3>

                <ul className="mt-4 space-y-4">
                  {category.items.map((item) => {
                    const qty = quantities[item.id] ?? 0;
                    return (
                      <li
                        key={item.id}
                        className="group rounded-lg px-1 py-1 transition-colors hover:bg-[#07211E]/55 sm:px-2"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-semibold leading-snug text-[#F7F4EC] sm:text-base">
                            {item.name}
                          </span>

                          {/* Ligne pointillée dorée très fine entre le nom et le prix */}
                          <span
                            aria-hidden="true"
                            className="hidden min-w-[24px] flex-1 border-b border-dotted border-[#D4AF37]/45 sm:block"
                          />

                          <span className="ml-auto shrink-0 text-right text-xs font-bold text-[#D4AF37] tabular-nums whitespace-nowrap sm:ml-0 sm:text-sm">
                            {item.priceLabel}
                          </span>

                          {/* Petit bouton + doré pour ajouter au panier principal */}
                          <div className="ml-1.5 flex shrink-0 items-center gap-1.5">
                            {qty > 0 && (
                              <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[11px] font-bold text-[#D4AF37] tabular-nums">
                                ×{qty}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => onAddItem(item.id)}
                              aria-label={`Ajouter ${item.name} au panier`}
                              className="miyu-gold-btn inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0B2E2A] shadow-sm transition-transform active:scale-95 sm:h-8 sm:w-8"
                            >
                              <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            </button>
                          </div>
                        </div>

                        {item.description && (
                          <p className="mt-1 pr-10 text-xs leading-relaxed text-[#F7F4EC]/65">
                            {item.description}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {/* Barre fixe en bas : bouton COMMANDER CE PLAT SUR WHATSAPP */}
        <div className="shrink-0 border-t border-[#D4AF37]/35 bg-[#07211E]/95 px-4 py-3 sm:px-7 sm:py-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="hidden text-xs text-[#F7F4EC]/75 sm:block">
              Appuyez sur <span className="font-bold text-[#D4AF37]">+</span>{' '}
              pour ajouter au panier ou commandez directement sur WhatsApp.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="miyu-gold-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>COMMANDER CE PLAT SUR WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FullMenuModal;

