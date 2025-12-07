import React, { useState, useEffect } from 'react';
import { POPULAR_CURRENCIES, MOCK_RATES } from '../constants';
import { getCurrencyInsight } from '../services/geminiService';
import { ArrowRightLeft, Sparkles, TrendingUp } from 'lucide-react';

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('INR');
  const [result, setResult] = useState<number | null>(null);
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState<boolean>(false);

  // Calculate conversion
  useEffect(() => {
    const val = parseFloat(amount);
    if (isNaN(val)) {
      setResult(null);
      return;
    }

    const fromRate = MOCK_RATES[fromCurrency];
    const toRate = MOCK_RATES[toCurrency];
    
    if (fromRate && toRate) {
      // Convert to USD first (base), then to target
      const inUSD = val / fromRate;
      const final = inUSD * toRate;
      setResult(final);
    }
  }, [amount, fromCurrency, toCurrency]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const text = await getCurrencyInsight(fromCurrency, toCurrency);
    setInsight(text);
    setLoadingInsight(false);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-lg border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-emerald-600" />
          Converter
        </h2>
        <div className="text-xs font-medium px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">
          Live Rates
        </div>
      </div>

      <div className="space-y-6">
        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-lg font-semibold text-slate-800"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Currency Selectors */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="w-full">
            <label className="block text-sm font-medium text-slate-600 mb-2">From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer font-medium"
            >
              {POPULAR_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>

          <button 
            onClick={handleSwap}
            className="mt-6 p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors border border-slate-200 shadow-sm"
            aria-label="Swap currencies"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>

          <div className="w-full">
            <label className="block text-sm font-medium text-slate-600 mb-2">To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer font-medium"
            >
              {POPULAR_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Display */}
        <div className="bg-emerald-50 rounded-xl p-6 text-center border border-emerald-100">
          <p className="text-slate-500 text-sm font-medium mb-1">Converted Amount</p>
          <div className="text-4xl font-bold text-emerald-700 tracking-tight">
            {result !== null ? result.toFixed(2) : '---'} <span className="text-lg text-emerald-600 font-semibold">{toCurrency}</span>
          </div>
          <div className="mt-2 text-xs text-emerald-600/70">
            1 {fromCurrency} ≈ {(MOCK_RATES[toCurrency] / MOCK_RATES[fromCurrency]).toFixed(4)} {toCurrency}
          </div>
        </div>

        {/* AI Insight Button */}
        <div className="pt-2">
          {!insight && (
            <button
              onClick={fetchInsight}
              disabled={loadingInsight}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loadingInsight ? (
                <span className="animate-pulse">Analyzing Market...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Get AI Market Insight
                </>
              )}
            </button>
          )}

          {insight && (
            <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-800 leading-relaxed animate-fade-in">
              <div className="flex items-center gap-2 font-semibold mb-1 text-indigo-900">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Gemini Analysis
              </div>
              {insight}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;