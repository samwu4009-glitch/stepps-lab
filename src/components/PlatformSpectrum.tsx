import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  PLATFORM_SPECTRUM,
  UI_COPY,
  type Language,
  type PlatformId,
  type RouteId,
} from '../data/steppsData';
import { PlatformBrandIcon } from './PlatformBrandIcon';
import { PlatformMiniMockup } from './PlatformMiniMockup';

interface PlatformSpectrumProps {
  onNavigate: (route: RouteId) => void;
  language: Language;
}

export function PlatformSpectrum({
  onNavigate,
  language,
}: PlatformSpectrumProps) {
  const [selectedId, setSelectedId] = useState<PlatformId>('xhs');
  const reduceMotion = useReducedMotion();

  const activePlatform =
    PLATFORM_SPECTRUM.find((p) => p.id === selectedId) ?? PLATFORM_SPECTRUM[0];

  const metrics = [
    activePlatform.pacing,
    activePlatform.hookStyle,
    activePlatform.visualDensity,
  ];

  return (
    <section
      aria-labelledby="platform-spectrum-heading"
      className="bg-[#F7F6F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="platform-spectrum-heading"
              className="font-serif text-[32px] leading-[1.1] font-medium tracking-[-0.02em] text-[#141413] text-balance sm:text-[40px]"
            >
              {UI_COPY.spectrum.heading[language]}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#5C5B57]">
              {UI_COPY.spectrum.subtitle[language]}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label={UI_COPY.spectrum.choosePlatform[language]}
          className="grid grid-cols-2 gap-x-5 border-b border-[#141413]/10 sm:grid-cols-5"
        >
          {PLATFORM_SPECTRUM.map((platform) => {
            const isSelected = platform.id === selectedId;
            const platformLabel =
              language === 'en' ? platform.englishName : platform.shortName;
            return (
              <button
                key={platform.id}
                type="button"
                aria-controls="platform-detail"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(platform.id)}
                className={`relative flex min-h-14 last:col-span-2 items-center gap-2.5 border-b-2 px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] sm:last:col-span-1 ${
                  isSelected
                    ? 'border-[#141413] text-[#141413]'
                    : 'border-transparent text-[#52514C] hover:text-[#141413]'
                }`}
              >
                <PlatformBrandIcon
                  platformId={platform.id}
                  size="sm"
                />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="truncate text-[14px] font-semibold">
                    {platformLabel}
                  </span>
                  {language !== 'en' &&
                    platform.englishName !== platform.shortName && (
                    <span className="truncate text-[11.5px] text-[#52514C]">
                      {platform.englishName}
                    </span>
                    )}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activePlatform.id}
          id="platform-detail"
          aria-labelledby="platform-detail-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
          className="glass-tier-card mt-5 rounded-3xl p-5 sm:p-7 lg:p-9"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-center gap-3">
                <PlatformBrandIcon
                  platformId={activePlatform.id}
                  size="lg"
                />
                <div className="min-w-0">
                  <div className="text-[15px] font-semibold text-[#141413]">
                    {language === 'en'
                      ? activePlatform.englishName
                      : activePlatform.displayName[language]}
                  </div>
                  <div className="text-[12.5px] text-[#52514C]">
                    {activePlatform.dominantDrivers
                      .map((d) => d[language])
                      .join(' + ')}
                  </div>
                </div>
              </div>

              <h3
                id="platform-detail-heading"
                className="font-serif text-[27px] leading-[1.15] font-medium tracking-[-0.015em] text-[#141413] sm:text-[30px]"
              >
                {activePlatform.rhetoricalArchetype[language]}
              </h3>

              <p className="text-[14.5px] leading-relaxed text-[#52514C]">
                {activePlatform.dnaSummary[language]}
              </p>

              <PlatformMiniMockup
                platformId={activePlatform.id}
                language={language}
              />

              <button
                type="button"
                onClick={() => onNavigate('transmuter')}
                className="inline-flex min-h-11 w-fit items-center rounded-full bg-[#141413] px-5 text-[13.5px] font-semibold text-[#F7F6F2] transition-colors duration-200 hover:bg-[#343430]"
              >
                {UI_COPY.spectrum.transmuteFor[language]}{' '}
                {language === 'en'
                  ? activePlatform.englishName
                  : activePlatform.shortName}
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5">
                {metrics.map((metric) => (
                  <div key={metric.label.en} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[14px] font-semibold text-[#141413]">
                        {metric.label[language]}
                      </span>
                      <span className="text-[13px] font-semibold text-[#141413] tabular-nums">
                        {metric.score} / 100
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141413]/10">
                      <div
                        className="h-full rounded-full bg-[#141413] transition-all duration-500 ease-out"
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>

                    <p className="text-[13px] leading-relaxed text-[#52514C]">
                      {metric.detail[language]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-[#141413]/10 pt-6">
                <h4 className="text-[15px] font-semibold text-[#141413]">
                  {UI_COPY.spectrum.cadenceTitle[language]}
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    {
                      label: UI_COPY.spectrum.opening[language],
                      text: activePlatform.anatomy.opening[language],
                    },
                    {
                      label: UI_COPY.spectrum.retention[language],
                      text: activePlatform.anatomy.retention[language],
                    },
                    {
                      label: UI_COPY.spectrum.trigger[language],
                      text: activePlatform.anatomy.spreadTrigger[language],
                    },
                  ].map((col) => (
                    <div
                      key={col.label}
                      className="border-l border-[#141413]/20 pl-3.5"
                    >
                      <div className="text-[13px] font-semibold text-[#52514C]">
                        {col.label}
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#141413]">
                        {col.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
