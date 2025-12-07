import React from 'react';
import CurrencyConverter from './components/CurrencyConverter';
import AdsterraBanner from './components/AdsterraBanner';
import { Coins } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 bg-[url('https://images.unsplash.com/photo-1611974765270-ca12586343bb?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-fixed bg-no-repeat relative">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="w-full p-6 flex justify-center border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg shadow-lg">
              <Coins className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight text-shadow">
              Smart<span className="text-emerald-400">Forex</span>
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col items-center justify-center p-4">
          <div className="w-full flex flex-col items-center gap-4">
            
            {/* Currency Converter Card */}
            <CurrencyConverter />
            
            {/* 
              ADSTERRA AD PLACEMENT
              Placed exactly below the Currency Converter as requested.
            */}
            <div className="w-full flex justify-center animate-fade-in-up">
              <div className="bg-white/80 backdrop-blur-sm p-2 rounded-lg shadow-md border border-white/20">
                <AdsterraBanner />
              </div>
            </div>

          </div>
        </main>

        {/* Footer */}
        <footer className="w-full py-6 text-center text-slate-300 text-sm">
          <p>© {new Date().getFullYear()} SmartForex. Exchange rates are for demonstration purposes.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;