import { NextRequest } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "@/lib/db";
import {
  hashPassword,
  createSession,
  setSessionCookie,
  getUserByEmail,
} from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(req: NextRequest) {
  try {
    const { email, username, password } = await req.json();

    if (!email || !username || !password) {
      throw new ApiError(400, "All fields are required");
    }
    if (password.length < 6) {
      throw new ApiError(400, "Password must be at least 6 characters", "password");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ApiError(400, "Invalid email address", "email");
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      throw new ApiError(409, "Email already registered", "email");
    }

    const password_hash = await hashPassword(password);
    const id = uuidv4();
    const db = getDb();
    db.prepare(
      "INSERT INTO users (id, email, password_hash, username) VALUES (?, ?, ?, ?)"
    ).run(id, email.toLowerCase().trim(), password_hash, username.trim());

    const token = await createSession({ id, email, username });
    await setSessionCookie(token);

    return Response.json({
      user: { id, email, username },
      message: "Account created successfully",
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message, field: err.field }, { status: err.statusCode });
    }
    console.error("Register error:", err);
    return Response.json({ error: "Registration failed" }, { status: 500 });
  }
}
