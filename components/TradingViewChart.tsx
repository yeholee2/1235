import React, { useEffect, useRef, memo } from 'react';

interface Props {
  symbol: string;
  theme?: 'light' | 'dark';
}

const TradingViewChart: React.FC<Props> = ({ symbol, theme = 'dark' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Helper to format symbol for TradingView
  // Simple heuristic: If purely numeric, assume KRX (Korean Stock), else NASDAQ/NYSE.
  const getTVSymbol = (sym: string) => {
    // If it contains a colon (e.g. KRX:005930), use as is.
    if (sym.includes(':')) return sym;
    
    // Check if numeric (Korean Stock Code)
    if (/^\d+$/.test(sym)) {
      return `KRX:${sym}`;
    }
    
    // Default to NASDAQ for text symbols (like TSLA, AAPL)
    // You can improve this logic later or store the exact exchange in your data model.
    return `NASDAQ:${sym}`;
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget if any
    containerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": getTVSymbol(symbol),
      "interval": "D",
      "timezone": "Asia/Seoul",
      "theme": theme,
      "style": "1",
      "locale": "en",
      "enable_publishing": false,
      "allow_symbol_change": true,
      "calendar": false,
      "support_host": "https://www.tradingview.com"
    });

    containerRef.current.appendChild(script);
  }, [symbol, theme]);

  return (
    <div className="tradingview-widget-container" style={{ height: '100%', width: '100%' }}>
      <div className="tradingview-widget-container__widget" style={{ height: '100%', width: '100%' }} ref={containerRef}></div>
    </div>
  );
};

export default memo(TradingViewChart);