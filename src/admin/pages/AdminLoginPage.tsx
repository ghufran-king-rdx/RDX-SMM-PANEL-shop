import React, { useState } from 'react';
import { Shield, Lock, User, Eye, EyeOff, KeyRound, AlertCircle, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { adminApiClient } from '../../services/adminApi';

export const AdminLoginPage: React.FC = () => {
  const { loginAdmin } = useAdmin();
  const [username, setUsername] = useState<string>('admin');
  const [password, setPassword] = useState<string>('AdminPassword2026!');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [showForgotModal, setShowForgotModal] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please provide both administrative username/email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await adminApiClient.login(username.trim(), password.trim());
      if (res.success && res.token && res.admin) {
        loginAdmin(res.token, res.admin);
      } else {
        setErrorMsg(res.message || 'Invalid administrative credentials. Please check your login details.');
      }
    } catch (err: any) {
      setErrorMsg('Server communication error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setUsername('admin');
    setPassword('AdminPassword2026!');
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-rose-950/20 via-zinc-950 to-zinc-950 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-rose-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative w-full max-w-md bg-zinc-900/90 border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-xl z-10">
        {/* Brand Icon & Heading */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 border border-rose-400/30 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-rose-600/30">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono font-semibold mb-2">
            <KeyRound className="w-3.5 h-3.5" /> SECURE ADMIN GATEWAY
          </div>
          <h1 className="text-2xl font-heading font-black text-white tracking-tight">
            RDX SMM Control Center
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Restricted operational access. Authorized administrators only.
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1">{errorMsg}</div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
              Username or Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <User className="w-4 h-4" />
              </div>
              <input
                id="admin-username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin or admin@rdxsmm.com"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-950/80 border border-white/10 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[11px] text-rose-400 hover:text-rose-300 transition"
              >
                Forgot credentials?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••••••"
                required
                className="w-full pl-10 pr-10 py-2.5 bg-zinc-950/80 border border-white/10 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 transition font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-zinc-300 transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            id="admin-login-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white text-sm font-semibold rounded-xl shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Verifying Authentication...</span>
              </>
            ) : (
              <>
                <span>Sign In to Admin Panel</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div className="mt-6 p-3.5 rounded-xl bg-zinc-950/60 border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Default Demo Credentials
            </span>
            <button
              onClick={fillDemoCredentials}
              className="text-rose-400 hover:text-rose-300 font-medium underline underline-offset-2 transition"
            >
              Auto-fill
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-zinc-900/80 p-2 rounded-lg border border-white/5">
            <div>
              <span className="text-zinc-500 block text-[10px]">USERNAME</span>
              <span className="text-zinc-200">admin</span>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px]">PASSWORD</span>
              <span className="text-zinc-200">AdminPassword2026!</span>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <p className="text-[11px] text-zinc-500 text-center mt-6 flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-zinc-500" />
          All administrative sessions & IP addresses are logged in audit ledger.
        </p>
      </div>

      {/* Forgot Credentials Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Administrative Password Recovery</h3>
              <p className="text-xs text-zinc-400 mt-1">
                For security reasons, admin master credentials can only be reset directly via the environment variables or by contacting the Lead System Engineer.
              </p>
            </div>
            <div className="p-3 bg-zinc-950 rounded-xl border border-white/5 text-xs text-zinc-300 space-y-1">
              <p className="font-semibold text-rose-400">Default Recovery Credential:</p>
              <p className="font-mono text-zinc-400">User: admin</p>
              <p className="font-mono text-zinc-400">Pass: AdminPassword2026!</p>
            </div>
            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold transition"
            >
              Close Notice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
