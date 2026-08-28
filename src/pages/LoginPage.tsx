import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import {
  Lock,
  Mail,
  AlertCircle,
  Eye,
  EyeOff,
  LogIn,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { setUser, navigateTo, showToast } = useApp();

  const [emailOrUsername, setEmailOrUsername] = useState('demo_customer');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!emailOrUsername.trim() || !password.trim()) {
      setErrorMsg('Please enter both your email/username and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.login(emailOrUsername.trim(), password.trim());
      if (res.success && res.user) {
        setUser(res.user);
        showToast(
          'Welcome Back',
          `Signed in as ${res.user.name}`,
          'success'
        );
        navigateTo('dashboard');
      } else {
        setErrorMsg(res.message || 'Invalid username or password.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    try {
      const res = await apiClient.googleAuth({
        email: 'google_user@rdxsmm.com',
        name: 'Google Verified User',
      });
      if (res.success && res.user) {
        setUser(res.user);
        showToast(
          'Google Sign-in Successful',
          `Logged in as ${res.user.name}`,
          'success'
        );
        navigateTo('dashboard');
      }
    } catch (e: any) {
      setErrorMsg('Google sign in encountered an issue. Please use password login.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-600/30 text-white font-black text-xl font-heading mb-1">
            RDX
          </div>
          <h1 className="text-2xl font-extrabold text-white font-heading">
            Sign In to Customer Panel
          </h1>
          <p className="text-xs text-zinc-400">
            Access your orders, wallet balance, and 24/7 dedicated support.
          </p>
        </div>

        {/* Demo Quick Sign-in Note */}
        <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 flex items-center justify-between">
          <div>
            <span className="font-semibold text-white block">Pre-filled Demo Customer:</span>
            <span className="text-[11px] text-zinc-400 font-mono">
              user: demo_customer / pass: password123
            </span>
          </div>
          <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded font-bold">
            Demo Ready
          </span>
        </div>

        {/* Login Form */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-5 shadow-2xl">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-zinc-300 block mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  id="input-login-email"
                  type="text"
                  required
                  placeholder="demo_customer or user@example.com"
                  value={emailOrUsername}
                  onChange={(e) => setEmailOrUsername(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-semibold text-zinc-300">Password</label>
                <button
                  type="button"
                  id="btn-forgot-password-link"
                  onClick={() => navigateTo('forgot_password')}
                  className="text-rose-400 hover:underline text-[11px]"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  id="input-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-rose-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me checkbox */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-zinc-300">
                <input
                  id="input-remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded bg-zinc-950 border-zinc-700 text-rose-600 focus:ring-rose-500 cursor-pointer accent-rose-600"
                />
                <span>Remember me on this device</span>
              </label>
            </div>

            <button
              id="btn-submit-login"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{isSubmitting ? 'Authenticating...' : 'Login to Account'}</span>
            </button>
          </form>

          {/* Social Google Login Button */}
          <div className="pt-2">
            <div className="relative flex py-2 items-center">
              <div className="grow border-t border-zinc-800"></div>
              <span className="shrink mx-3 text-[10px] uppercase font-bold text-zinc-500">Or continue with</span>
              <div className="grow border-t border-zinc-800"></div>
            </div>

            <button
              id="btn-google-login"
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-white text-xs font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          <div className="pt-3 border-t border-zinc-800 text-center text-xs text-zinc-400 flex items-center justify-center gap-1.5">
            <span>Don't have an account?</span>
            <button
              id="btn-switch-to-register"
              onClick={() => navigateTo('register')}
              className="text-rose-400 font-bold hover:underline"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
