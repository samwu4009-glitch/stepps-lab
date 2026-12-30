import { UI_COPY, type Language, type RouteId } from '../data/steppsData';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  language: Language;
}

export function Footer({ onNavigate, language }: FooterProps) {
  return (
    <footer className="border-t border-[#141413]/10 bg-[#F7F6F2] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#6E6D68]">
            <span className="font-mono font-medium text-[#141413]">
              {UI_COPY.footer.copyright[language]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{UI_COPY.footer.studio[language]}</span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex w-fit max-w-full flex-wrap items-center gap-x-6 gap-y-1 text-[13px] font-medium text-[#5C5B57] sm:flex-nowrap"
          >
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="min-h-11 whitespace-nowrap px-1 transition-colors hover:text-[#141413]"
            >
              {UI_COPY.nav.overview[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('analyzer')}
              className="min-h-11 whitespace-nowrap px-1 transition-colors hover:text-[#141413]"
            >
              {UI_COPY.nav.analyzer[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('transmuter')}
              className="min-h-11 whitespace-nowrap px-1 transition-colors hover:text-[#141413]"
            >
              {UI_COPY.nav.transmuter[language]}
            </button>
          </nav>

          <p className="font-mono text-[11px] text-[#6E6D68]">
            {UI_COPY.footer.theoryCredit[language]}
          </p>
        </div>
      </div>
    </footer>
  );
}
