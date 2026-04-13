import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const db = getDb();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = parseInt(searchParams.get("offset") || "0");

  let query = "SELECT * FROM updates WHERE 1=1";
  const params: any[] = [];

  if (category && category !== "all") {
    query += " AND category = ?";
    params.push(category);
  }
  if (featured === "1") {
    query += " AND featured = 1";
  }
  if (search) {
    query += " AND (title LIKE ? OR summary LIKE ? OR tags LIKE ?)";
    const s = `%${search}%`;
    params.push(s, s, s);
  }

  if (featured === "1") {
    query += " ORDER BY featured DESC, published_at DESC";
  } else {
    query += " ORDER BY published_at DESC";
  }

  query += " LIMIT ? OFFSET ?";
  params.push(limit, offset);

  const posts = db.prepare(query).all(...params);

  const total = db.prepare("SELECT COUNT(*) as c FROM updates").get() as { c: number };

  return NextResponse.json({ posts, total: total.c });
}
