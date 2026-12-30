import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { UI_COPY, type Language, type RouteId } from '../data/steppsData';

interface TopNavProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  apiConnected: boolean;
  apiModeAvailable: boolean;
  onToggleApiMode: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  authReady: boolean;
  authConfigured: boolean;
  userEmail: string | null;
  onOpenAuth: () => void;
  onOpenPasswordChange: () => void;
  onSignOut: () => void;
}

const LANGUAGES: { id: Language; label: string; ariaLabel: string }[] = [
  { id: 'en', label: 'EN', ariaLabel: 'English' },
  { id: 'zh-CN', label: '简', ariaLabel: '简体中文' },
  { id: 'zh-TW', label: '繁', ariaLabel: '繁體中文' },
];

export function TopNav({
  activeRoute,
  onNavigate,
  apiConnected,
  apiModeAvailable,
  onToggleApiMode,
  language,
  onChangeLanguage,
  authReady,
  authConfigured,
  userEmail,
  onOpenAuth,
  onOpenPasswordChange,
  onSignOut,
}: TopNavProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  const accountCopy = {
    en: {
      signIn: 'Sign in',
      unavailable: 'History unavailable',
      history: 'My history',
      password: 'Set password',
      signOut: 'Sign out',
      loading: 'Checking account…',
    },
    'zh-CN': {
      signIn: '登录',
      unavailable: '历史未配置',
      history: '个人历史',
      password: '设置密码',
      signOut: '退出登录',
      loading: '正在检查账号…',
    },
    'zh-TW': {
      signIn: '登入',
      unavailable: '歷史未設定',
      history: '個人歷史',
      password: '設定密碼',
      signOut: '登出',
      loading: '正在檢查帳號…',
    },
  }[language];

  const navItems: { id: RouteId; label: string }[] = [
    { id: 'overview', label: UI_COPY.nav.overview[language] },
    { id: 'analyzer', label: UI_COPY.nav.analyzer[language] },
    { id: 'transmuter', label: UI_COPY.nav.transmuter[language] },
  ];

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (!popoverRef.current?.contains(event.target as Node)) {
        setPopoverOpen(false);
      }
      if (!accountRef.current?.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setPopoverOpen(false);
        setAccountOpen(false);
      }
    }
    if (popoverOpen || accountOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [popoverOpen, accountOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#141413]/10 bg-[#F7F6F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 px-5 py-1.5 sm:h-16 sm:flex-nowrap sm:gap-8 sm:px-8 sm:py-0">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141413] transition-opacity duration-200 hover:opacity-70 sm:text-[12.5px] sm:tracking-[0.16em]"
        >
          STEPPS / LAB
        </button>

        {/* Zone 2: Primary Route Tabs */}
        <nav
          aria-label="Primary navigation"
          className="order-last mt-1 flex w-full flex-wrap items-center justify-around gap-2 border-t border-[#141413]/8 pt-0.5 sm:order-none sm:mt-0 sm:w-auto sm:flex-nowrap sm:justify-start sm:gap-9 sm:border-0 sm:pt-0"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-11 shrink-0 items-center whitespace-nowrap px-2 text-[13.5px] font-medium transition-colors duration-200 sm:px-0 sm:text-[14.5px] ${
                  isActive
                    ? 'text-[#141413]'
                    : 'text-[#666560] hover:text-[#141413]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-route-indicator"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#141413]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Pill Language Switcher & API Status Pill */}
        <div className="flex max-w-full flex-wrap items-center justify-end gap-2.5 sm:flex-nowrap sm:gap-3.5">
          <div ref={accountRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!authConfigured || !authReady) return;
                if (userEmail) setAccountOpen((prev) => !prev);
                else onOpenAuth();
              }}
              disabled={!authConfigured || !authReady}
              title={
                !authConfigured
                  ? accountCopy.unavailable
                  : !authReady
                    ? accountCopy.loading
                    : userEmail ?? accountCopy.signIn
              }
              aria-expanded={accountOpen}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#141413]/10 bg-white/85 px-3 text-[12px] font-medium text-[#141413] transition-colors hover:border-[#141413]/25 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserRound size={15} aria-hidden="true" />
              <span className="max-w-[96px] truncate sm:max-w-[132px]">
                {!authConfigured
                  ? accountCopy.unavailable
                  : !authReady
                    ? accountCopy.loading
                    : userEmail
                      ? userEmail.split('@')[0]
                      : accountCopy.signIn}
              </span>
            </button>

            {accountOpen && userEmail && (
              <div className="glass-tier-card absolute right-0 mt-3 w-64 rounded-2xl p-3">
                <p className="truncate px-3 py-2 text-[11px] text-[#77766F]">
                  {userEmail}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    onNavigate('history');
                  }}
                  className="min-h-11 w-full rounded-xl px-3 text-left text-[13px] font-medium text-[#33322D] hover:bg-[#F0EEE8]"
                >
                  {accountCopy.history}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    onOpenPasswordChange();
                  }}
                  className="min-h-11 w-full rounded-xl px-3 text-left text-[13px] font-medium text-[#33322D] hover:bg-[#F0EEE8]"
                >
                  {accountCopy.password}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    onSignOut();
                  }}
                  className="min-h-11 w-full rounded-xl px-3 text-left text-[13px] font-medium text-[#8D3A32] hover:bg-red-50"
                >
                  {accountCopy.signOut}
                </button>
              </div>
            )}
          </div>

          {/* Pill Language Switcher (EN / 简 / 繁) */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#141413]/10 bg-white/85 p-1 shadow-xs"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onChangeLanguage(lang.id)}
                  aria-label={lang.ariaLabel}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-2 text-[11.5px] font-semibold transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#141413] text-[#F7F6F2] shadow-xs'
                      : 'text-[#52514C] hover:bg-[#F7F6F2] hover:text-[#141413]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          {/* API Mode Status Pill */}
          <div ref={popoverRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setPopoverOpen((prev) => !prev)}
              aria-expanded={popoverOpen}
              aria-label={
                apiConnected
                  ? UI_COPY.nav.apiConnected[language]
                  : UI_COPY.nav.demoMode[language]
              }
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#141413]/10 bg-white/85 px-3.5 text-[12px] font-medium text-[#141413] transition-colors duration-200 hover:border-[#141413]/25 hover:bg-white"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  apiConnected ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              />
              <span className="hidden sm:inline">
                {apiConnected
                  ? UI_COPY.nav.apiConnected[language]
                  : UI_COPY.nav.demoMode[language]}
              </span>
              <span className="sm:hidden">
                {apiConnected ? 'API' : 'Demo'}
              </span>
            </button>

            {popoverOpen && (
              <div className="glass-tier-card absolute right-0 mt-3 w-72 rounded-2xl p-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E6D68]">
                  {apiConnected
                    ? UI_COPY.nav.modeLabelLive[language]
                    : UI_COPY.nav.modeLabelDemo[language]}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5B57]">
                  {!apiModeAvailable
                    ? UI_COPY.nav.modeDescUnavailable[language]
                    : apiConnected
                      ? UI_COPY.nav.modeDescLive[language]
                      : UI_COPY.nav.modeDescDemo[language]}
                </p>
                {apiModeAvailable && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleApiMode();
                      setPopoverOpen(false);
                    }}
                    className="mt-3.5 min-h-11 w-full rounded-full bg-[#141413] px-4 py-2 text-[12px] font-semibold text-[#F7F6F2] transition-colors duration-200 hover:bg-[#343430]"
                  >
                    {apiConnected
                      ? UI_COPY.nav.switchToDemo[language]
                      : UI_COPY.nav.switchToApi[language]}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
