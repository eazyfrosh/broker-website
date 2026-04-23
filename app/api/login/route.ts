import { NextRequest, NextResponse } from "next/server";

// Simulated user database
const users: Record<string, { id: string; name: string; email: string; password: string }> = {
  "demo@tradehub.com": {
    id: "1",
    name: "Demo User",
    email: "demo@tradehub.com",
    password: "demo123",
  },
};

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const user = users[email];

    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // Generate a simple token
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64");

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
