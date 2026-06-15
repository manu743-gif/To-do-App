import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, CheckSquare, Lock, Mail } from 'lucide-react';

const LoginPage = ({ onSubmitAuth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mode, setMode] = useState('signin');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await onSubmitAuth({ email: email.trim(), password, mode });
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.08),_transparent_30%)]" />

      <Motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="glass-panel relative w-full max-w-5xl overflow-hidden"
      >
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-14 bg-slate-950 text-white">
            <div className="flex items-center gap-3 mb-10">
              <div className="rounded-2xl bg-white/10 p-3">
                <CheckSquare className="h-7 w-7 text-sky-300" strokeWidth={2.4} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">TaskMaster</p>
                <h1 className="text-3xl font-semibold">Welcome back</h1>
              </div>
            </div>

            <div className="max-w-lg space-y-5">
              <p className="text-lg text-slate-300">
                Sign in to keep your tasks organized. This page is ready now, and Firebase auth can plug in next.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Step 1</p>
                  <p className="mt-1 font-medium text-white">Create Firebase Auth</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Step 2</p>
                  <p className="mt-1 font-medium text-white">Connect Firestore</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Step 3</p>
                  <p className="mt-1 font-medium text-white">Load user tasks</p>
                </div>
              </div>

              <p className="text-sm leading-6 text-slate-400">
                Once Firebase is ready, this screen can call real sign-in methods without changing the layout.
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:p-14 bg-white/85 backdrop-blur-xl">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                {mode === 'signin' ? 'Sign in' : 'Create account'}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Access your workspace</h2>
              <p className="mt-2 text-sm text-slate-500">
                {mode === 'signin'
                  ? 'Use your Firebase email and password to sign in.'
                  : 'Create a Firebase account with email and password.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-100">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-100">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
              </label>

              {error && (
                <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !email.trim() || !password}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? mode === 'signin'
                    ? 'Signing in...'
                    : 'Creating account...'
                  : mode === 'signin'
                    ? 'Sign in'
                    : 'Create account'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => setMode((currentMode) => (currentMode === 'signin' ? 'signup' : 'signin'))}
                className="w-full rounded-2xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {mode === 'signin' ? 'Create a new account' : 'I already have an account'}
              </button>
            </form>

            <p className="mt-6 text-center text-xs leading-5 text-slate-500">
              Firebase auth and Firestore can be connected after you create the database.
            </p>
          </div>
        </div>
      </Motion.div>
    </div>
  );
};

export default LoginPage;