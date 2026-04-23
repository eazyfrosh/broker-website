"use client";

export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Chart from "@/components/Chart";
import Ticker from "@/components/Ticker";
import { Send, TrendingUp, TrendingDown } from "lucide-react";

interface Trade {
  id: string;
  symbol: string;
  type: string;
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  profit: number;
  profitPercent: number;
  date: string;
  status: string;
}

export default function TradePage() {
  const router = useRouter();
  const [symbol, setSymbol] = useState("AAPL");
  const [type, setType] = useState("BUY");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(185.2);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!user || !token) {
      router.push("/login");
      return;
    }

    // Fetch trades
    const fetchTrades = async () => {
      try {
        const res = await fetch("/api/trades", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch trades");
        }

        const data = await res.json();
        setTrades(data.trades);
      } catch (error) {
        console.error("Error fetching trades:", error);
      }
    };

    fetchTrades();
  }, [router]);

  const handleTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/trades", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          symbol,
          type,
          quantity: parseInt(quantity.toString()),
          entryPrice: parseFloat(price.toString()),
        }),
      });

      if (!res.ok) {
        throw new Error("Trade failed");
      }

      const data = await res.json();
      setTrades([data.trade, ...trades]);
      setMessage(`✓ ${type} order for ${quantity} ${symbol} executed successfully!`);
      setQuantity(1);

      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("✗ Trade execution failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout currentPage="trade">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Trading Panel */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Price Chart</h2>
            <Chart />
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Live Ticker</h2>
            <Ticker />
          </div>
        </div>

        {/* Order Form */}
        <div>
          <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Place Order</h2>

            {message && (
              <div
                className={`mb-4 p-3 rounded-lg text-sm font-medium ${
                  message.startsWith("✓")
                    ? "bg-green-400/20 text-green-400 border border-green-400/30"
                    : "bg-red-400/20 text-red-400 border border-red-400/30"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleTrade} className="space-y-4">
              {/* Symbol */}
              <div>
                <label className="block text-sm font-medium mb-2">Symbol</label>
                <select
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition"
                >
                  <option>AAPL</option>
                  <option>GOOGL</option>
                  <option>MSFT</option>
                  <option>TSLA</option>
                  <option>AMZN</option>
                  <option>META</option>
                </select>
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium mb-2">Order Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType("BUY")}
                    className={`py-2 rounded-lg font-medium transition ${
                      type === "BUY"
                        ? "bg-green-400/20 text-green-400 border border-green-400/30"
                        : "bg-muted border border-border hover:border-primary"
                    }`}
                  >
                    BUY
                  </button>
                  <button
                    type="button"
                    onClick={() => setType("SELL")}
                    className={`py-2 rounded-lg font-medium transition ${
                      type === "SELL"
                        ? "bg-red-400/20 text-red-400 border border-red-400/30"
                        : "bg-muted border border-border hover:border-primary"
                    }`}
                  >
                    SELL
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium mb-2">Entry Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(parseFloat(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition"
                />
              </div>

              {/* Total */}
              <div className="bg-muted/30 rounded-lg p-3 border border-border">
                <div className="text-sm text-muted-foreground mb-1">Total Value</div>
                <div className="text-2xl font-bold">
                  ${(quantity * price).toFixed(2)}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                  type === "BUY"
                    ? "bg-green-400/20 text-green-400 border border-green-400/30 hover:bg-green-400/30"
                    : "bg-red-400/20 text-red-400 border border-red-400/30 hover:bg-red-400/30"
                } disabled:opacity-50`}
              >
                <Send className="w-4 h-4" />
                {loading ? "Executing..." : `${type} Order`}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/30 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Symbol</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Quantity</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Entry Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Current Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">P&L</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {trades.slice(0, 10).map((trade) => (
                  <tr key={trade.id} className="border-b border-border hover:bg-muted/30 transition">
                    <td className="px-6 py-4 font-semibold">{trade.symbol}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          trade.type === "BUY"
                            ? "bg-green-400/20 text-green-400"
                            : "bg-red-400/20 text-red-400"
                        }`}
                      >
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">{trade.quantity}</td>
                    <td className="px-6 py-4">${trade.entryPrice.toFixed(2)}</td>
                    <td className="px-6 py-4">${trade.currentPrice.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <div
                        className={`flex items-center gap-1 ${
                          trade.profit >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {trade.profit >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        ${Math.abs(trade.profit).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          trade.status === "OPEN"
                            ? "bg-accent/20 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {trade.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
