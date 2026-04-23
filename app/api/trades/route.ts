import { NextRequest, NextResponse } from "next/server";

// Simulated trades data
const tradesData: Record<string, any[]> = {
  "1": [
    {
      id: "T001",
      symbol: "AAPL",
      type: "BUY",
      quantity: 10,
      entryPrice: 180.5,
      currentPrice: 185.2,
      profit: 470,
      profitPercent: 2.6,
      date: "2026-04-20T10:30:00Z",
      status: "OPEN",
    },
    {
      id: "T002",
      symbol: "GOOGL",
      type: "SELL",
      quantity: 5,
      entryPrice: 140.0,
      currentPrice: 138.5,
      profit: 75,
      profitPercent: 1.07,
      date: "2026-04-20T09:15:00Z",
      status: "OPEN",
    },
    {
      id: "T003",
      symbol: "MSFT",
      type: "BUY",
      quantity: 8,
      entryPrice: 420.0,
      currentPrice: 425.5,
      profit: 440,
      profitPercent: 1.31,
      date: "2026-04-20T08:45:00Z",
      status: "OPEN",
    },
    {
      id: "T004",
      symbol: "TSLA",
      type: "BUY",
      quantity: 3,
      entryPrice: 250.0,
      currentPrice: 245.0,
      profit: -150,
      profitPercent: -2.0,
      date: "2026-04-19T14:20:00Z",
      status: "CLOSED",
    },
    {
      id: "T005",
      symbol: "AMZN",
      type: "BUY",
      quantity: 2,
      entryPrice: 180.0,
      currentPrice: 188.5,
      profit: 170,
      profitPercent: 4.72,
      date: "2026-04-19T11:00:00Z",
      status: "CLOSED",
    },
    {
      id: "T006",
      symbol: "META",
      type: "SELL",
      quantity: 4,
      entryPrice: 500.0,
      currentPrice: 495.0,
      profit: 200,
      profitPercent: 1.0,
      date: "2026-04-18T16:30:00Z",
      status: "CLOSED",
    },
  ],
};

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Decode token to get user ID
    const decoded = Buffer.from(token, "base64").toString();
    const userId = decoded.split(":")[0];

    const trades = tradesData[userId] || [];

    return NextResponse.json({ trades });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = Buffer.from(token, "base64").toString();
    const userId = decoded.split(":")[0];

    const { symbol, type, quantity, entryPrice } = await request.json();

    if (!symbol || !type || !quantity || !entryPrice) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newTrade = {
      id: `T${Date.now()}`,
      symbol,
      type,
      quantity,
      entryPrice,
      currentPrice: entryPrice,
      profit: 0,
      profitPercent: 0,
      date: new Date().toISOString(),
      status: "OPEN",
    };

    if (!tradesData[userId]) {
      tradesData[userId] = [];
    }

    tradesData[userId].unshift(newTrade);

    return NextResponse.json({ trade: newTrade });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
