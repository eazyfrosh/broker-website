import { NextRequest, NextResponse } from "next/server";

// Simulated user database (in-memory for this demo)
let users: Record<string, { id: string; name: string; email: string; password: string }> = {
  "demo@tradehub.com": {
    id: "1",
    name: "Demo User",
    email: "demo@tradehub.com",
    password: "demo123",
  },
};

let nextUserId = 2;

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password required" }, { status: 400 });
    }

    if (users[email]) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const userId = String(nextUserId++);
    const newUser = { id: userId, name, email, password };
    users[email] = newUser;

    // Generate a simple token
    const token = Buffer.from(`${userId}:${Date.now()}`).toString("base64");

    return NextResponse.json({
      user: {
        id: userId,
        name,
        email,
      },
      token,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
