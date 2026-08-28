import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Server, CheckCircle2, Copy, X, Key, Globe } from 'lucide-react';

export const ProviderStatusModal: React.FC = () => {
  const { isProviderModalOpen, setIsProviderModalOpen, providerStatus, showToast } = useApp();

  if (!isProviderModalOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to Clipboard', text, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                providerStatus.connected
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                  : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
              }`}
            >
              {providerStatus.connected ? <Server className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">Provider Connection Status</h3>
              <p className="text-xs text-neutral-400">Upstream Social Media Service Provider</p>
            </div>
          </div>

          <button
            id="btn-close-provider-modal"
            onClick={() => setIsProviderModalOpen(false)}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Status Pill */}
        <div
          className={`p-4 rounded-xl border ${
            providerStatus.connected
              ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
              : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-sm mb-1">
            <span className={`w-2.5 h-2.5 rounded-full ${providerStatus.connected ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            <span>{providerStatus.connected ? 'Live Upstream Connected' : 'Demo Mode — Provider API Not Connected'}</span>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed">
            {providerStatus.connected
              ? 'Real orders are queued and transmitted directly to the upstream SMM provider API.'
              : 'No external SMM provider API key is currently detected in server environment secrets. The customer platform is executing in realistic DEMO MODE, simulating orders, delivery progress bars, and status updates seamlessly.'}
          </p>
        </div>

        {/* Setup documentation */}
        <div className="space-y-3 bg-neutral-950 p-4 rounded-xl border border-neutral-800/80">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-rose-400" />
            <span>How to connect Live SMM Provider API:</span>
          </div>
          <p className="text-xs text-neutral-400">
            Set the following server environment variables in your deployment settings or <code>.env</code>:
          </p>

          <div className="space-y-2 font-mono text-[11px]">
            <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300">
              <code>SMM_PROVIDER_API_KEY=your_key_here</code>
              <button
                onClick={() => copyToClipboard('SMM_PROVIDER_API_KEY=')}
                className="hover:text-white text-neutral-500"
                title="Copy variable name"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300">
              <code>SMM_PROVIDER_API_URL=https://provider.com/api/v2</code>
              <button
                onClick={() => copyToClipboard('SMM_PROVIDER_API_URL=')}
                className="hover:text-white text-neutral-500"
                title="Copy variable name"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            id="btn-understand-provider-modal"
            onClick={() => setIsProviderModalOpen(false)}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
