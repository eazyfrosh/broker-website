"use client";

export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { CreditCard, Wallet, Send } from "lucide-react";

export default function WithdrawPage() {
  const router = useRouter();
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const balance = 50000;

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();

    if (amount > balance) {
      setMessage("✗ Withdrawal amount exceeds available balance");
      return;
    }

    setLoading(true);
    setMessage("");

    // Simulate withdrawal processing
    setTimeout(() => {
      setMessage(`✓ Withdrawal of $${amount.toLocaleString()} via ${method === "card" ? "Credit Card" : "Bank Transfer"} initiated!`);
      setLoading(false);
      setAmount(1000);
    }, 2000);
  };

  return (
    <DashboardLayout currentPage="withdraw">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-2">Withdraw Funds</h2>
          <p className="text-muted-foreground mb-8">Withdraw your trading profits</p>

          {message && (
            <div
              className={`mb-6 p-4 rounded-lg text-sm font-medium ${
                message.startsWith("✓")
                  ? "bg-green-400/20 text-green-400 border border-green-400/30"
                  : "bg-red-400/20 text-red-400 border border-red-400/30"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleWithdraw} className="space-y-6">
            {/* Available Balance */}
            <div className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="text-sm text-muted-foreground mb-1">Available Balance</div>
              <div className="text-3xl font-bold text-accent">${balance.toLocaleString()}</div>
            </div>

            {/* Withdrawal Amount */}
            <div>
              <label className="block text-sm font-medium mb-2">Withdrawal Amount (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-muted-foreground">$</span>
                <input
                  type="number"
                  min="100"
                  max={balance}
                  step="100"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition text-lg"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Minimum withdrawal: $100</p>
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <label className="block text-sm font-medium mb-3">Quick Select</label>
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 5000, 10000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(Math.min(preset, balance))}
                    disabled={preset > balance}
                    className={`py-2 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${
                      amount === Math.min(preset, balance)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted border border-border hover:border-primary"
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium mb-3">Withdrawal Method</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setMethod("card")}
                  className={`p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                    method === "card"
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Credit Card</div>
                    <div className="text-xs text-muted-foreground">1-2 days</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod("bank")}
                  className={`p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                    method === "bank"
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <Wallet className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Bank Transfer</div>
                    <div className="text-xs text-muted-foreground">2-3 days</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Fee Information */}
            <div className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Withdrawal Amount</span>
                <span className="font-medium">${amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Processing Fee</span>
                <span className="font-medium text-accent">Free</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between">
                <span className="font-medium">You Will Receive</span>
                <span className="text-lg font-bold text-green-400">${amount.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || amount > balance}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {loading ? "Processing..." : "Withdraw Now"}
            </button>
          </form>
        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Processing Time</h3>
            <p className="text-sm text-muted-foreground">
              Credit card withdrawals: 1-2 business days. Bank transfers: 2-3 business days.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Withdrawal Limits</h3>
            <p className="text-sm text-muted-foreground">
              Minimum: $100. Maximum: Your available balance. No daily limits.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
