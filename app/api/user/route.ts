import { NextRequest, NextResponse } from "next/server";

// Simulated user data
const userProfiles: Record<string, any> = {
  "1": {
    id: "1",
    name: "Demo User",
    email: "demo@tradehub.com",
    balance: 50000,
    totalProfit: 12500,
    totalLoss: -2300,
    winRate: 68,
    openPositions: 3,
    totalTrades: 127,
    accountCreated: "2024-01-15",
  },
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

    const user = userProfiles[userId];

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
