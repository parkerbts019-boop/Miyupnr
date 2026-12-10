import { useState, useEffect, type MouseEvent } from 'react';
import { MessageCircle, Users } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/miyuConfig';

export type ReservationType = 'Famille' | 'Amis' | 'Noël Ensemble';
export type ReservationOption =
  | 'Table privée'
  | "Je veux tenter l'expérience MIYU MIX";

interface ReservationSectionProps {
  presetType: ReservationType;
  presetDate: string;
  onPresetChange: (type: ReservationType, date?: string) => void;
}

const DATE_OPTIONS = ['11 Déc', '25 Déc', '26 Déc', '27 Déc', 'Autre date'];

export function ReservationSection({
  presetType,
  presetDate,
  onPresetChange,
}: ReservationSectionProps) {
  const [name, setName] = useState('');
  const [selectedDate, setSelectedDate] = useState(presetDate || '25 Déc');
  const [customDate, setCustomDate] = useState('');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [visitType, setVisitType] = useState<ReservationType>(presetType);
  const [seatingOption, setSeatingOption] =
    useState<ReservationOption>('Table privée');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setVisitType(presetType);
  }, [presetType]);

  useEffect(() => {
    if (presetDate) {
      setSelectedDate(presetDate);
    }
  }, [presetDate]);

  const cleanName = name.trim();
  const finalDate =
    selectedDate === 'Autre date'
      ? customDate.trim() || 'Autre date'
      : selectedDate;
  const optionShort =
    seatingOption === 'Table privée' ? 'Table privée' : 'MIYU MIX';

  const whatsappUrl = buildWhatsAppUrl(
    `Bonjour MIYU, je veux réserver : Date : ${finalDate}, Heure : ${time}, Personnes : ${guests}, Type : ${visitType}, Option : ${optionShort}. Nom : ${cleanName}`
  );

  const handleReserveClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!cleanName) {
      e.preventDefault();
      setErrorMsg('Veuillez indiquer votre nom pour confirmer sur WhatsApp.');
      return;
    }
    if (selectedDate === 'Autre date' && !customDate.trim()) {
      e.preventDefault();
      setErrorMsg('Veuillez préciser la date souhaitée.');
      return;
    }
    setErrorMsg('');
  };

  return (
    <section
      id="reserver"
      className="scroll-mt-28 border-b border-[#C9A86A]/20 bg-[#07211E] py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[#C9A86A] uppercase">
            Réservation directe · +242 05 773 9999
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7F4EC] text-balance sm:text-4xl">
            Réserver via WhatsApp
          </h2>
        </div>

        {/* 3 boutons rapides d'intention */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => {
              setVisitType('Famille');
              onPresetChange('Famille');
            }}
            className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              visitType === 'Famille'
                ? 'miyu-gold-btn font-bold'
                : 'border border-[#C9A86A]/35 bg-[#0B2E2A] text-[#F7F4EC] hover:border-[#D4AF37]'
            }`}
          >
            Je viens en famille
          </button>

          <button
            type="button"
            onClick={() => {
              setVisitType('Amis');
              onPresetChange('Amis');
            }}
            className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              visitType === 'Amis'
                ? 'miyu-gold-btn font-bold'
                : 'border border-[#C9A86A]/35 bg-[#0B2E2A] text-[#F7F4EC] hover:border-[#D4AF37]'
            }`}
          >
            Je viens entre amis
          </button>

          <button
            type="button"
            onClick={() => {
              setVisitType('Noël Ensemble');
              setSelectedDate('25 Déc');
              onPresetChange('Noël Ensemble', '25 Déc');
            }}
            className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              visitType === 'Noël Ensemble'
                ? 'miyu-gold-btn font-bold'
                : 'border border-[#C9A86A]/35 bg-[#0B2E2A] text-[#F7F4EC] hover:border-[#D4AF37]'
            }`}
          >
            Je veux vivre la Journée Noël Ensemble du 25 Déc
          </button>
        </div>

        {/* Formulaire simple */}
        <div className="mt-6 rounded-xl border border-[#C9A86A]/35 bg-[#0B2E2A] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="res-name"
                className="block text-xs font-medium text-[#F7F4EC]/85"
              >
                Nom *
              </label>
              <input
                id="res-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Votre nom complet"
                className="mt-1.5 w-full rounded-lg border border-[#C9A86A]/35 bg-[#07211E] px-3.5 py-2.5 text-sm text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-guests"
                className="block text-xs font-medium text-[#F7F4EC]/85"
              >
                Nombre de personnes
              </label>
              <div className="relative mt-1.5">
                <Users
                  className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#C9A86A]"
                  aria-hidden="true"
                />
                <input
                  id="res-guests"
                  type="number"
                  min={1}
                  max={40}
                  value={guests}
                  onChange={(e) =>
                    setGuests(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-lg border border-[#C9A86A]/35 bg-[#07211E] py-2.5 pr-3.5 pl-10 text-sm font-semibold text-[#F7F4EC] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="res-date"
                className="block text-xs font-medium text-[#F7F4EC]/85"
              >
                Date
              </label>
              <select
                id="res-date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#C9A86A]/35 bg-[#07211E] px-3.5 py-2.5 text-sm text-[#F7F4EC] focus:border-[#D4AF37] focus:outline-none"
              >
                {DATE_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="res-time"
                className="block text-xs font-medium text-[#F7F4EC]/85"
              >
                Heure
              </label>
              <input
                id="res-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#C9A86A]/35 bg-[#07211E] px-3.5 py-2.5 text-sm text-[#F7F4EC] tabular-nums focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          {selectedDate === 'Autre date' && (
            <div className="mt-4">
              <label
                htmlFor="res-custom-date"
                className="block text-xs font-medium text-[#F7F4EC]/85"
              >
                Précisez votre date *
              </label>
              <input
                id="res-custom-date"
                type="text"
                value={customDate}
                onChange={(e) => {
                  setCustomDate(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ex : Vendredi 18 Décembre"
                className="mt-1.5 w-full rounded-lg border border-[#C9A86A]/35 bg-[#07211E] px-3.5 py-2.5 text-sm text-[#F7F4EC] placeholder:text-[#F7F4EC]/40 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          )}

          {/* Choix Table privée vs MIYU MIX */}
          <div className="mt-5">
            <p className="text-xs font-medium text-[#F7F4EC]/85">
              Choix de table
            </p>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  'Table privée',
                  "Je veux tenter l'expérience MIYU MIX",
                ] as const
              ).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSeatingOption(option)}
                  className={`min-h-[44px] rounded-full px-5 py-2.5 text-left text-xs font-semibold leading-snug transition-colors sm:text-sm ${
                    seatingOption === option
                      ? 'miyu-gold-btn font-bold'
                      : 'border border-[#C9A86A]/30 bg-[#07211E] text-[#F7F4EC]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="mt-4 text-xs font-medium text-[#F3D79A]">{errorMsg}</p>
          )}

          <div className="mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleReserveClick}
              className="miyu-gold-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.16em] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] uppercase sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>RÉSERVER SUR WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReservationSection;

