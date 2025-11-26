import React from 'react';
import { Stock, FitLevel } from '../types';
import { Activity, TrendingUp, BarChart3, Clock, Target, Zap, CheckCircle2, XCircle } from 'lucide-react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Engine 1: Minervini Momentum
export const MomentumEngine: React.FC<{ stock: Stock }> = ({ stock }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-blue-400 w-5 h-5" />
        <h3 className="text-slate-100 font-semibold text-lg">Engine 1: Momentum Scan</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {/* RS Score */}
        <div className="bg-slate-800/50 p-3 rounded-lg">
          <div className="text-slate-400 text-xs mb-1">Relative Strength (RS)</div>
          <div className="flex items-end gap-2">
            <span className={cn("text-2xl font-bold font-mono", stock.rs >= 90 ? "text-emerald-400" : stock.rs >= 70 ? "text-yellow-400" : "text-slate-500")}>
              {stock.rs}
            </span>
            <span className="text-slate-500 text-xs mb-1">/ 100</span>
          </div>
          <div className="w-full bg-slate-700 h-1.5 mt-2 rounded-full overflow-hidden">
            <div className={cn("h-full rounded-full", stock.rs >= 90 ? "bg-emerald-500" : stock.rs >= 70 ? "bg-yellow-500" : "bg-slate-500")} style={{ width: `${stock.rs}%` }}></div>
          </div>
        </div>

        {/* Volume Rate */}
        <div className="bg-slate-800/50 p-3 rounded-lg">
          <div className="text-slate-400 text-xs mb-1">Vol. vs Avg (20d)</div>
          <div className="flex items-end gap-2">
            <span className={cn("text-2xl font-bold font-mono", stock.volume_rate >= 150 ? "text-emerald-400" : "text-slate-300")}>
              {stock.volume_rate}%
            </span>
          </div>
           <div className="w-full bg-slate-700 h-1.5 mt-2 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(stock.volume_rate, 100)}%` }}></div>
          </div>
        </div>

        {/* Alignment */}
        <div className="bg-slate-800/50 p-3 rounded-lg flex flex-col justify-between">
          <div className="text-slate-400 text-xs">MA Alignment</div>
          <div className="flex items-center gap-2 mt-1">
             {stock.alignment ? (
               <CheckCircle2 className="w-5 h-5 text-emerald-500" />
             ) : (
               <XCircle className="w-5 h-5 text-red-500" />
             )}
             <span className={cn("font-medium", stock.alignment ? "text-emerald-400" : "text-red-400")}>
               {stock.alignment ? "Perfect" : "Broken"}
             </span>
          </div>
        </div>

        {/* Market Strength */}
        <div className="bg-slate-800/50 p-3 rounded-lg flex flex-col justify-between">
           <div className="text-slate-400 text-xs">Market Strength</div>
           <div className="flex items-end gap-1">
              <span className="font-bold text-lg text-slate-200">{stock.market_strength}</span>
              <span className="text-xs text-slate-500 mb-1">score</span>
           </div>
        </div>
      </div>
    </div>
  );
};

// Engine 2: Fit Level
export const FitLevelEngine: React.FC<{ stock: Stock }> = ({ stock }) => {
  const getLevelColor = (level: FitLevel) => {
    switch(level) {
      case FitLevel.HIGH: return "bg-emerald-500/20 text-emerald-400 border-emerald-500/50";
      case FitLevel.MID: return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case FitLevel.LOW: return "bg-slate-500/20 text-slate-400 border-slate-500/50";
      default: return "bg-slate-800 text-slate-600 border-slate-700";
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between">
      <div className="flex items-center gap-2 mb-2">
        <Target className="text-purple-400 w-5 h-5" />
        <h3 className="text-slate-100 font-semibold text-lg">Engine 2: Fit Level</h3>
      </div>
      
      <div className="flex flex-col items-center justify-center flex-1 py-4">
        <div className={cn("w-24 h-24 rounded-full flex items-center justify-center border-4 text-4xl font-bold shadow-[0_0_15px_rgba(0,0,0,0.3)]", getLevelColor(stock.fit_level))}>
          {stock.fit_level}
        </div>
        <div className="mt-4 text-sm text-slate-400 text-center">
          {stock.fit_level === FitLevel.HIGH && "RS≥90 + Perfect Align + Vol≥180%"}
          {stock.fit_level === FitLevel.MID && "RS≥80 + Semi-Align + Vol≥130%"}
          {stock.fit_level === FitLevel.LOW && "RS≥70 + Price > MA20"}
        </div>
      </div>
    </div>
  );
};

// Engine 3: Tracking
export const TrackingEngine: React.FC<{ stock: Stock }> = ({ stock }) => {
  const isProfitable = stock.rise_from_detect >= 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="text-orange-400 w-5 h-5" />
        <h3 className="text-slate-100 font-semibold text-lg">Engine 3: Signal Track</h3>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <span className="text-slate-400 text-sm">First Detect</span>
          <span className="text-slate-200 font-mono">{stock.first_detect_date}</span>
        </div>
        
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
           <span className="text-slate-400 text-sm">Entry Price</span>
           <span className="text-slate-200 font-mono">{stock.first_detect_price.toLocaleString()}</span>
        </div>

        <div className="flex justify-between items-center">
           <span className="text-slate-400 text-sm">Return (D+{stock.days_since})</span>
           <span className={cn("font-bold font-mono px-2 py-0.5 rounded", isProfitable ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400")}>
             {stock.rise_from_detect > 0 ? '+' : ''}{stock.rise_from_detect}%
           </span>
        </div>
      </div>
    </div>
  );
};

// Engine 4: Insights
export const InsightsEngine: React.FC<{ stock: Stock }> = ({ stock }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg col-span-1 md:col-span-3">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="text-yellow-400 w-5 h-5" />
        <h3 className="text-slate-100 font-semibold text-lg">Engine 4: AI Insights</h3>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="text-slate-400 text-sm mb-2">Key Drivers</div>
          <div className="flex flex-wrap gap-2">
            {stock.keywords.map((kw, i) => (
              <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-full text-sm">
                #{kw}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-[2] bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
          <div className="flex items-start gap-3">
            <div className="bg-indigo-500/20 p-2 rounded-lg">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-xs text-indigo-400 font-medium mb-1">AI SUMMARY</div>
              <p className="text-slate-200 leading-relaxed text-sm">
                "{stock.ai_comment}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};