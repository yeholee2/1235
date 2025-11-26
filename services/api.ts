import { Stock, FitLevel } from '../types';

// =================================================================
// CONFIGURATION
// Toggle this to 'true' when your Python Backend (FastAPI) is ready.
// =================================================================
const USE_REAL_SERVER = false; 
const API_BASE_URL = "http://localhost:8000/api"; // HTTP URL
const WS_BASE_URL = "ws://localhost:8000/ws";     // WebSocket URL

// Types for Subscriptions
type StockUpdateListener = (stocks: Stock[]) => void;
type ConnectionStatusListener = (isConnected: boolean) => void;

// ==========================================
// 1. MOCK DATA GENERATOR (Development Mode)
// ==========================================

const generateHistory = (startPrice: number, volatility: number) => {
  let price = startPrice;
  return Array.from({ length: 30 }, (_, i) => {
    const change = (Math.random() - 0.45) * volatility;
    price = price * (1 + change);
    return {
      date: `D-${29 - i}`,
      price: Math.round(price),
      volume: Math.floor(Math.random() * 100000) + 50000
    };
  });
};

// Initial Mock Data Seed
let MOCK_DB_STOCKS: Stock[] = [
  {
    symbol: "005930",
    name: "Samsung Elec",
    price: 89200,
    change_rate: 3.24,
    rs: 94,
    volume_rate: 182,
    alignment: true,
    market_strength: 124,
    fit_level: FitLevel.HIGH,
    first_detect_date: "2024-05-15",
    first_detect_price: 86500,
    days_since: 5,
    rise_from_detect: 3.72,
    keywords: ["HBM", "AI Semiconductor", "Institutional Buy"],
    ai_comment: "Strong institutional buying inflow detected due to HBM supply expansion rumors.",
    chartHistory: generateHistory(85000, 0.02)
  },
  {
    symbol: "000660",
    name: "SK Hynix",
    price: 185000,
    change_rate: 1.5,
    rs: 91,
    volume_rate: 140,
    alignment: true,
    market_strength: 110,
    fit_level: FitLevel.HIGH,
    first_detect_date: "2024-05-10",
    first_detect_price: 172000,
    days_since: 10,
    rise_from_detect: 7.56,
    keywords: ["NVIDIA", "Earnings Surprise", "Memory Cycle"],
    ai_comment: "Continuing upward trend driven by NVIDIA partnership news and favorable memory cycle.",
    chartHistory: generateHistory(170000, 0.025)
  },
  {
    symbol: "035420",
    name: "Naver",
    price: 195000,
    change_rate: -0.5,
    rs: 45,
    volume_rate: 80,
    alignment: false,
    market_strength: 90,
    fit_level: FitLevel.LOW,
    first_detect_date: "-",
    first_detect_price: 0,
    days_since: 0,
    rise_from_detect: 0,
    keywords: ["Webtoon IPO", "AI Search", "Advertising Slowdown"],
    ai_comment: "Technical breakdown observed; waiting for support level validation around 190k.",
    chartHistory: generateHistory(200000, 0.015)
  },
  {
    symbol: "005380",
    name: "Hyundai Motor",
    price: 250000,
    change_rate: 0.8,
    rs: 82,
    volume_rate: 110,
    alignment: true,
    market_strength: 105,
    fit_level: FitLevel.MID,
    first_detect_date: "2024-05-18",
    first_detect_price: 245000,
    days_since: 2,
    rise_from_detect: 2.04,
    keywords: ["India IPO", "Hybrid Demand", "Export Growth"],
    ai_comment: "Steady accumulation observed ahead of India subsidiary IPO news.",
    chartHistory: generateHistory(240000, 0.01)
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc",
    price: 178.50,
    change_rate: 5.2,
    rs: 88,
    volume_rate: 210,
    alignment: false,
    market_strength: 115,
    fit_level: FitLevel.MID,
    first_detect_date: "2024-05-19",
    first_detect_price: 170.00,
    days_since: 1,
    rise_from_detect: 5.0,
    keywords: ["FSD Approval", "Robotaxi", "China Data"],
    ai_comment: "High volume breakout attempt on FSD approval rumors in China.",
    chartHistory: generateHistory(165, 0.04)
  }
];

// Mock Subscription Management
let mockSubscribers: StockUpdateListener[] = [];

