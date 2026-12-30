import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  STEPPS_MATRIX,
  UI_COPY,
  type Language,
  type SteppsCardData,
} from '../data/steppsData';
import { PlatformBrandIcon } from './PlatformBrandIcon';
import { SteppsSpecimenVisual } from './SteppsSpecimenVisual';

interface SteppsMatrixProps {
  language: Language;
}

interface SteppsFlipCardProps {
  card: SteppsCardData;
  language: Language;
  isFlipped: boolean;
  onToggle: () => void;
}

function SteppsFlipCard({
  card,
  language,
  isFlipped,
  onToggle,
}: SteppsFlipCardProps) {
  const reduceMotion = useReducedMotion();
  const platformName =
    language === 'en'
      ? card.leadingPlatform.englishName
      : card.leadingPlatform.name;

  return (
    <article
      tabIndex={0}
      role="button"
      aria-expanded={isFlipped}
      aria-label={`${card.title[language]}: ${platformName} ${card.leadingPlatform.score}`}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`perspective-1200 relative min-h-[385px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413] ${card.bentoSpan}`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 220, damping: 26, mass: 0.9 }
        }
        className="preserve-3d relative h-full min-h-[385px] w-full"
      >
        {/* Front Face */}
        <div aria-hidden={isFlipped} inert={isFlipped} className="backface-hidden glass-tier-card flex h-full flex-col justify-between rounded-3xl p-4 sm:p-5">
          <div>
            {/* Dedicated Card Header Bar (Zero Overlap) */}
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <PlatformBrandIcon
                  platformId={card.leadingPlatform.id}
                  size="sm"
                />
                <span className="text-[13px] font-semibold text-[#141413]">
                  {platformName}
                </span>
              </div>

              <div className="text-[13px] tabular-nums text-[#141413]">
                <span className="font-semibold">{card.leadingPlatform.score}</span>
                <span className="text-[#52514C]"> / 100</span>
              </div>
            </div>

            {/* Clean Specimen Preview Canvas */}
            <div className="relative h-[186px] w-full overflow-hidden rounded-2xl border border-[#141413]/8">
              <div className="h-full w-full">
                <SteppsSpecimenVisual cardId={card.id} language={language} />
              </div>
            </div>

            {/* Title + Mechanism Row */}
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-[23px] leading-tight font-medium tracking-[-0.015em] text-[#141413] sm:text-[24px]">
                {card.title[language]}
              </h3>
              <span className="font-mono text-[11.5px] text-[#666560]">
                {card.mechanism[language]}
              </span>
            </div>

            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#52514C]">
              {card.oneLineCopy[language]}
            </p>
          </div>

          {/* Card Footer */}
          <div className="mt-4 flex justify-end border-t border-[#141413]/8 pt-3">
            <span className="text-[12px] font-semibold text-[#141413]">
              {UI_COPY.matrix.inspectHint[language]}
            </span>
          </div>
        </div>

        {/* Back Face (3D Flipped Breakdown) */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          aria-hidden={!isFlipped}
          inert={!isFlipped}
          className="backface-hidden glass-tier-card absolute inset-0 flex h-full flex-col justify-between rounded-3xl bg-white/95 p-5 sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#141413]/8 pb-3 text-[12px] text-[#52514C]">
              <span>{card.title[language]}</span>
              <span className="font-semibold text-[#141413]">
                {card.leadingPlatform.score} / 100
              </span>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <PlatformBrandIcon
                  platformId={card.leadingPlatform.id}
                  size="md"
                />
                <span className="font-serif text-[20px] font-medium text-[#141413]">
                  {UI_COPY.matrix.peakFit[language]}: {platformName}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#6E6D68]">
                {card.leadingPlatform.englishName}
              </span>
            </div>

            <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C5B57]">
              {card.leadingPlatform.rationale[language]}
            </p>

            <div className="mt-4 space-y-2 border-t border-[#141413]/8 pt-3.5">
              {card.platformBreakdown.map((item, idx) => (
                <div
                  key={item.platformId}
                  className="grid grid-cols-[78px_1fr_30px] items-center gap-2.5"
                >
                  <span
                    className={`truncate font-mono text-[11px] ${
                      idx === 0
                        ? 'font-semibold text-[#141413]'
                        : 'text-[#52514C]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141413]/8">
                    <div
                      className="h-full rounded-full bg-[#141413]"
                      style={{
                        width: `${item.score}%`,
                        opacity: idx === 0 ? 1 : 0.42,
                      }}
                    />
                  </div>
                  <span
                    className={`text-right font-mono text-[11px] tabular-nums ${
                      idx === 0 ? 'font-semibold text-[#141413]' : 'text-[#52514C]'
                    }`}
                  >
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-[#141413]/8 pt-3">
            <p className="font-serif text-[13px] leading-snug italic text-[#141413]">
              {card.specimenHook[language]}
            </p>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export function SteppsMatrix({ language }: SteppsMatrixProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="stepps-matrix-heading"
      className="border-b border-[#141413]/10 bg-[#F7F6F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="stepps-matrix-heading"
              className="font-serif text-[32px] leading-[1.1] font-medium tracking-[-0.02em] text-[#141413] text-balance sm:text-[40px]"
            >
              {UI_COPY.matrix.heading[language]}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#5C5B57]">
              {UI_COPY.matrix.subtitle[language]}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {STEPPS_MATRIX.map((card) => (
            <SteppsFlipCard
              key={card.id}
              card={card}
              language={language}
              isFlipped={activeCardId === card.id}
              onToggle={() =>
                setActiveCardId((prev) => (prev === card.id ? null : card.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
