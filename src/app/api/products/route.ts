import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = getDb();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const rarity = searchParams.get("rarity");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "newest";

    let query = "SELECT * FROM products WHERE status = 'active'";
    const params: string[] = [];

    if (category && category !== "All") {
      query += " AND category = ?";
      params.push(category);
    }
    if (rarity) {
      query += " AND rarity = ?";
      params.push(rarity);
    }
    if (search) {
      query += " AND (name LIKE ? OR description LIKE ? OR tags LIKE ?)";
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    if (sort === "price_asc") query += " ORDER BY price ASC";
    else if (sort === "price_desc") query += " ORDER BY price DESC";
    else if (sort === "name") query += " ORDER BY name ASC";
    else if (sort === "is_hot") query += " ORDER BY is_hot DESC, created_at DESC";
    else if (sort === "is_new") query += " ORDER BY is_new DESC, created_at DESC";
    else query += " ORDER BY created_at DESC";

    const products = db.prepare(query).all(...params);
    return Response.json({ products });
  } catch (err) {
    console.error("Products list error:", err);
    return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
