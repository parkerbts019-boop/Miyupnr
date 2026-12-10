import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SPACES_DATA, LOUNGE_BAR_SHOWCASE } from '../data/miyuData';
import type { FullMenuTabId } from '../data/fullMenuCatalog';
import { MiyuPhoto } from './MiyuPhoto';

interface SpacesSectionProps {
  onOpenFullMenu: (tab?: FullMenuTabId) => void;
}

export function SpacesSection({ onOpenFullMenu }: SpacesSectionProps) {
  const [cocktailVideoFailed, setCocktailVideoFailed] = useState(false);

  const handleSpaceAction = (target: 'menu' | 'bar' | 'evenements') => {
    if (target === 'menu') {
      onOpenFullMenu('restaurant');
      return;
    }
    if (target === 'bar') {
      onOpenFullMenu('cocktails');
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="espaces"
      className="miyu-waves-bg scroll-mt-28 border-b border-[#C9A86A]/20 py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C9A86A] uppercase">
              Trois atmosphères à K Galerie
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
              Restaurant · Lounge bar · Rooftop
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/80 sm:text-base">
              Une maison élégante, pensée pour prendre le temps. Tables en
              marbre, lumière dorée, service attentionné : chez MIYU, chaque
              détail prépare la soirée.
            </p>
          </div>

          {/* Petite vidéo carrée 3s du cocktail sous cloche avec fumée (sans son, en boucle) */}
          <div className="flex items-center gap-4 self-start rounded-xl border border-[#C9A86A]/35 bg-[#07211E]/90 p-3 sm:self-auto">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#C9A86A]/40 bg-[#0B2E2A] sm:h-28 sm:w-28">
              {!cocktailVideoFailed ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setCocktailVideoFailed(true)}
                  className="h-full w-full object-cover"
                >
                  <source src="/lounge-cocktail.mp4" type="video/mp4" />
                </video>
              ) : (
                <MiyuPhoto
                  photo={LOUNGE_BAR_SHOWCASE[0].photo}
                  aspectClass="h-full w-full"
                />
              )}
            </div>
            <div className="max-w-[200px]">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C9A86A] uppercase">
                Lounge Bar &amp; Rooftop
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-snug text-[#F7F4EC]">
                Cocktails signature sous cloche
              </p>
              <button
                type="button"
                onClick={() => onOpenFullMenu('cocktails')}
                className="mt-2 text-xs font-semibold text-[#C9A86A] underline underline-offset-4 hover:text-[#F7F4EC]"
              >
                Découvrir le bar
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {SPACES_DATA.map((space) => (
            <article
              key={space.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#C9A86A]/30 bg-[#07211E] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {space.id === 'lounge-bar' && !cocktailVideoFailed ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B2E2A]">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onError={() => setCocktailVideoFailed(true)}
                    className="h-full w-full object-cover"
                  >
                    <source src="/lounge-cocktail.mp4" type="video/mp4" />
                  </video>
                </div>
              ) : (
                <MiyuPhoto photo={space.photo} aspectClass="aspect-[4/3]" />
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#C9A86A] uppercase">
                    {space.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F7F4EC]">
                    {space.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/80">
                    {space.highlights}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleSpaceAction(space.target)}
                    className="miyu-gold-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap uppercase sm:text-sm"
                  >
                    <span>{space.buttonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpacesSection;

