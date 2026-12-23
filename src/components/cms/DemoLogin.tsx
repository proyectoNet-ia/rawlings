import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Info, KeyRound, Lock, ShieldAlert, Sparkles } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface DemoLoginProps {
  onBackToSite: () => void;
}

const DEMO_EMAIL = 'demo@rawfirm.com';
const DEMO_PASSWORD = 'rawlins-demo-2026';

export function DemoLogin({ onBackToSite }: DemoLoginProps) {
  const { content, loginDemo, showToast } = useSiteContent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleFillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError('');
    showToast('Demo credentials filled.', 'info');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Enter any demo email and password, or click "Fill Demo Credentials".');
      return;
    }
    setError('');
    loginDemo();
  };

  return (
    <div className="hero-patina-bg flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 w-full max-w-md">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-gold-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Public Website</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
      >
        <div className="border-b border-slate-200 bg-navy-900 px-7 py-6 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
              <ShieldAlert className="h-3.5 w-3.5" />
              Demo Mode (Simulated)
            </span>
            <Lock className="h-5 w-5 text-gold-400" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-white">
            Client Portal &amp; Content Preview
          </h1>
          <p className="mt-1 text-xs text-slate-300">{content.brand.firmName}</p>
        </div>

        <div className="p-7">
          <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              <strong>Local Preview Only:</strong> No real authentication or backend database is
              connected yet. Edits are stored locally in your browser via <code>localStorage</code>{' '}
              and can be exported as JSON.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="demo-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                Email Address
              </label>
              <input
                id="demo-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder={DEMO_EMAIL}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30"
              />
            </div>

            <div>
              <label
                htmlFor="demo-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                Password
              </label>
              <input
                id="demo-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30"
              />
            </div>

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <button
              type="button"
              onClick={handleFillDemo}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gold-500/40 bg-gold-100/70 px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-gold-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span>Fill Demo Credentials</span>
            </button>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <KeyRound className="h-4 w-4 text-gold-400" />
              <span>Sign In to Demo CMS</span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
