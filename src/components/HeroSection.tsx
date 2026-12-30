import { useState } from 'react';
import { motion } from 'framer-motion';
import { UI_COPY, type Language, type RouteId } from '../data/steppsData';
import heroImage from '../assets/images/hero_editorial_contagion_study_1797492150563.jpg';

interface HeroSectionProps {
  onNavigate: (route: RouteId) => void;
  language: Language;
}

export function HeroSection({ onNavigate, language }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-[#141413]/10 bg-[#F7F6F2] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <h1 className="max-w-2xl font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.12] font-medium tracking-[-0.02em] text-[#141413] text-balance">
              {UI_COPY.hero.headline[language]}
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#52514C] sm:text-[16.5px]">
              {UI_COPY.hero.subtitle[language]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('analyzer')}
                className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-[#141413] px-6.5 py-3 text-[14px] font-semibold text-[#F7F6F2] transition-colors duration-200 hover:bg-[#343430] active:bg-[#141413]"
              >
                {UI_COPY.hero.launchAnalyzer[language]}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('transmuter')}
                className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-[#141413]/20 bg-transparent px-6 py-3 text-[14px] font-semibold text-[#141413] transition-colors duration-200 hover:bg-white active:bg-[#EEECE5]"
              >
                {UI_COPY.hero.openTransmuter[language]}
              </button>
            </div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-tier-card rounded-3xl p-3 sm:p-3.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EAE6DC]">
                {!imageError ? (
                  <img
                    src={heroImage}
                    alt="Translucent ribbed glass prism refracting warm light across archival off-white paper"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EAE6DC]">
                    <span className="font-serif text-lg italic text-[#52514C]">
                      STEPPS / LAB
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 px-1">
                <p className="text-[13.5px] font-semibold text-[#141413]">
                  {UI_COPY.hero.figTitle[language]}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#52514C]">
                  {UI_COPY.hero.figCaption[language]}
                </p>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
