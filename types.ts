export enum FitLevel {
  HIGH = '상',
  MID = '중',
  LOW = '하',
  NONE = 'None'
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change_rate: number;
  
  // Engine 1: Momentum / Minervini Data
  rs: number;               // Relative Strength (0-100)
  volume_rate: number;      // % of average volume
  alignment: boolean;       // Moving Average Alignment (MA5 > MA20 > MA60)
  market_strength: number;  // Market strength score relative to index
  
  // Engine 2: Fit Level Classification
  fit_level: FitLevel;
  
  // Engine 3: Tracking
  first_detect_date: string;
  first_detect_price: number;
  days_since: number;
  rise_from_detect: number; // Percentage rise since detection
  
  // Engine 4: AI Insights
  keywords: string[];
  ai_comment: string;
  
  // Chart Data (Mock)
  chartHistory: { date: string; price: number; volume: number }[];
}

export type ViewState = 'dashboard' | 'detail';