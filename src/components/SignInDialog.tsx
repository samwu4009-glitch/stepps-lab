import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Language } from '../data/steppsData';
import { getAuthRedirectUrl, supabase } from '../lib/supabase';

type DialogMode = 'sign-in' | 'change-password';

interface SignInDialogProps {
  open: boolean;
  mode: DialogMode;
  language: Language;
  onClose: () => void;
  onComplete: () => void;
}

const COPY = {
  en: {
    signIn: 'Sign in to your invited account',
    changePassword: 'Set a new password',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm password',
    submit: 'Sign in',
    update: 'Update password',
    reset: 'Email me a password reset link',
    sent: 'If this invited account exists, a password reset link has been sent.',
    passwordMismatch: 'The passwords do not match.',
    passwordLength: 'Use at least 8 characters.',
    invitationOnly: 'Accounts are invitation-only. Public sign-up is not available.',
    notConfigured: 'Account history is not configured for this deployment.',
    close: 'Close',
  },
  'zh-CN': {
    signIn: '登录受邀账号',
    changePassword: '设置新密码',
    email: '邮箱',
    password: '密码',
    confirmPassword: '确认密码',
    submit: '登录',
    update: '更新密码',
    reset: '发送密码重设邮件',
    sent: '如果该受邀账号存在，密码重设链接已发送。',
    passwordMismatch: '两次输入的密码不一致。',
    passwordLength: '密码至少需要 8 个字符。',
    invitationOnly: '账号仅通过邀请创建，不开放公开注册。',
    notConfigured: '此部署尚未配置账号历史功能。',
    close: '关闭',
  },
  'zh-TW': {
    signIn: '登入受邀帳號',
    changePassword: '設定新密碼',
    email: '電子郵件',
    password: '密碼',
    confirmPassword: '確認密碼',
    submit: '登入',
    update: '更新密碼',
    reset: '寄送密碼重設郵件',
    sent: '如果該受邀帳號存在，密碼重設連結已寄出。',
    passwordMismatch: '兩次輸入的密碼不一致。',
    passwordLength: '密碼至少需要 8 個字元。',
    invitationOnly: '帳號僅透過邀請建立，不開放公開註冊。',
    notConfigured: '此部署尚未設定帳號歷史功能。',
    close: '關閉',
  },
} as const;

export function SignInDialog({
  open,
  mode,
  language,
  onClose,
  onComplete,
}: SignInDialogProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const copy = COPY[language];

  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
    setSuccessMessage(null);
    if (mode === 'sign-in') {
      window.setTimeout(() => emailRef.current?.focus(), 0);
    }
  }, [open, mode]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !busy) onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, busy, onClose]);

  if (!open) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    if (!supabase) {
      setErrorMessage(copy.notConfigured);
      return;
    }

    setBusy(true);
    try {
      if (mode === 'sign-in') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      } else {
        if (password.length < 8) {
          setErrorMessage(copy.passwordLength);
          return;
        }
        if (password !== confirmPassword) {
          setErrorMessage(copy.passwordMismatch);
          return;
        }
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
      }
      onComplete();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'The account request failed.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handlePasswordReset() {
    setErrorMessage(null);
    setSuccessMessage(null);
    if (!supabase) {
      setErrorMessage(copy.notConfigured);
      return;
    }
    if (!email.trim()) {
      setErrorMessage(
        language === 'en'
          ? 'Enter your invited account email first.'
          : language === 'zh-TW'
            ? '請先輸入受邀帳號的電子郵件。'
            : '请先输入受邀账号邮箱。'
      );
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: getAuthRedirectUrl() }
      );
      if (error) throw error;
      setSuccessMessage(copy.sent);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'The password reset failed.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141413]/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-dialog-title"
        className="glass-tier-card w-full max-w-md rounded-3xl bg-[#F7F6F2] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77766F]">
              STEPPS / LAB
            </p>
            <h2
              id="account-dialog-title"
              className="mt-2 font-serif text-2xl font-medium text-[#141413]"
            >
              {mode === 'sign-in' ? copy.signIn : copy.changePassword}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#141413]/10 bg-white text-[#52514C] hover:text-[#141413]"
          >
            <X size={17} />
          </button>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-[#5C5B57]">
          {copy.invitationOnly}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'sign-in' && (
            <label className="block text-[13px] font-medium text-[#373631]">
              {copy.email}
              <input
                ref={emailRef}
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#141413]/15 bg-white px-3.5 text-[14px] outline-none focus:border-[#141413]/50"
              />
            </label>
          )}
          <label className="block text-[13px] font-medium text-[#373631]">
            {copy.password}
            <input
              type="password"
              autoComplete={
                mode === 'sign-in' ? 'current-password' : 'new-password'
              }
              minLength={mode === 'change-password' ? 8 : undefined}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#141413]/15 bg-white px-3.5 text-[14px] outline-none focus:border-[#141413]/50"
            />
          </label>
          {mode === 'change-password' && (
            <label className="block text-[13px] font-medium text-[#373631]">
              {copy.confirmPassword}
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#141413]/15 bg-white px-3.5 text-[14px] outline-none focus:border-[#141413]/50"
              />
            </label>
          )}

          {errorMessage && (
            <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-3 text-[13px] text-red-800">
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p role="status" className="rounded-xl bg-emerald-50 px-3.5 py-3 text-[13px] text-emerald-800">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="min-h-11 w-full rounded-full bg-[#141413] px-5 py-3 text-[14px] font-semibold text-[#F7F6F2] transition-colors hover:bg-[#343430] disabled:cursor-wait disabled:opacity-60"
          >
            {busy
              ? language === 'en'
                ? 'Please wait…'
                : '请稍候…'
              : mode === 'sign-in'
                ? copy.submit
                : copy.update}
          </button>
        </form>

        {mode === 'sign-in' && (
          <button
            type="button"
            disabled={busy}
            onClick={handlePasswordReset}
            className="mt-3 min-h-11 w-full rounded-full px-4 py-2 text-[12.5px] font-medium text-[#55544F] underline decoration-[#141413]/25 underline-offset-4 hover:text-[#141413] disabled:opacity-50"
          >
            {copy.reset}
          </button>
        )}
      </section>
    </div>
  );
}
