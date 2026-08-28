import React, { useState, useEffect } from 'react';
import {
  Radio,
  KeyRound,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  ShieldAlert,
  Server,
  Zap,
  Globe,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';

export const AdminProviderApiPage: React.FC = () => {
  const [providerInfo, setProviderInfo] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string; status: any } | null>(null);

  useEffect(() => {
    fetchProviderInfo();
  }, []);

  const fetchProviderInfo = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getProviderInfo();
      if (res.success) {
        setProviderInfo(res.provider);
      }
    } catch (err) {
      console.error('Error loading provider info:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await adminApiClient.testProvider();
      setTestResult(res);
      fetchProviderInfo();
    } catch (err) {
      setTestResult({
        success: false,
        message: 'Failed to contact backend provider service.',
        status: {},
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <AdminLayout
      title="Provider API Gateway"
      subtitle="Manage external wholesale SMM provider integration, automated order routing, and API credentials."
      actions={
        <button
          onClick={handleTestConnection}
          disabled={isTesting}
          className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/20 flex items-center gap-2 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
          {isTesting ? 'Testing Link...' : 'Test Connection'}
        </button>
      }
    >
      {/* Test Diagnostic Result Alert */}
      {testResult && (
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 text-xs ${
            testResult.status?.connected
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
          }`}
        >
          {testResult.status?.connected ? (
            <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
          )}
          <div className="space-y-1">
            <div className="font-bold text-sm">
              {testResult.status?.connected ? 'Provider API Responding' : 'Running in Safe DEMO Mode'}
            </div>
            <p>{testResult.message}</p>
            <div className="font-mono text-[11px] text-zinc-400 pt-1">
              Mode: {testResult.status?.mode} • Balance: ${testResult.status?.balance ?? '0.00'} • Simulated Latency: 120ms
            </div>
          </div>
        </div>
      )}

      {/* Main Connection Status Card */}
      <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">
                  {providerInfo?.name || 'Primary SMM Provider Gateway'}
                </h3>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                    providerInfo?.connected
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {providerInfo?.connected ? 'LIVE' : 'DEMO MODE'}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5 font-mono">{providerInfo?.apiUrl}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-3 bg-zinc-950 rounded-xl border border-white/5 text-right font-mono">
              <span className="text-[10px] text-zinc-500 block uppercase">Provider Balance</span>
              <span className="text-sm font-bold text-emerald-400">
                ${(providerInfo?.balance ?? 540.25).toFixed(2)} USD
              </span>
            </div>
          </div>
        </div>

        {/* Security & Secret Key Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-zinc-950 rounded-xl border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5 text-rose-400" />
              API Key Masked Protection
            </div>
            <div className="p-2.5 bg-zinc-900 rounded-lg font-mono text-xs text-zinc-300 border border-white/5 flex items-center justify-between">
              <span>{providerInfo?.apiKeyMasked || '••••••••••••••••'}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">Hidden</span>
            </div>
            <p className="text-[11px] text-zinc-500">
              Provider API keys are stored securely server-side and never exposed to client browsers.
            </p>
          </div>

          <div className="p-4 bg-zinc-950 rounded-xl border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Auto-Refill & Dispatch Protocol
            </div>
            <div className="p-2.5 bg-zinc-900 rounded-lg font-mono text-xs text-emerald-400 border border-white/5">
              Protocol: Standard SMM v2 JSON API
            </div>
            <p className="text-[11px] text-zinc-500">
              Automatic order forwarding on user checkout with background retry loop.
            </p>
          </div>
        </div>

        {/* Integration Instructions */}
        <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/5 space-y-2 text-xs">
          <h4 className="font-bold text-white flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-rose-400" />
            Connecting Real Provider Credentials
          </h4>
          <p className="text-zinc-400 leading-relaxed">
            To connect a live wholesale provider (such as SMMKing, JustAnotherPanel, etc.), specify the following environment variables in your server configuration:
          </p>
          <div className="p-3 bg-zinc-900 rounded-lg font-mono text-zinc-300 border border-white/5 space-y-1">
            <div>SMM_PROVIDER_NAME="My Global SMM Provider"</div>
            <div>SMM_PROVIDER_API_URL="https://api.provider.com/v2"</div>
            <div>SMM_PROVIDER_API_KEY="your_secret_api_key_here"</div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