// Mock Simulation Logic (Runs in browser to simulate price changes)
// This interval acts as the "Server Push" mechanism in Mock Mode
setInterval(() => {
  if (USE_REAL_SERVER) return; 

  MOCK_DB_STOCKS = MOCK_DB_STOCKS.map(stock => {
    const volatility = 0.003; 
    const changePercent = (Math.random() - 0.5) * volatility;
    const newPrice = Math.round(stock.price * (1 + changePercent));
    const newChangeRate = parseFloat((stock.change_rate + (changePercent * 100)).toFixed(2));

    let newRs = stock.rs;
    if (Math.random() > 0.9) {
      newRs = Math.min(99, Math.max(1, stock.rs + (Math.random() > 0.5 ? 1 : -1)));
    }

    const newHistoryPoint = {
      date: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' }),
      price: newPrice,
      volume: Math.floor(Math.random() * 50000) + 10000
    };
    
    // Keep chart history manageable (last 30 points)
    const newHistory = [...stock.chartHistory.slice(1), newHistoryPoint];

    return {
      ...stock,
      price: newPrice,
      change_rate: newChangeRate,
      rs: newRs,
      chartHistory: newHistory
    };
  });

  // Notify all mock subscribers
  mockSubscribers.forEach(callback => callback(MOCK_DB_STOCKS));
}, 1000); // 1 second tick

// ==========================================
// 2. API SERVICE EXPORT
// ==========================================

export const StockAPI = {
  // REST: GET /api/stocks (Initial Load)
  getStocks: async (): Promise<Stock[]> => {
    if (USE_REAL_SERVER) {
      try {
        const response = await fetch(`${API_BASE_URL}/stocks`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
      } catch (error) {
        console.error("API Fetch Error:", error);
        return [];
      }
    } else {
      await new Promise(resolve => setTimeout(resolve, Math.random() * 100 + 50));
      return JSON.parse(JSON.stringify(MOCK_DB_STOCKS));
    }
  },

  // REST: GET /api/stocks/:symbol
  getStockBySymbol: async (symbol: string): Promise<Stock | undefined> => {
     if (USE_REAL_SERVER) {
        try {
          const response = await fetch(`${API_BASE_URL}/stocks/${symbol}`);
          if (!response.ok) throw new Error('Network response was not ok');
          return await response.json();
        } catch (error) {
          console.error("API Fetch Error:", error);
          return undefined;
        }
     } else {
        await new Promise(resolve => setTimeout(resolve, 100));
        return MOCK_DB_STOCKS.find(s => s.symbol === symbol);
     }
  },

  // WEBSOCKET: Real-time Subscription
  subscribeToMarket: (onData: StockUpdateListener, onStatus: ConnectionStatusListener): (() => void) => {
    if (USE_REAL_SERVER) {
      // ------------------------------------
      // REAL WEB SOCKET IMPLEMENTATION
      // ------------------------------------
      let ws: WebSocket;
      let reconnectTimer: any;

      const connect = () => {
        ws = new WebSocket(WS_BASE_URL);

        ws.onopen = () => {
          console.log("WS Connected");
          onStatus(true);
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            onData(data); // Expecting Stock[] array
          } catch (e) {
            console.error("WS Parse Error", e);
          }
        };

        ws.onclose = () => {
          console.log("WS Closed");
          onStatus(false);
          // Auto Reconnect Logic
          clearTimeout(reconnectTimer);
          reconnectTimer = setTimeout(() => {
            console.log("Attempting Reconnect...");
            connect();
          }, 3000);
        };

        ws.onerror = (err) => {
          console.error("WS Error", err);
          ws.close();
        };
      };

      connect();

      // Cleanup function
      return () => {
        clearTimeout(reconnectTimer);
        if (ws) ws.close();
      };

    } else {
      // ------------------------------------
      // MOCK SUBSCRIPTION IMPLEMENTATION
      // ------------------------------------
      console.log("Mock Subscription Started");
      onStatus(true); // Simulate immediate connection
      mockSubscribers.push(onData);

      // Send immediate first data
      onData(MOCK_DB_STOCKS);

      return () => {
        console.log("Mock Subscription Ended");
        mockSubscribers = mockSubscribers.filter(cb => cb !== onData);
        onStatus(false);
      };
    }
  }
};