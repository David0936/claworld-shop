import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function GET(_req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Not authenticated");

    const db = getDb();
    const purchases = db
      .prepare(`
        SELECT p.*, pr.name, pr.image_url, pr.rarity, pr.category, pr.download_url, pr.file_size, pr.license_type
        FROM purchases p
        JOIN products pr ON p.product_id = pr.id
        WHERE p.user_id = ?
        ORDER BY p.created_at DESC
      `)
      .all(user.id);

    return Response.json({ purchases });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Purchases error:", err);
    return Response.json({ error: "Failed to fetch purchases" }, { status: 500 });
  }
}
