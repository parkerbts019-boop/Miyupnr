import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { MIYU_CONFIG, formatFcfaDots } from '../config/miyuConfig';
import { MiyuBrandLogo } from './MiyuBrandLogo';
import type { FullMenuTabId } from '../data/fullMenuCatalog';

interface HeaderAndHeroProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenFullMenu: (tab?: FullMenuTabId) => void;
  onQuickReserveType: (
    type: 'Famille' | 'Amis' | 'Noël Ensemble',
    date?: string
  ) => void;
}

export function HeaderAndHero({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenFullMenu,
  onQuickReserveType,
}: HeaderAndHeroProps) {
  const [lang, setLang] = useState<'FR' | 'EN'>('FR');
  const [videoFailed, setVideoFailed] = useState(false);

  const isEn = lang === 'EN';

  return (
    <>
      {/* 1. BANNIÈRE FIXE NOËL — TOUJOURS VISIBLE EN HAUT QUAND ON SCROLLE */}
      <div className="sticky top-0 z-50 flex h-9 items-center justify-center border-b border-[#D4AF37] bg-[#C1272D] px-2.5 text-[#F7F4EC] sm:h-10 sm:px-4">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 sm:gap-3">
          <p className="hidden truncate text-xs font-semibold tracking-wide text-[#F7F4EC] sm:block">
            <span className="text-[#D4AF37]">🎄 SPECIAL CHRISTMAS 25 &amp; 26 DÉC</span>{' '}
            - 45.000 F / personne - Kir Royal + Mimosa offerts - Réservez avant le 20 Déc
          </p>
          <p className="truncate text-[11px] font-semibold tracking-wide text-[#F7F4EC] sm:hidden">
            🎄 NOËL 25 &amp; 26 DÉC - 45.000 F
          </p>
          <button
            type="button"
            onClick={() => onQuickReserveType('Famille', '25 Déc')}
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#D4AF37] bg-[#D4AF37] px-3 py-0.5 text-[10px] font-extrabold tracking-[0.14em] text-[#0B2E2A] transition-colors hover:bg-[#F7F4EC] whitespace-nowrap uppercase sm:px-3.5 sm:py-1 sm:text-[11px]"
          >
            RÉSERVER
          </button>
        </div>
      </div>

      {/* 2. HEADER FIDÈLE AU SITE DE BASE MIYÙ (Logo doré à gauche · EN + Panier + RÉSERVER à droite · ACCUEIL / LA CARTE / CONTACT en dessous) */}
      <header className="sticky top-9 z-40 border-b border-[#C9A86A]/20 bg-[#0B2E2A]/95 backdrop-blur-md sm:top-10">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          {/* Rangée supérieure du header */}
          <div className="flex items-center justify-between gap-2 py-2 sm:gap-3 sm:py-2.5">
            {/* Logo doré MIYÙ + symbole */}
            <a
              href="#accueil"
              className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <MiyuBrandLogo variant="header" />
            </a>

            {/* À droite : Panier visible + bouton rond EN + bouton doré RÉSERVER */}
            <div className="flex items-center gap-1.5 shrink-0 sm:gap-3">
              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Ouvrir le panier"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#C9A86A]/55 bg-[#07211E] px-2.5 py-1 text-[11px] font-semibold text-[#F7F4EC] transition-colors hover:border-[#D4AF37] whitespace-nowrap sm:min-h-[38px] sm:px-3.5 sm:py-1.5 sm:text-xs"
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
                onClick={() => setLang((prev) => (prev === 'FR' ? 'EN' : 'FR'))}
                aria-label="Changer de langue"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A86A]/65 text-[10px] font-semibold tracking-wider text-[#F7F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] shrink-0 sm:h-10 sm:w-10 sm:text-[11px]"
              >
                {lang === 'FR' ? 'EN' : 'FR'}
              </button>

              <a
                href="#reserver"
                className="miyu-gold-btn inline-flex min-h-[36px] items-center justify-center rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] transition-opacity whitespace-nowrap shrink-0 sm:min-h-[40px] sm:px-6 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]"
              >
                {isEn ? 'BOOK' : 'RÉSERVER'}
              </a>
            </div>
          </div>

          {/* Navigation du site de base en dessous : ACCUEIL / LA CARTE / CONTACT */}
          <nav
            aria-label="Navigation principale"
            className="flex items-center justify-between border-t border-[#C9A86A]/15 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#C9A86A] sm:justify-center sm:gap-14 sm:py-2 sm:text-xs"
          >
            <a
              href="#accueil"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F4EC]"
            >
              {isEn ? 'HOME' : 'ACCUEIL'}
            </a>
            <a
              href="#menu"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F4EC]"
            >
              {isEn ? 'THE MENU' : 'LA CARTE'}
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F4EC]"
            >
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      {/* 3. SECTION HERO — VIDÉO OFFICIELLE EN ARRIÈRE-PLAN + VOILE VERT FONCÉ 60% + FALLBACK MOTIFS SITE DE BASE */}
      <section
        id="accueil"
        className="miyu-waves-bg scroll-mt-28 relative overflow-hidden border-b border-[#C9A86A]/25 sm:scroll-mt-32"
      >
        {/* Vidéo officielle MIYU en arrière-plan plein écran, boucle, muette, playsinline */}
        {!videoFailed && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}

        {/* Voile vert foncé transparent (opacité 60%) + motifs vagues japonaises complets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0B2E2A]/60"
        />
        <div
          aria-hidden="true"
          className="miyu-waves-overlay pointer-events-none absolute inset-0 opacity-60"
        />

        {/* Contenu exact du Hero du site de base */}
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-24 lg:py-28">
          <p className="text-xs font-medium tracking-[0.26em] text-[#C9A86A] uppercase sm:text-sm">
            RESTAURANT . LOUNGE BAR . ROOFTOP
          </p>

          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.06] tracking-tight text-[#F7F4EC] text-balance sm:text-6xl lg:text-7xl">
            {isEn ? (
              <>
                Japanese art,{' '}
                <span className="italic text-[#C9A86A]">at the heart</span> of
                Pointe-Noire
              </>
            ) : (
              <>
                L&apos;art japonais,{' '}
                <span className="italic text-[#C9A86A]">au cœur</span> de
                Pointe-Noire
              </>
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F4EC]/90 sm:text-lg">
            {isEn
              ? 'Sushi crafted before your eyes, Asian grills and flavours, lounge cocktails and rooftop evenings. An elegant address to dine, gather and celebrate.'
              : "Sushis préparés sous vos yeux, grillades et saveurs d'Asie, cocktails au lounge et soirées sur le rooftop. Une adresse élégante pour dîner, se retrouver et célébrer."}
          </p>

          <p className="mt-4 max-w-2xl text-sm italic leading-relaxed text-[#C9A86A] sm:text-base">
            {MIYU_CONFIG.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="miyu-gold-btn inline-flex min-h-[48px] items-center justify-center rounded-full px-8 py-3.5 text-xs font-bold tracking-[0.18em] transition-opacity whitespace-nowrap shrink-0 sm:text-sm"
            >
              {isEn ? 'BOOK A TABLE' : 'RÉSERVER UNE TABLE'}
            </a>

            <button
              type="button"
              onClick={() => onOpenFullMenu('restaurant')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#C9A86A]/70 bg-[#0B2E2A]/65 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F7F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0 sm:text-sm"
            >
              {isEn ? 'VIEW THE MENU' : 'VOIR LA CARTE'}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F7F4EC]/85">
            <button
              type="button"
              onClick={() => onQuickReserveType('Famille')}
              className="underline decoration-[#C9A86A]/70 underline-offset-4 transition-colors hover:text-[#D4AF37]"
            >
              Je viens en famille
            </button>
            <span aria-hidden="true" className="text-[#C9A86A]/60">
              ·
            </span>
            <button
              type="button"
              onClick={() => onQuickReserveType('Amis')}
              className="underline decoration-[#C9A86A]/70 underline-offset-4 transition-colors hover:text-[#D4AF37]"
            >
              Je viens entre amis
            </button>
            <span aria-hidden="true" className="text-[#C9A86A]/60">
              ·
            </span>
            <button
              type="button"
              onClick={() => onQuickReserveType('Noël Ensemble', '25 Déc')}
              className="underline decoration-[#C9A86A]/70 underline-offset-4 transition-colors hover:text-[#D4AF37]"
            >
              Je veux vivre la Journée Noël Ensemble du 25 Déc
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeaderAndHero;

