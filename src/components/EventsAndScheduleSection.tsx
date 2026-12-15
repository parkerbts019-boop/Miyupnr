import { Calendar, Clock, Sparkles } from 'lucide-react';
import { CHRISTMAS_DAY_SCHEDULE } from '../data/miyuData';

interface ChristmasDayScheduleSectionProps {
  onSelectReservationPreset: (
    type: 'Famille' | 'Amis' | 'Noël Ensemble',
    date: string
  ) => void;
}

export function ChristmasDayScheduleSection({
  onSelectReservationPreset,
}: ChristmasDayScheduleSectionProps) {
  return (
    <section
      id="noel-ensemble"
      className="miyu-waves-bg scroll-mt-28 border-b border-[#C9A86A]/20 py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#C9A86A]/20 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#C9A86A] uppercase">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>25 Décembre 2026 · Programme complet</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
              25 Décembre chez MIYU - Journée Noël Ensemble
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectReservationPreset('Noël Ensemble', '25 Déc')
            }
            className="miyu-gold-btn inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold tracking-[0.12em] transition-opacity whitespace-nowrap uppercase sm:text-sm md:self-auto"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>JE VEUX VIVRE LA JOURNÉE COMPLÈTE</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {CHRISTMAS_DAY_SCHEDULE.map((slot) => (
            <div
              key={slot.time}
              className="rounded-xl border border-[#C9A86A]/30 bg-[#07211E] p-6"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#C9A86A] tabular-nums">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{slot.time}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F7F4EC]">
                {slot.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EC]/80">
                {slot.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ChristmasDayScheduleSection;

