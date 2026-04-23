"use client";

export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import Chart from "@/components/Chart";
import Ticker from "@/components/Ticker";
import { TrendingUp, TrendingDown, DollarSign, Target, Zap } from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  balance: number;
  totalProfit: number;
  totalLoss: number;
  winRate: number;
  openPositions: number;
  totalTrades: number;
  accountCreated: string;
}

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

export default function DashboardPage() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!user || !token) {
      router.push("/login");
      return;
    }

    // Fetch user data
    const fetchUserData = async () => {
      try {
        const res = await fetch("/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch user data");
        }

        const data = await res.json();
        setUserData(data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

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
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
    fetchTrades();
  }, [router]);

  if (loading) {
    return (
      <DashboardLayout currentPage="dashboard">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout currentPage="dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Account Balance</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-bold">${userData?.balance.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-2">Available for trading</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Total Profit</span>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">
            ${userData?.totalProfit.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-2">Realized gains</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Win Rate</span>
            <Target className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold">{userData?.winRate}%</div>
          <p className="text-xs text-muted-foreground mt-2">Success rate</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Open Positions</span>
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold">{userData?.openPositions}</div>
          <p className="text-xs text-muted-foreground mt-2">Active trades</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Price Chart</h2>
        <Chart />
      </div>

      {/* Ticker Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Live Ticker</h2>
        <Ticker />
      </div>

      {/* Recent Trades */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Trades</h2>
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
                  <th className="px-6 py-3 text-left text-sm font-semibold">Profit/Loss</th>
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
                        ${Math.abs(trade.profit).toFixed(2)} ({trade.profitPercent}%)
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
