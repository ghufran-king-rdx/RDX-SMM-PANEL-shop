import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { navigateTo, showToast } = useApp();

  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.forgotPassword(email.trim());
      if (res.success) {
        setIsSubmitted(true);
        showToast('Reset Link Sent', 'Check your email for reset instructions.', 'success');
      } else {
        setErrorMsg(res.message || 'Could not send reset link.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to process request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <button
          onClick={() => navigateTo('login')}
          className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign In</span>
        </button>

        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-white font-heading">Reset Account Password</h1>
            <p className="text-xs text-neutral-400">
              Enter your registered email address to receive password recovery instructions.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isSubmitted ? (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-xs space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h3 className="font-bold text-white">Reset Instructions Dispatched</h3>
              <p className="text-neutral-300">
                If an account with <strong>{email}</strong> exists, we've sent password reset instructions.
              </p>
              <button
                onClick={() => navigateTo('login')}
                className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-neutral-300 block mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Dispatching Instructions...' : 'Send Password Reset Email'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
