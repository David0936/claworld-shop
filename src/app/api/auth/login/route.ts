import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import {
  verifyPassword,
  createSession,
  setSessionCookie,
  getUserByEmail,
} from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      throw new ApiError(400, "Email and password are required");
    }

    const user = await getUserByEmail(email.toLowerCase().trim());
    if (!user) {
      throw new ApiError(401, "Invalid email or password", "email");
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      throw new ApiError(401, "Invalid email or password", "password");
    }

    const token = await createSession({
      id: user.id,
      email: user.email,
      username: user.username,
      avatar_url: user.avatar_url,
    });
    await setSessionCookie(token);

    return Response.json({
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        avatar_url: user.avatar_url,
      },
      message: "Welcome back!",
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message, field: err.field }, { status: err.statusCode });
    }
    console.error("Login error:", err);
    return Response.json({ error: "Login failed" }, { status: 500 });
  }
}
