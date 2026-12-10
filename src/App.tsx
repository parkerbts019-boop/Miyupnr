import { useState, useEffect, useMemo, useCallback } from 'react';
import ChristmasSnow from './components/ChristmasSnow';
import HeaderAndHero from './components/HeaderAndHero';
import ChristmasShowcaseSection from './components/ChristmasShowcaseSection';
import SpacesSection from './components/SpacesSection';
import MenuSection, { type CartQuantities } from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import FullMenuModal from './components/FullMenuModal';
import LunchBoxSection from './components/LunchBoxSection';
import ChristmasDayScheduleSection from './components/EventsAndScheduleSection';
import ReservationSection, {
  type ReservationType,
} from './components/ReservationSection';
import LoyaltyAndFooter from './components/LoyaltyAndFooter';
import {
  ALL_CART_ITEMS_MAP,
  type FullMenuTabId,
} from './data/fullMenuCatalog';

const CART_STORAGE_KEY = 'miyu_pnr_cart_v1';

export default function App() {
  const [quantities, setQuantities] = useState<CartQuantities>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CartQuantities;
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);
  const [fullMenuTab, setFullMenuTab] = useState<FullMenuTabId>('restaurant');
  const [prestigeUnlocked, setPrestigeUnlocked] = useState(false);

  const [reservationPreset, setReservationPreset] = useState<{
    type: ReservationType;
    date: string;
  }>({ type: 'Famille', date: '25 Déc' });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage write errors
    }
  }, [quantities]);

  const handleUpdateQty = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setQuantities((prev) => {
      const rest = { ...prev };
      delete rest[itemId];
      return rest;
    });
  };

  const handleClearCart = () => {
    setQuantities({});
  };

  const handleSetQtyAndOpenCart = (itemId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(1, prev[itemId] ?? 0),
    }));
    setIsCartOpen(true);
  };

  const handleOpenFullMenu = useCallback(
    (tab: FullMenuTabId = 'restaurant', unlockPrestige = false) => {
      if (unlockPrestige) {
        setPrestigeUnlocked(true);
      }
      setFullMenuTab(tab);
      setIsFullMenuOpen(true);
    },
    []
  );

  const handleCloseFullMenu = useCallback(() => {
    setIsFullMenuOpen(false);
  }, []);

  const { cartCount, cartTotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const [id, q] of Object.entries(quantities)) {
      if (q > 0) {
        const item = ALL_CART_ITEMS_MAP.get(id);
        if (item) {
          count += q;
          total += (item.priceNumeric ?? 0) * q;
        }
      }
    }
    return { cartCount: count, cartTotal: total };
  }, [quantities]);

  const jumpToReservation = (type: ReservationType, date?: string) => {
    setReservationPreset((prev) => ({
      type,
      date: date ?? prev.date,
    }));
    const el = document.getElementById('reserver');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B2E2A] text-[#F7F4EC]">
      {/* Neige dorée légère non-bloquante (désactivée automatiquement après le 27 Déc) */}
      <ChristmasSnow />

      {/* 1. Bannière fixe Noël + 2. Header MIYU + 3. Hero vidéo */}
      <HeaderAndHero
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFullMenu={(tab) => handleOpenFullMenu(tab ?? 'restaurant')}
        onQuickReserveType={jumpToReservation}
      />

      <main>
        {/* 4. SECTION NOËL EN ÉVIDENCE — immédiatement après le Hero */}
        <ChristmasShowcaseSection
          onSelectReservationPreset={jumpToReservation}
        />

        {/* 5. Menu, Lunch Box, 3 Espaces, Journée 25 Déc, Réservation, Fidélité, Footer */}
        <MenuSection
          quantities={quantities}
          onUpdateQty={handleUpdateQty}
          onSetQtyAndOpenCart={handleSetQtyAndOpenCart}
          onQuickReserveFamily={() => jumpToReservation('Famille')}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <LunchBoxSection />

        <SpacesSection
          onOpenFullMenu={(tab) => handleOpenFullMenu(tab ?? 'restaurant')}
        />

        <ChristmasDayScheduleSection
          onSelectReservationPreset={jumpToReservation}
        />

        <ReservationSection
          presetType={reservationPreset.type}
          presetDate={reservationPreset.date}
          onPresetChange={(type, date) =>
            setReservationPreset((prev) => ({
              type,
              date: date ?? prev.date,
            }))
          }
        />
      </main>

      <LoyaltyAndFooter
        onOpenPrestigeMenu={() => handleOpenFullMenu('prestige', true)}
      />

      <FullMenuModal
        isOpen={isFullMenuOpen}
        activeTab={fullMenuTab}
        prestigeUnlocked={prestigeUnlocked}
        quantities={quantities}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onChangeTab={setFullMenuTab}
        onAddItem={(itemId) => handleUpdateQty(itemId, 1)}
        onOpenCart={() => setIsCartOpen(true)}
        onClose={handleCloseFullMenu}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        quantities={quantities}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
