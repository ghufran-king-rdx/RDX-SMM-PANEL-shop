import { CurrencyCode } from '../types';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  PKR: { symbol: '₨', rate: 280.0, label: 'PKR (₨)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  INR: { symbol: '₹', rate: 86.5, label: 'INR (₹)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  AED: { symbol: 'AED', rate: 3.67, label: 'AED (AED)' },
};

export function formatCurrency(amountInUSD: number, currency: CurrencyCode = 'USD'): string {
  const info = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = amountInUSD * info.rate;

  if (currency === 'PKR' || currency === 'INR') {
    return `${info.symbol} ${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  
  return `${info.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}
