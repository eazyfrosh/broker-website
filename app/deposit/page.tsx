"use client";

export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { CreditCard, Wallet, Send } from "lucide-react";

export default function DepositPage() {
  const router = useRouter();
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Simulate deposit processing
    setTimeout(() => {
      setMessage(`✓ Deposit of $${amount.toLocaleString()} via ${method === "card" ? "Credit Card" : "Bank Transfer"} initiated!`);
      setLoading(false);
      setAmount(1000);
    }, 2000);
  };

  return (
    <DashboardLayout currentPage="deposit">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-2">Deposit Funds</h2>
          <p className="text-muted-foreground mb-8">Add funds to your trading account</p>

          {message && (
            <div className="mb-6 p-4 bg-green-400/20 border border-green-400/30 rounded-lg text-green-400 text-sm font-medium">
              {message}
            </div>
          )}

          <form onSubmit={handleDeposit} className="space-y-6">
            {/* Deposit Amount */}
            <div>
              <label className="block text-sm font-medium mb-2">Deposit Amount (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-muted-foreground">$</span>
                <input
                  type="number"
                  min="100"
                  step="100"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition text-lg"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Minimum deposit: $100</p>
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <label className="block text-sm font-medium mb-3">Quick Select</label>
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 5000, 10000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={`py-2 rounded-lg font-medium transition ${
                      amount === preset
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
              <label className="block text-sm font-medium mb-3">Payment Method</label>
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
                    <div className="text-xs text-muted-foreground">Visa, Mastercard</div>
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
                    <div className="text-xs text-muted-foreground">ACH, Wire</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Fee Information */}
            <div className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Deposit Amount</span>
                <span className="font-medium">${amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Processing Fee</span>
                <span className="font-medium text-accent">Free</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between">
                <span className="font-medium">Total</span>
                <span className="text-lg font-bold text-primary">${amount.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {loading ? "Processing..." : "Deposit Now"}
            </button>
          </form>
        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Processing Time</h3>
            <p className="text-sm text-muted-foreground">
              Credit card deposits are processed instantly. Bank transfers may take 1-3 business days.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Security</h3>
            <p className="text-sm text-muted-foreground">
              All transactions are encrypted and secured with industry-standard protocols.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
