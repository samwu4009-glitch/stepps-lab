import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { User } from '@supabase/supabase-js';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { SteppsMatrix } from './components/SteppsMatrix';
import { PlatformSpectrum } from './components/PlatformSpectrum';
import { AboutSection } from './components/AboutSection';
import { AnalyzerWorkspace } from './components/AnalyzerWorkspace';
import { TransmuterWorkspace } from './components/TransmuterWorkspace';
import { HistoryWorkspace } from './components/HistoryWorkspace';
import { SignInDialog } from './components/SignInDialog';
import { Footer } from './components/Footer';
import type { Language, RouteId } from './data/steppsData';
import type { HistoryRecord } from './data/history';
import { DEMO_PRESETS } from './data/workspaceData';
import { API_MODE_AVAILABLE, apiUrl } from './api';
import { saveHistoryRecord } from './lib/historyRepository';
import { supabase, supabaseConfigured } from './lib/supabase';

function getRouteFromPath(pathname: string): RouteId {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean.endsWith('/analyzer')) return 'analyzer';
  if (clean.endsWith('/transmuter')) return 'transmuter';
  if (clean.endsWith('/history')) return 'history';
  return 'overview';
}

function getPathForRoute(route: RouteId): string {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (route === 'overview') return import.meta.env.BASE_URL;
  return `${basePath}/${route}`;
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>(() =>
    getRouteFromPath(window.location.pathname)
  );
  const [apiConnected, setApiConnected] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [sharedDraft, setSharedDraft] = useState<string>(
    DEMO_PRESETS[0].draft.en
  );
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [accountDialogMode, setAccountDialogMode] = useState<
    'sign-in' | 'change-password' | null
  >(null);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    let cancelled = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null);
      setAuthReady(true);
      setAuthError(null);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) setAuthError(error.message);
        setAuthUser(data.session?.user ?? null);
        setAuthReady(true);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setAuthError(
          error instanceof Error ? error.message : 'Could not load the account session.'
        );
        setAuthReady(true);
      });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!API_MODE_AVAILABLE) {
      setApiConnected(false);
      return;
    }

    let cancelled = false;
    fetch(apiUrl('/api/health'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && (data?.apiConfigured || data?.geminiConfigured)) {
          setApiConnected(true);
        }
      })
      .catch(() => {
        // Stay in Demo Mode if backend health check is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    const targetPath = getPathForRoute(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSendToTransmuter = useCallback(
    (text: string) => {
      setSharedDraft(text);
      handleNavigate('transmuter');
    },
    [handleNavigate]
  );

  const handleOpenHistoryDraft = useCallback(
    (record: HistoryRecord) => {
      setSharedDraft(record.source_text);
      handleNavigate(
        record.kind === 'transmute' ? 'transmuter' : 'analyzer'
      );
    },
    [handleNavigate]
  );

  const handleSignOut = useCallback(async () => {
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setAuthError(error.message);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Could not sign out.'
      );
    }
  }, []);

  const handleSaveHistory = useCallback(
    async (input: Parameters<typeof saveHistoryRecord>[0]) => {
      await saveHistoryRecord(input);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#141413]">
        <TopNav
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          apiConnected={apiConnected}
          apiModeAvailable={API_MODE_AVAILABLE}
          onToggleApiMode={() => setApiConnected((prev) => !prev)}
          language={language}
          onChangeLanguage={setLanguage}
          authReady={authReady}
          authConfigured={supabaseConfigured}
          userEmail={authUser?.email ?? null}
          onOpenAuth={() => setAccountDialogMode('sign-in')}
          onOpenPasswordChange={() =>
            setAccountDialogMode('change-password')
          }
          onSignOut={() => void handleSignOut()}
        />

        {authError && (
          <div
            role="alert"
            className="border-b border-red-500/20 bg-red-50 px-5 py-2.5 text-center text-[12px] text-red-800"
          >
            {language === 'en'
              ? `Account service error: ${authError}`
              : language === 'zh-TW'
                ? `帳號服務錯誤：${authError}`
                : `账号服务错误：${authError}`}
          </div>
        )}

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeRoute === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, scale: 0.995 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <HeroSection onNavigate={handleNavigate} language={language} />
                <SteppsMatrix language={language} />
                <PlatformSpectrum
                  onNavigate={handleNavigate}
                  language={language}
                />
                <AboutSection language={language} />
              </motion.div>
            )}

            {activeRoute === 'analyzer' && (
              <AnalyzerWorkspace
                key="analyzer"
                language={language}
                apiConnected={apiConnected}
                apiModeAvailable={API_MODE_AVAILABLE}
                onToggleApiMode={setApiConnected}
                sharedDraft={sharedDraft}
                onDraftChange={setSharedDraft}
                onSendToTransmuter={handleSendToTransmuter}
                onSaveHistory={authUser ? handleSaveHistory : undefined}
              />
            )}

            {activeRoute === 'transmuter' && (
              <TransmuterWorkspace
                key="transmuter"
                language={language}
                apiConnected={apiConnected}
                apiModeAvailable={API_MODE_AVAILABLE}
                onToggleApiMode={setApiConnected}
                sharedDraft={sharedDraft}
                onDraftChange={setSharedDraft}
                onSaveHistory={authUser ? handleSaveHistory : undefined}
              />
            )}

            {activeRoute === 'history' &&
              (authUser ? (
                <HistoryWorkspace
                  language={language}
                  user={authUser}
                  onNavigate={handleNavigate}
                  onOpenDraft={handleOpenHistoryDraft}
                />
              ) : (
                <section className="bg-[#F7F6F2] px-5 py-20 text-center sm:px-8">
                  <h1 className="font-serif text-3xl font-medium text-[#141413]">
                    {language === 'en'
                      ? 'Sign in to view your history'
                      : language === 'zh-TW'
                        ? '登入以檢視個人歷史'
                        : '登录后查看个人历史'}
                  </h1>
                  <p className="mx-auto mt-3 max-w-lg text-[14px] leading-relaxed text-[#5C5B57]">
                    {language === 'en'
                      ? 'Personal history is available only to invited accounts.'
                      : language === 'zh-TW'
                        ? '個人歷史僅供受邀帳號使用。'
                        : '个人历史仅供受邀账号使用。'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAccountDialogMode('sign-in')}
                    disabled={!supabaseConfigured}
                    className="mt-6 min-h-11 rounded-full bg-[#141413] px-5 py-2.5 text-[13px] font-semibold text-[#F7F6F2] hover:bg-[#343430] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {language === 'en'
                      ? 'Sign in'
                      : language === 'zh-TW'
                        ? '登入'
                        : '登录'}
                  </button>
                </section>
              ))}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} language={language} />
        <SignInDialog
          open={accountDialogMode !== null}
          mode={accountDialogMode ?? 'sign-in'}
          language={language}
          onClose={() => setAccountDialogMode(null)}
          onComplete={() => setAccountDialogMode(null)}
        />
      </div>
    </MotionConfig>
  );
}
