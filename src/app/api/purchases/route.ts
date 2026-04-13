import { NextRequest } from "next/server";
import { getDb, type DbPurchase, type DbSkin } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function GET(_req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Not authenticated");

    const db = getDb();
    const purchases = db
      .prepare(`
        SELECT p.*, s.name, s.image_url, s.rarity, s.category, s.download_url, s.file_size
        FROM purchases p
        JOIN skins s ON p.skin_id = s.id
        WHERE p.user_id = ?
        ORDER BY p.purchased_at DESC
      `)
      .all(user.id) as (DbPurchase & { name: string; image_url: string; rarity: string; category: string; download_url: string; file_size: number })[];

    return Response.json({ purchases });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Purchases error:", err);
    return Response.json({ error: "Failed to fetch purchases" }, { status: 500 });
  }
}
