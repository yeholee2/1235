import React from 'react';
import { FitLevel, Stock } from '../types';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';

interface Props {
  stock: Stock;
  onClick: (stock: Stock) => void;
}

export const StockCard: React.FC<Props> = ({ stock, onClick }) => {
  const getLevelBadge = (level: FitLevel) => {
    const base = "px-2 py-0.5 rounded text-xs font-bold border";
    switch(level) {
      case FitLevel.HIGH: return `${base} bg-emerald-500/10 text-emerald-400 border-emerald-500/30`;
      case FitLevel.MID: return `${base} bg-yellow-500/10 text-yellow-400 border-yellow-500/30`;
      case FitLevel.LOW: return `${base} bg-slate-500/10 text-slate-400 border-slate-500/30`;
      default: return `${base} bg-slate-800 text-slate-500 border-slate-700`;
    }
  };

  return (
    <div 
      onClick={() => onClick(stock)}
      className="bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-slate-600 transition-all cursor-pointer group shadow-sm hover:shadow-md hover:translate-y-[-2px]"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className={getLevelBadge(stock.fit_level)}>{stock.fit_level} Level</span>
             <span className="text-xs text-slate-500 font-mono">{stock.symbol}</span>
          </div>
          <h4 className="text-white font-bold text-lg group-hover:text-blue-400 transition-colors">{stock.name}</h4>
        </div>
        <div className="text-right">
           <div className="text-white font-mono font-medium">{stock.price.toLocaleString()}</div>
           <div className={`text-sm flex items-center justify-end gap-1 ${stock.change_rate >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
             {stock.change_rate >= 0 ? '+' : ''}{stock.change_rate}%
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4 border-t border-slate-800 pt-3">
        <div>
          <div className="text-xs text-slate-500 mb-1">RS Score</div>
          <div className="flex items-end gap-1">
             <span className={`font-mono font-bold ${stock.rs >= 90 ? 'text-emerald-400' : 'text-slate-300'}`}>{stock.rs}</span>
             <div className="h-1 w-12 bg-slate-700 rounded-full mb-1.5 ml-2 overflow-hidden">
                <div className="h-full bg-slate-400" style={{ width: `${stock.rs}%` }}></div>
             </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-500 mb-1">Volume vs Avg</div>
          <div className={`font-mono font-bold ${stock.volume_rate >= 150 ? 'text-emerald-400' : 'text-slate-300'}`}>
            {stock.volume_rate}%
          </div>
        </div>
      </div>
    </div>
  );
};