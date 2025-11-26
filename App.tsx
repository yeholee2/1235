import React, { useState, useEffect, useMemo } from 'react';
import { Dashboard } from './components/Dashboard';
import StockDetail from './components/StockDetail';
import { Stock, ViewState } from './types';
import { StockAPI } from './services/api';
import { LineChart, Settings, Bell, RefreshCw, Wifi, WifiOff } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  
  // Data State
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Connection State
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // =================================================================
  // REAL-TIME CONNECTION MANAGEMENT
  // =================================================================
  useEffect(() => {
    // 1. Initial Load (Fast LCP)
    const loadInitialData = async () => {
      try {
        const data = await StockAPI.getStocks();
        if (data.length > 0) {
          setStocks(data);
          setIsLoading(false);
        }
      } catch (e) {
        console.error("Initial load failed", e);
      }
    };
    loadInitialData();

    // 2. Subscribe to WebSocket (or Mock Stream)
    const unsubscribe = StockAPI.subscribeToMarket(
      (newStocks) => {
        setStocks(newStocks);
        setLastUpdated(new Date());
        setIsLoading(false);
      },
      (connected) => {
        setIsConnected(connected);
      }
    );

    // Cleanup on unmount
    return () => {
      unsubscribe();
    };
  }, []);

  const handleStockSelect = (stock: Stock) => {
    setSelectedSymbol(stock.symbol);
    setView('detail');
  };

  const handleBack = () => {
    setView('dashboard');
    setSelectedSymbol(null);
  };

  const activeStock = useMemo(() => 
    stocks.find(s => s.symbol === selectedSymbol) || null,
  [stocks, selectedSymbol]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col sticky top-0 md:h-screen z-50">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <LineChart className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-white text-lg hidden lg:block tracking-tight">AI Trader</span>
        </div>

        <nav className="flex-1 p-4 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
          <button 
            onClick={() => handleBack()}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${view === 'dashboard' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            <LineChart className="w-5 h-5" />
            <span className="hidden lg:block font-medium">Scanner</span>
          </button>
          
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all">
            <Bell className="w-5 h-5" />
            <span className="hidden lg:block font-medium">Alerts</span>
          </button>
          
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all">
            <Settings className="w-5 h-5" />
            <span className="hidden lg:block font-medium">Settings</span>
          </button>
        </nav>

        {/* Connection Status Indicator */}
        <div className="p-4 border-t border-slate-800 hidden md:block">
           <div className="flex flex-col gap-3">
             {/* Last Updated */}
             <div className="flex items-center gap-2 text-xs text-slate-500">
                <RefreshCw className="w-3 h-3" />
                <span>Last: {lastUpdated.toLocaleTimeString()}</span>
             </div>

             {/* Live Status Badge */}
             <div className={`flex items-center gap-2 p-2 rounded-lg border ${isConnected ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                {isConnected ? (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs text-emerald-500 font-bold">System Live</span>
                    <Wifi className="w-3 h-3 text-emerald-500 ml-auto" />
                  </>
                ) : (
                  <>
                    <span className="h-2 w-2 rounded-full bg-red-500"></span>
                    <span className="text-xs text-red-500 font-bold">Disconnected</span>
                    <WifiOff className="w-3 h-3 text-red-500 ml-auto" />
                  </>
                )}
             </div>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto h-screen scroll-smooth">
        <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 w-full sticky top-0 z-40" />
        
        {view === 'dashboard' && (
          <Dashboard stocks={stocks} onStockSelect={handleStockSelect} />
        )}

        {view === 'detail' && activeStock && (
          <StockDetail stock={activeStock} onBack={handleBack} />
        )}

        {/* Loading / Connecting Overlay */}
        {(isLoading && stocks.length === 0) && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950 z-50">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 border-4 border-blue-500/30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <p className="text-slate-400 animate-pulse font-mono text-sm">Initializing Data Stream...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;