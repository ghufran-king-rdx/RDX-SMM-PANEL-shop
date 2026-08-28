import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Code2,
  Copy,
  Check,
  RefreshCw,
  Key,
  Globe,
  Terminal,
  ShieldAlert,
  Zap,
  CheckCircle2,
  FileCode,
} from 'lucide-react';
import { apiClient } from '../services/api';

export const ApiPage: React.FC = () => {
  const { user, showToast, refreshData } = useApp();
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'curl' | 'python' | 'nodejs' | 'php'>('curl');

  const apiUrl = typeof window !== 'undefined' ? `${window.location.origin}/api/v2` : 'https://rdxsmm.com/api/v2';
  const apiKey = user?.apiKey || 'rdx_live_sec_8a92f019c4b78912e604';

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    showToast('Copied to Clipboard', 'API key copied successfully.', 'success');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(apiUrl);
    setCopiedUrl(true);
    showToast('Copied to Clipboard', 'API Endpoint URL copied successfully.', 'success');
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleRegenerateKey = async () => {
    if (!window.confirm('Are you sure you want to regenerate your API Key? Any existing script using your old key will stop working.')) {
      return;
    }
    setIsRegenerating(true);
    try {
      const res = await apiClient.generateApiKey();
      if (res.success) {
        showToast('API Key Regenerated', 'Your new secret API key is active.', 'success');
        await refreshData();
      } else {
        showToast('Failed to Regenerate', res.message || 'Error updating key', 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Network error', 'error');
    } finally {
      setIsRegenerating(false);
    }
  };

  // Code samples
  const codeSamples = {
    curl: `# 1. Get Service List
curl -X POST "${apiUrl}" \\
  -H "Content-Type: application/json" \\
  -d '{"key": "${apiKey}", "action": "services"}'

# 2. Add New Order
curl -X POST "${apiUrl}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "key": "${apiKey}",
    "action": "add",
    "service": 101,
    "link": "https://instagram.com/p/yourpost",
    "quantity": 1000
  }'

# 3. Check Order Status
curl -X POST "${apiUrl}" \\
  -H "Content-Type: application/json" \\
  -d '{"key": "${apiKey}", "action": "status", "order": "ORD-10492"}'

# 4. Check Wallet Balance
curl -X POST "${apiUrl}" \\
  -H "Content-Type: application/json" \\
  -d '{"key": "${apiKey}", "action": "balance"}'`,

    python: `import requests

API_URL = "${apiUrl}"
API_KEY = "${apiKey}"

# Add an Order
response = requests.post(API_URL, json={
    "key": API_KEY,
    "action": "add",
    "service": 101,
    "link": "https://instagram.com/p/yourpost",
    "quantity": 1000
})
print("Order Response:", response.json())

# Check Balance
balance_res = requests.post(API_URL, json={
    "key": API_KEY,
    "action": "balance"
})
print("Balance:", balance_res.json())`,

    nodejs: `const axios = require('axios');

const API_URL = '${apiUrl}';
const API_KEY = '${apiKey}';

async function createOrder() {
  try {
    const res = await axios.post(API_URL, {
      key: API_KEY,
      action: 'add',
      service: 101,
      link: 'https://instagram.com/p/yourpost',
      quantity: 1000
    });
    console.log('Order created:', res.data);
  } catch (err) {
    console.error(err);
  }
}

createOrder();`,

    php: `<?php
$apiUrl = "${apiUrl}";
$apiKey = "${apiKey}";

// Add Order
$postData = [
    'key' => $apiKey,
    'action' => 'add',
    'service' => 101,
    'link' => 'https://instagram.com/p/yourpost',
    'quantity' => 1000
];

$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postData));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);

$response = curl_exec($ch);
curl_close($ch);

echo $response;
?>`
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Code2 className="w-3.5 h-3.5" />
          Reseller & Developer API v2
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          API Management & Documentation
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
          Connect your custom panel, automated reseller website, bot or application directly to RDX high-speed servers with standard SMM v2 protocol compatibility.
        </p>
      </div>

      {/* Credentials Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Endpoint URL Card */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>HTTP API Endpoint URL</span>
            </div>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Active / HTTPS
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={apiUrl}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 select-all"
            />
            <button
              onClick={handleCopyUrl}
              className="px-3.5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUrl ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-[11px] text-zinc-500">
            Accepts JSON POST or standard POST parameters (x-www-form-urlencoded).
          </p>
        </div>

        {/* Secret Key Card */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Key className="w-4 h-4 text-rose-500" />
              <span>Your Secret API Key</span>
            </div>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Private
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="password"
              readOnly
              value={apiKey}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 select-all tracking-wider"
            />
            <button
              onClick={handleCopyKey}
              className="px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0 shadow-md shadow-rose-600/20 cursor-pointer"
            >
              {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={handleRegenerateKey}
              disabled={isRegenerating}
              className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors shrink-0 cursor-pointer"
              title="Regenerate API Key"
            >
              <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin text-rose-400' : ''}`} />
            </button>
          </div>
          <p className="text-[11px] text-zinc-500">
            Keep this key confidential. Never expose it in client-side code.
          </p>
        </div>
      </div>

      {/* API Reference & Methods */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-white font-heading">API Methods & Parameters</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Method 1 */}
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-mono">action: "services"</span>
              <span className="text-[10px] text-zinc-400 font-semibold">GET / POST</span>
            </div>
            <p className="text-xs text-zinc-300">
              Retrieves the full list of available services, category IDs, rates, and min/max limits.
            </p>
          </div>

          {/* Method 2 */}
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-mono">action: "add"</span>
              <span className="text-[10px] text-zinc-400 font-semibold">POST</span>
            </div>
            <p className="text-xs text-zinc-300">
              Creates a new order. Required params: <code className="text-white">service</code> (ID), <code className="text-white">link</code>, <code className="text-white">quantity</code>.
            </p>
          </div>

          {/* Method 3 */}
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-mono">action: "status"</span>
              <span className="text-[10px] text-zinc-400 font-semibold">POST</span>
            </div>
            <p className="text-xs text-zinc-300">
              Checks real-time status, remains, and start count. Param: <code className="text-white">order</code> (Order ID) or <code className="text-white">orders</code> (comma separated).
            </p>
          </div>

          {/* Method 4 */}
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-mono">action: "balance"</span>
              <span className="text-[10px] text-zinc-400 font-semibold">POST</span>
            </div>
            <p className="text-xs text-zinc-300">
              Retrieves your current account balance and active currency.
            </p>
          </div>
        </div>
      </div>

      {/* Code Examples Section */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-rose-500" />
            <h3 className="text-base font-bold text-white font-heading">Code Examples</h3>
          </div>

          <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            {(['curl', 'python', 'nodejs', 'php'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Code View */}
        <div className="relative rounded-xl bg-zinc-950 border border-zinc-800/90 p-4 font-mono text-xs text-zinc-200 overflow-x-auto">
          <pre>{codeSamples[activeTab]}</pre>
        </div>
      </div>
    </div>
  );
};
