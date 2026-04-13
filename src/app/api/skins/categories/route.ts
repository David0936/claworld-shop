import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(_req: NextRequest) {
  try {
    const db = getDb();
    const categories = db
      .prepare("SELECT DISTINCT category FROM skins WHERE is_active = 1 ORDER BY category")
      .all() as { category: string }[];
    return Response.json({ categories: categories.map((c) => c.category) });
  } catch (err) {
    console.error("Categories error:", err);
    return Response.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
