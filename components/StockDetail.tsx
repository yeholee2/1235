import React from 'react';
import { Stock } from '../types';
import { FitLevelEngine, InsightsEngine, MomentumEngine, TrackingEngine } from './EngineVisuals';
import TradingViewChart from './TradingViewChart';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  stock: Stock;
  onBack: () => void;
}

const StockDetail: React.FC<Props> = ({ stock, onBack }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
           <div className="flex items-center gap-3 mb-1">
             <h1 className="text-3xl font-bold text-white">{stock.name}</h1>
             <span className="text-lg text-slate-500 font-mono">{stock.symbol}</span>
           </div>
           <div className="flex items-center gap-4">
             <span className="text-4xl font-mono text-white">
               {stock.price.toLocaleString()}
             </span>
             <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${stock.change_rate >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
               {stock.change_rate >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
               <span className="font-bold text-xl">{Math.abs(stock.change_rate)}%</span>
             </div>
           </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MomentumEngine stock={stock} />
        <FitLevelEngine stock={stock} />
        <TrackingEngine stock={stock} />
      </div>

      {/* REAL-TIME CHART Section (TradingView) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg mb-8 h-[500px]">
        {/* Pass the symbol to the widget. The widget component handles KRX/NASDAQ prefixes. */}
        <TradingViewChart symbol={stock.symbol} />
      </div>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InsightsEngine stock={stock} />
      </div>
    </div>
  );
};

export default StockDetail;