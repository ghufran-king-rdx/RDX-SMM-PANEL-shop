import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency } from '../utils/format';
import {
  Wallet,
  CreditCard,
  Coins,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Sparkles,
  ArrowRight,
  Info,
  QrCode,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AddFundsPage: React.FC = () => {
  const { user, setUser, currency, showToast, refreshData, navigateTo } = useApp();

  const [selectedMethod, setSelectedMethod] = useState<'card' | 'crypto' | 'pakistan' | 'bank'>('card');
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [trxId, setTrxId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const presets = [10, 25, 50, 100, 250, 500];

  const finalDepositAmount = customAmount ? parseFloat(customAmount) : selectedAmount;
  const isCrypto = selectedMethod === 'crypto';
  const cryptoBonus = isCrypto && !isNaN(finalDepositAmount) ? finalDepositAmount * 0.05 : 0;
  const totalCredited = isNaN(finalDepositAmount) ? 0 : finalDepositAmount + cryptoBonus;

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied', `${label} copied to clipboard`, 'info');
  };

  const handleExecuteDeposit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isNaN(finalDepositAmount) || finalDepositAmount < 1) {
      showToast('Invalid Amount', 'Please enter a valid deposit amount of at least $1.00', 'error');
      return;
    }

    let methodName = 'Credit Card Gateway (Instant)';
    if (selectedMethod === 'crypto') methodName = 'USDT TRC20 Crypto (+5% Bonus)';
    if (selectedMethod === 'pakistan') methodName = 'JazzCash / EasyPaisa (PK Manual)';
    if (selectedMethod === 'bank') methodName = 'Bank Wire / IBAN Transfer';

    setIsSubmitting(true);
    try {
      const res = await apiClient.depositFunds({
        amount: finalDepositAmount,
        method: methodName,
        referenceCode: trxId ? `TRX-${trxId}` : `DEP-${Math.floor(100000 + Math.random() * 900000)}`,
      });

      if (res.success && res.newBalance !== undefined) {
        if (user) {
          setUser({ ...user, balance: res.newBalance });
        }
        await refreshData();

        try {
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {}

        showToast(
          'Deposit Approved!',
          `$${finalDepositAmount.toFixed(2)} successfully credited to your wallet balance.`,
          'success'
        );
        navigateTo('wallet');
      } else {
        showToast('Deposit Failed', res.message || 'Could not process deposit.', 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Deposit failed.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Instant Balance Top-Up
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Add Funds to Wallet
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Choose your preferred secure payment gateway to instantly deposit funds to your balance.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-3 self-start sm:self-auto">
          <Wallet className="w-4 h-4 text-emerald-400" />
          <div className="text-xs">
            <span className="text-neutral-400 block text-[10px]">Current Balance</span>
            <span className="font-bold text-white font-mono">
              {formatCurrency(user?.balance || 0, currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Step 1: Select Payment Gateway */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-white uppercase tracking-wider block font-heading">
          1. Choose Payment Method
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Credit Card */}
          <button
            type="button"
            onClick={() => setSelectedMethod('card')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
              selectedMethod === 'card'
                ? 'border-rose-500 bg-rose-500/10 text-white shadow-md shadow-rose-600/15'
                : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <CreditCard className="w-5 h-5 text-rose-400" />
              {selectedMethod === 'card' && <CheckCircle2 className="w-4 h-4 text-rose-400" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Credit / Debit Card</h4>
              <p className="text-[10px] text-neutral-400">Instant Automated (0% Fee)</p>
            </div>
          </button>

          {/* Crypto */}
          <button
            type="button"
            onClick={() => setSelectedMethod('crypto')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 relative overflow-hidden ${
              selectedMethod === 'crypto'
                ? 'border-amber-500 bg-amber-500/10 text-white shadow-md shadow-amber-600/15'
                : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
            }`}
          >
            <span className="absolute top-2 right-2 text-[9px] font-bold bg-amber-500 text-black px-1.5 py-0.2 rounded font-mono">
              +5% BONUS
            </span>
            <div className="flex items-center justify-between">
              <Coins className="w-5 h-5 text-amber-400" />
              {selectedMethod === 'crypto' && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Cryptocurrency (USDT)</h4>
              <p className="text-[10px] text-neutral-400">TRC20 / ERC20 / Bitcoin</p>
            </div>
          </button>

          {/* Pakistan Local Payments */}
          <button
            type="button"
            onClick={() => setSelectedMethod('pakistan')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
              selectedMethod === 'pakistan'
                ? 'border-emerald-500 bg-emerald-500/10 text-white shadow-md shadow-emerald-600/15'
                : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] flex items-center justify-center font-bold">
                PK
              </span>
              {selectedMethod === 'pakistan' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">JazzCash / EasyPaisa</h4>
              <p className="text-[10px] text-neutral-400">Pakistan Local Manual</p>
            </div>
          </button>

          {/* Bank Wire */}
          <button
            type="button"
            onClick={() => setSelectedMethod('bank')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
              selectedMethod === 'bank'
                ? 'border-sky-500 bg-sky-500/10 text-white shadow-md shadow-sky-600/15'
                : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <ShieldCheck className="w-5 h-5 text-sky-400" />
              {selectedMethod === 'bank' && <CheckCircle2 className="w-4 h-4 text-sky-400" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Bank Wire / IBAN</h4>
              <p className="text-[10px] text-neutral-400">Direct Bank Deposit</p>
            </div>
          </button>
        </div>
      </div>

      {/* Step 2: Specific Method Instructions Box */}
      {selectedMethod === 'crypto' && (
        <div className="p-5 rounded-2xl glass-panel border border-amber-500/30 space-y-3 bg-amber-950/20">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
            <Coins className="w-4 h-4" />
            <span>USDT (TRC20 Network) Deposit Address (+5% Automated Bonus Applied)</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs font-mono text-neutral-200">
            <span className="truncate">TXR9kPqLm88d1Zq2X4yWvNbmA567890abc</span>
            <button
              type="button"
              onClick={() => copyText('TXR9kPqLm88d1Zq2X4yWvNbmA567890abc', 'USDT TRC20 Address')}
              className="ml-2 px-2 py-1 bg-neutral-900 hover:bg-neutral-800 text-amber-400 text-xs rounded border border-neutral-800 flex items-center gap-1 shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          </div>
          <p className="text-[11px] text-neutral-400">
            Please transfer only USDT on the Tron (TRC20) network. Credits automatically after 1 block confirmation.
          </p>
        </div>
      )}

      {selectedMethod === 'pakistan' && (
        <div className="p-5 rounded-2xl glass-panel border border-emerald-500/30 space-y-4 bg-emerald-950/20">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
            <span className="w-4 h-4 rounded-full bg-emerald-400/20 text-[10px] flex items-center justify-center font-bold">
              PK
            </span>
            <span>Pakistan Manual Payment Accounts (JazzCash & EasyPaisa)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase font-bold">JazzCash Account:</span>
              <div className="font-mono text-emerald-400 font-bold text-sm">0311 3106280</div>
              <p className="text-[11px] text-neutral-300">Account Title: Muhammad Ghufran</p>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase font-bold">EasyPaisa Account:</span>
              <div className="font-mono text-emerald-400 font-bold text-sm">0311 3106280</div>
              <p className="text-[11px] text-neutral-300">Account Title: Muhammad Ghufran</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-neutral-300 font-semibold block">
              Transaction ID / Sender Phone Number (TRX ID):
            </label>
            <input
              type="text"
              placeholder="e.g. 09848123984 or JazzCash TID"
              value={trxId}
              onChange={(e) => setTrxId(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>
        </div>
      )}

      {/* Step 3: Deposit Amount Selection */}
      <form onSubmit={handleExecuteDeposit} className="space-y-5">
        <div className="space-y-3">
          <label className="text-xs font-bold text-white uppercase tracking-wider block font-heading">
            2. Choose Deposit Amount ($ USD)
          </label>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {presets.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setSelectedAmount(amt);
                  setCustomAmount('');
                }}
                className={`py-3 rounded-xl text-xs font-bold transition-all cursor-pointer font-mono ${
                  selectedAmount === amt && !customAmount
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'bg-neutral-950 border border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>

          <div className="relative">
            <input
              type="number"
              min="1"
              step="any"
              placeholder="Or enter any custom amount in $ USD (e.g. 75.00)"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(0);
              }}
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>

        {/* Calculation summary */}
        <div className="p-4 rounded-2xl glass-card border border-neutral-800 space-y-2 text-xs">
          <div className="flex justify-between text-neutral-400">
            <span>Deposit Amount:</span>
            <span className="font-mono text-white font-bold">
              ${isNaN(finalDepositAmount) ? '0.00' : finalDepositAmount.toFixed(2)}
            </span>
          </div>

          {isCrypto && (
            <div className="flex justify-between text-amber-400">
              <span>Crypto +5% Bonus:</span>
              <span className="font-mono font-bold">+${cryptoBonus.toFixed(2)}</span>
            </div>
          )}

          <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-sm">
            <span className="font-bold text-white">Total Credited to Wallet:</span>
            <span className="text-base font-extrabold text-emerald-400 font-mono">
              ${totalCredited.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          id="btn-process-deposit"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Securing & Processing Deposit...</span>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Confirm & Deposit ${totalCredited.toFixed(2)} to Balance</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
