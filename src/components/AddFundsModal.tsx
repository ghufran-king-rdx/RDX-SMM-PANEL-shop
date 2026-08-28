import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency } from '../utils/format';
import { Wallet, CreditCard, Coins, CheckCircle2, X, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AddFundsModal: React.FC = () => {
  const { isAddFundsModalOpen, setIsAddFundsModalOpen, user, setUser, currency, showToast, refreshData } = useApp();
  const [selectedAmount, setSelectedAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [method, setMethod] = useState<string>('Credit Card / Sandbox Instant');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isAddFundsModalOpen) return null;

  const presetAmounts = [10, 25, 50, 100, 250];

  const handleDeposit = async () => {
    const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (isNaN(finalAmount) || finalAmount < 1) {
      showToast('Invalid Amount', 'Please deposit at least $1.00', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.depositFunds({
        amount: finalAmount,
        method: method,
        referenceCode: 'DEP-' + Math.floor(100000 + Math.random() * 900000),
      });

      if (res.success && res.newBalance !== undefined) {
        if (user) {
          setUser({ ...user, balance: res.newBalance });
        }
        await refreshData();

        // Celebration confetti
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {}

        showToast(
          'Deposit Approved!',
          `$${finalAmount.toFixed(2)} credited to your wallet (${method}).`,
          'success'
        );
        setIsAddFundsModalOpen(false);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">Add Wallet Funds</h3>
              <p className="text-xs text-neutral-400">Instant Deposit & Sandbox Top-Up</p>
            </div>
          </div>

          <button
            id="btn-close-add-funds-modal"
            onClick={() => setIsAddFundsModalOpen(false)}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Balance */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
          <span className="text-xs text-neutral-400">Current Balance:</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">
            {formatCurrency(user?.balance || 0, currency)}
          </span>
        </div>

        {/* Method selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300">Select Payment Method</label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setMethod('Credit Card / Sandbox Instant')}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                method.includes('Credit Card')
                  ? 'border-rose-500 bg-rose-500/10 text-white font-bold'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <CreditCard className="w-4 h-4 text-rose-400" />
              <span>Credit Card (Instant)</span>
            </button>

            <button
              type="button"
              onClick={() => setMethod('USDT Crypto (TRC20 / +5% Bonus)')}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                method.includes('USDT')
                  ? 'border-rose-500 bg-rose-500/10 text-white font-bold'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>Crypto (+5% Bonus)</span>
            </button>

            <button
              type="button"
              onClick={() => setMethod('JazzCash / EasyPaisa (Pakistan)')}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                method.includes('JazzCash')
                  ? 'border-rose-500 bg-rose-500/10 text-white font-bold'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] flex items-center justify-center font-bold">
                PK
              </span>
              <span>JazzCash / EasyPaisa</span>
            </button>

            <button
              type="button"
              onClick={() => setMethod('Bank Wire / Manual IBAN')}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                method.includes('Bank')
                  ? 'border-rose-500 bg-rose-500/10 text-white font-bold'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Bank Wire / IBAN</span>
            </button>
          </div>
        </div>

        {/* Preset Amount Chips */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300">Choose Deposit Amount ($ USD)</label>
          <div className="grid grid-cols-5 gap-1.5">
            {presetAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setSelectedAmount(amt);
                  setCustomAmount('');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all ${
                  selectedAmount === amt && !customAmount
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-neutral-950 border border-neutral-800 text-neutral-300 hover:bg-neutral-800'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>

          <input
            type="number"
            min="1"
            placeholder="Or enter custom amount ($ USD)"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(0);
            }}
            className="w-full mt-2 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
          />
        </div>

        {/* Action Button */}
        <button
          id="btn-confirm-deposit"
          onClick={handleDeposit}
          disabled={isSubmitting}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-600/25 disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? (
            <span>Processing Gateway...</span>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>
                Pay & Add ${customAmount ? parseFloat(customAmount || '0').toFixed(2) : selectedAmount.toFixed(2)} to
                Wallet
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
