import React, { useState } from 'react';
import { Stock } from '../types';
import { StockCard } from './StockCard';
import { Search, Filter, LayoutGrid } from 'lucide-react';

interface Props {
  stocks: Stock[]; // Receive real-time stocks from parent
  onStockSelect: (stock: Stock) => void;
}

export const Dashboard: React.FC<Props> = ({ stocks, onStockSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStocks = stocks.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.symbol.includes(searchTerm)
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Market Scanner</h1>
          <p className="text-slate-400 text-sm">Real-time Minervini momentum analysis</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
             <input 
               type="text" 
               placeholder="Search symbol or name..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
             />
           </div>
           <button className="p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
             <Filter className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Market Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="text-slate-500 text-xs mb-1 uppercase tracking-wider">Signals Today</div>
            <div className="text-2xl font-bold text-white">12</div>
         </div>
         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="text-slate-500 text-xs mb-1 uppercase tracking-wider">Avg Market RS</div>
            <div className="text-2xl font-bold text-blue-400">64</div>
         </div>
         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="text-slate-500 text-xs mb-1 uppercase tracking-wider">Top Sector</div>
            <div className="text-lg font-bold text-emerald-400">Semiconductors</div>
         </div>
         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="text-slate-500 text-xs mb-1 uppercase tracking-wider">Market Trend</div>
            <div className="text-lg font-bold text-emerald-500 flex items-center gap-1">
               Bullish <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
         </div>
      </div>

      {/* Stock Grid */}
      <div className="mb-4 flex items-center gap-2">
         <LayoutGrid className="w-4 h-4 text-blue-500" />
         <h3 className="text-slate-100 font-semibold">Detected Opportunities</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} onClick={onStockSelect} />
        ))}
        {filteredStocks.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-500">
            No stocks found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};