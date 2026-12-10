import { useEffect, useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { EVENTS_DATA } from '../data/miyuData';
import { buildWhatsAppUrl } from '../config/miyuConfig';
import { MiyuPhoto } from './MiyuPhoto';
import { isChristmasSeasonActive } from './ChristmasSnow';

/* <!-- ANIMATION NOËL - À DÉSACTIVER APRÈS LE 27 DÉC --> */

interface ChristmasShowcaseSectionProps {
  onSelectReservationPreset: (
    type: 'Famille' | 'Amis' | 'Noël Ensemble',
    date: string
  ) => void;
}

interface CountdownBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function getChristmasCountdown(now: Date): CountdownBreakdown {
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  // Si on est déjà les 25 ou 26 décembre de l'année en cours
  if (now.getMonth() === 11 && (now.getDate() === 25 || now.getDate() === 26)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }
  const effectiveTarget =
    now.getTime() > target.getTime()
      ? new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0)
      : target;

  const diffMs = Math.max(0, effectiveTarget.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isReached: false };
}

function GarlandLightsBar({
  active,
  count = 11,
}: {
  active: boolean;
  count?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3 sm:gap-4"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          className={`h-1.5 w-1.5 rounded-full ${
            idx % 2 === 0 ? 'bg-[#D4AF37]' : 'bg-[#F7F4EC]/85'
          } ${active ? 'miyu-garland-dot' : 'opacity-70'}`}
          style={
            active
              ? { animationDelay: `${(idx % 2) * 1}s` }
              : undefined
          }
        />
      ))}
    </div>
  );
}

export function ChristmasShowcaseSection({
  onSelectReservationPreset,
}: ChristmasShowcaseSectionProps) {
  const [brunchName, setBrunchName] = useState('');
  const [brunchGuests, setBrunchGuests] = useState(2);
  const [now, setNow] = useState(() => new Date());

  const animationsActive = isChristmasSeasonActive(now);
  const countdown = getChristmasCountdown(now);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const tropikEvent = EVENTS_DATA[0];
  const christmasEvent = EVENTS_DATA[1];
  const brunchEvent = EVENTS_DATA[2];

  const cleanBrunchName = brunchName.trim() || 'Client MIYU';
  const brunchWhatsAppUrl = buildWhatsAppUrl(
    `Bonjour MIYU, je veux être sur la liste d'attente pour le Brunch du 27 Déc à 18h00. Nom : ${cleanBrunchName}, Personnes : ${brunchGuests}.`
  );

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="evenements"
      className="miyu-waves-bg scroll-mt-28 border-b border-[#D4AF37]/30 py-12 sm:scroll-mt-32 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* En-tête festif doré sur vert foncé + guirlande lumineuse discrète */}
        <div className="mx-auto max-w-3xl text-center">
          <GarlandLightsBar active={animationsActive} count={11} />

          <h2 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#D4AF37] text-balance sm:text-4xl lg:text-5xl">
            🎄 NOËL CHEZ MIYU - DÉCEMBRE 2026 🎄
          </h2>

          <p className="mt-3 text-sm font-medium text-[#F7F4EC]/90 sm:text-base">
            3 événements. 3 occasions de célébrer. Réservez avant le 20 Déc.
          </p>

          <div className="mt-4">
            <GarlandLightsBar active={animationsActive} count={9} />
          </div>
        </div>

        {/* 3 cartes côte à côte — Carte du milieu mise en avant */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-3 lg:items-center lg:gap-7">
          {/* CARTE 1 : 11 DÉC - TROPIK */}
          <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#07211E] shadow-lg">
            <MiyuPhoto photo={tropikEvent.photo} aspectClass="aspect-[4/3]" />

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#D4AF37] uppercase">
                  11 DÉCEMBRE · ROOFTOP
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#F7F4EC]">
                  TROPIK x ZÉRO HEURE - Dès 19H00
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-[0.18em] text-[#C9A86A] uppercase">
                  LET THE RHYTHM TAKE OVER
                </p>
                <p className="mt-3 inline-block rounded border border-[#D4AF37]/35 bg-[#0B2E2A] px-3 py-1 text-xs font-bold text-[#D4AF37] tabular-nums">
                  PAF : 5.000 FCFA - COME AS YOU ARE
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/80">
                  {tropikEvent.description}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectReservationPreset('Amis', '11 Déc')}
                  className="miyu-gold-btn inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-4 py-3 text-center text-xs font-bold tracking-[0.14em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:text-sm"
                >
                  JE RÉSERVE POUR TROPIK
                </button>
              </div>
            </div>
          </article>

          {/* CARTE 2 : 25 & 26 DÉC - SPECIAL CHRISTMAS (PLUS GRANDE + MISE EN AVANT) */}
          <article className="relative z-10 flex flex-col overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#07211E] shadow-[0_0_36px_rgba(212,175,55,0.18)] lg:-my-3">
            {/* Guirlande dorée discrète en haut de la carte principale */}
            <div className="border-b border-[#D4AF37]/30 bg-[#0B2E2A] px-4 py-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.16em] text-[#0B2E2A] uppercase">
                  ÉVÉNEMENT PRINCIPAL
                </span>
                <span
                  className={`text-[11px] font-bold tracking-wide text-[#D4AF37] ${
                    animationsActive ? 'miyu-noel-pulse' : ''
                  }`}
                >
                  ⭐ LE GRAND SOIR - PLACES LIMITÉES
                </span>
              </div>
              <div className="mt-1.5">
                <GarlandLightsBar active={animationsActive} count={13} />
              </div>
            </div>

            <MiyuPhoto photo={christmasEvent.photo} aspectClass="aspect-[4/3]" />

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h3 className="font-display text-2xl font-bold leading-snug text-[#F7F4EC] sm:text-3xl">
                  🎄 SPECIAL CHRISTMAS - 25 &amp; 26 DÉCEMBRE 2026
                </h3>

                <p className="mt-3 text-xl font-extrabold tracking-wide text-[#D4AF37] tabular-nums sm:text-2xl">
                  45.000 CFA PAR PERSONNE
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/90">
                  Kir Royal + Mimosa de bienvenue offerts avec chaque menu.
                  Musique : Holiday Bells. Ambiance dorée, sapins dorés.
                </p>

                {/* Compte à rebours animé en temps réel */}
                <div className="mt-4 rounded-xl border border-[#D4AF37]/40 bg-[#0B2E2A]/90 px-4 py-3 text-center">
                  <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">
                    {countdown.isReached
                      ? "🎄 C'est Noël chez MIYU !"
                      : `Plus que ${countdown.days} jour${
                          countdown.days > 1 ? 's' : ''
                        } avant Noël chez MIYU`}
                  </p>
                  {!countdown.isReached && (
                    <div className="mt-2 flex items-center justify-center gap-2 font-mono text-sm font-bold text-[#F7F4EC] tabular-nums sm:text-base">
                      <span className="rounded bg-[#07211E] px-2 py-1 text-[#D4AF37]">
                        {pad(countdown.days)}j
                      </span>
                      <span className="text-[#C9A86A]">:</span>
                      <span className="rounded bg-[#07211E] px-2 py-1">
                        {pad(countdown.hours)}h
                      </span>
                      <span className="text-[#C9A86A]">:</span>
                      <span className="rounded bg-[#07211E] px-2 py-1">
                        {pad(countdown.minutes)}m
                      </span>
                      <span className="text-[#C9A86A]">:</span>
                      <span className="rounded bg-[#07211E] px-2 py-1 text-[#D4AF37]">
                        {pad(countdown.seconds)}s
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectReservationPreset('Famille', '25 Déc')}
                  className={`inline-flex min-h-[54px] w-full items-center justify-center rounded-full border border-[#D4AF37] bg-[#C1272D] px-5 py-3.5 text-center text-sm font-extrabold tracking-[0.14em] text-[#F7F4EC] shadow-lg transition-colors hover:bg-[#a92025] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:text-base ${
                    animationsActive ? 'miyu-noel-pulse' : ''
                  }`}
                >
                  JE RÉSERVE NOËL - 45.000 F
                </button>
              </div>
            </div>
          </article>

          {/* CARTE 3 : 27 DÉC - BRUNCH */}
          <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#07211E] shadow-lg">
            <MiyuPhoto photo={brunchEvent.photo} aspectClass="aspect-[4/3]" />

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#D4AF37] uppercase">
                  27 DÉC · 18H00 · LISTE D&apos;ATTENTE
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#F7F4EC]">
                  🎄 27 DÉC - 18H00 - CHRISTMAS &amp; NEW YEAR BRUNCH
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/85">
                  Le Brunch du soir, comme nulle part ailleurs à Pointe-Noire.
                  Places très limitées - 1 seul service. Prix révélé très
                  bientôt.
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#C9A86A]/15 pt-4">
                  <div className="col-span-2">
                    <label
                      htmlFor="brunch-waitlist-name"
                      className="block text-[11px] text-[#F7F4EC]/75"
                    >
                      Votre nom
                    </label>
                    <input
                      id="brunch-waitlist-name"
                      type="text"
                      value={brunchName}
                      onChange={(e) => setBrunchName(e.target.value)}
                      placeholder="Nom complet"
                      className="mt-1 w-full rounded-lg border border-[#C9A86A]/35 bg-[#0B2E2A] px-3 py-2 text-xs text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brunch-waitlist-guests"
                      className="block text-[11px] text-[#F7F4EC]/75"
                    >
                      Personnes
                    </label>
                    <input
                      id="brunch-waitlist-guests"
                      type="number"
                      min={1}
                      max={20}
                      value={brunchGuests}
                      onChange={(e) =>
                        setBrunchGuests(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="mt-1 w-full rounded-lg border border-[#C9A86A]/35 bg-[#0B2E2A] px-3 py-2 text-xs font-semibold text-[#F7F4EC] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={brunchWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="miyu-gold-btn inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-4 py-3 text-center text-xs font-bold tracking-[0.11em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:text-xs"
                >
                  JE VEUX MA PLACE - LISTE D&apos;ATTENTE
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Bouton sous les 3 cartes vers la Journée Noël Ensemble 25 Déc */}
        <div className="mt-10 text-center">
          <a
            href="#noel-ensemble"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#07211E] px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#D4AF37] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B2E2A] sm:text-sm"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              VOIR LA JOURNÉE COMPLÈTE DU 25 DÉC - MIYU MIX + MINI-CHEF +
              SOIRÉE JAPON X CONGO
            </span>
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ChristmasShowcaseSection;

