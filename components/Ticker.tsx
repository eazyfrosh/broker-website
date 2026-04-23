"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

const initialTickers: TickerItem[] = [
  { symbol: "AAPL", price: 185.2, change: 2.5, changePercent: 1.37 },
  { symbol: "GOOGL", price: 138.5, change: -1.5, changePercent: -1.07 },
  { symbol: "MSFT", price: 425.5, change: 5.5, changePercent: 1.31 },
  { symbol: "TSLA", price: 245.0, change: -5.0, changePercent: -2.0 },
  { symbol: "AMZN", price: 188.5, change: 8.5, changePercent: 4.72 },
];

export default function Ticker() {
  const [tickers, setTickers] = useState<TickerItem[]>(initialTickers);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers((prev) =>
        prev.map((ticker) => {
          const change = (Math.random() - 0.5) * 2;
          const newPrice = Math.max(ticker.price + change, 10);
          return {
            ...ticker,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(change.toFixed(2)),
            changePercent: parseFloat(((change / ticker.price) * 100).toFixed(2)),
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-4 overflow-x-auto">
      <div className="flex gap-4 min-w-max">
        {tickers.map((ticker) => (
          <div
            key={ticker.symbol}
            className="flex-shrink-0 p-4 bg-muted/30 border border-border rounded-lg min-w-max"
          >
            <div className="text-sm font-semibold text-muted-foreground">{ticker.symbol}</div>
            <div className="text-2xl font-bold mt-1">${ticker.price.toFixed(2)}</div>
            <div
              className={`flex items-center gap-1 mt-2 text-sm font-medium ${
                ticker.change >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {ticker.change >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {ticker.change >= 0 ? "+" : ""}
              {ticker.changePercent}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
