import { useState, type MouseEvent } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { ALL_CART_ITEMS_MAP, type CatalogItem } from '../data/fullMenuCatalog';
import { buildWhatsAppUrl, formatFcfaDots } from '../config/miyuConfig';
import type { CartQuantities } from './MenuSection';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  quantities: CartQuantities;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  quantities,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<
    'Je viens chercher' | 'Je veux livraison'
  >('Je viens chercher');
  const [nameError, setNameError] = useState(false);

  if (!isOpen) return null;

  const cartItems: CatalogItem[] = Object.entries(quantities)
    .filter(([, qty]) => qty > 0)
    .map(([id]) => ALL_CART_ITEMS_MAP.get(id))
    .filter((item): item is CatalogItem => Boolean(item));
  const fixedTotal = cartItems.reduce(
    (sum, item) => sum + (item.priceNumeric ?? 0) * (quantities[item.id] ?? 0),
    0
  );
  const hasOnRequestItems = cartItems.some((item) => item.priceNumeric === null);

  const cleanName = customerName.trim();
  const itemsSummary = cartItems
    .map((item) => {
      const qty = quantities[item.id] ?? 0;
      const unitLabel = item.priceNumeric
        ? `${formatFcfaDots(item.priceNumeric)} FCFA`
        : 'Sur demande';
      return `${qty}x ${item.name} (${unitLabel})`;
    })
    .join(', ');

  const totalText = hasOnRequestItems
    ? `${formatFcfaDots(fixedTotal)} FCFA (+ plats sur demande)`
    : `${formatFcfaDots(fixedTotal)} FCFA`;

  const whatsappMessage = `Bonjour MIYU, je veux commander : ${itemsSummary} = Total ${totalText}. Nom : ${cleanName}. ${deliveryMode}.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!cleanName) {
      e.preventDefault();
      setNameError(true);
      return;
    }
    setNameError(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="panier-titre"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#C9A86A]/40 bg-[#0B2E2A] text-[#F7F4EC]">
        {/* En-tête du panier */}
        <div className="flex items-center justify-between border-b border-[#C9A86A]/25 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C9A86A]" aria-hidden="true" />
            <h2 id="panier-titre" className="font-display text-2xl font-semibold">
              Votre Panier MIYU
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panier"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A86A]/35 text-[#F7F4EC] transition-colors hover:bg-[#07211E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Liste des plats */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#C9A86A]/45"
                aria-hidden="true"
              />
              <p className="mt-3 font-display text-2xl text-[#F7F4EC]">
                Votre panier est vide
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#F7F4EC]/75">
                Ajoutez des plats depuis la carte avec + / - pour commander
                directement sur WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => {
                const qty = quantities[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#C9A86A]/25 bg-[#07211E] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-snug text-[#F7F4EC]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#C9A86A] tabular-nums">
                          {item.priceNumeric
                            ? `${formatFcfaDots(item.priceNumeric * qty)} FCFA`
                            : item.priceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Supprimer ${item.name}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#F7F4EC]/65 transition-colors hover:bg-[#C9A86A]/20 hover:text-[#F7F4EC]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-[#F7F4EC]/65">
                        {item.priceLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Diminuer ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A86A]/40 bg-[#0B2E2A] text-[#F7F4EC] hover:border-[#D4AF37]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-sm font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Augmenter ${item.name}`}
                          className="miyu-gold-btn inline-flex h-9 w-9 items-center justify-center rounded-full transition-opacity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-[#F7F4EC]/65 underline underline-offset-4 hover:text-[#C9A86A]"
              >
                Vider le panier
              </button>
            </div>
          )}
        </div>

        {/* Pied de panier + formulaire Nom & Mode + Bouton WhatsApp doré */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#C9A86A]/25 bg-[#07211E] p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#F7F4EC]/80">Total estimé</span>
              <span className="text-xl font-bold text-[#C9A86A] tabular-nums">
                {formatFcfaDots(fixedTotal)} FCFA
              </span>
            </div>
            {hasOnRequestItems && (
              <p className="mt-1 text-xs text-[#F7F4EC]/65">
                + Plats sur demande confirmés par WhatsApp
              </p>
            )}

            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="cart-customer-name"
                  className="block text-xs font-medium text-[#F7F4EC]/85"
                >
                  Votre nom *
                </label>
                <input
                  id="cart-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  placeholder="Ex : Jean-Marc Mbemba"
                  className={`mt-1 w-full rounded-lg border bg-[#0B2E2A] px-3.5 py-2.5 text-sm text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:outline-none ${
                    nameError
                      ? 'border-[#D4AF37]'
                      : 'border-[#C9A86A]/35 focus:border-[#D4AF37]'
                  }`}
                />
                {nameError && (
                  <p className="mt-1 text-xs text-[#F3D79A]">
                    Veuillez indiquer votre nom pour la commande.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(['Je viens chercher', 'Je veux livraison'] as const).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDeliveryMode(mode)}
                      className={`min-h-[40px] rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                        deliveryMode === mode
                          ? 'miyu-gold-btn font-bold'
                          : 'border border-[#C9A86A]/30 bg-[#0B2E2A] text-[#F7F4EC]/80 hover:border-[#D4AF37]'
                      }`}
                    >
                      {mode}
                    </button>
                  )
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleAnchorClick}
                className="miyu-gold-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>COMMANDER SUR WHATSAPP</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;

