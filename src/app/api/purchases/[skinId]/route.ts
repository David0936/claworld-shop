import { NextRequest } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ skinId: string }> }
) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Please login first");

    const { skinId } = await params;
    const db = getDb();

    const skin = db.prepare("SELECT * FROM skins WHERE id = ? AND is_active = 1").get(skinId);
    if (!skin) throw new ApiError(404, "Skin not found");

    const existing = db
      .prepare("SELECT id FROM purchases WHERE user_id = ? AND skin_id = ?")
      .get(user.id, skinId);
    if (existing) throw new ApiError(409, "You already own this skin");

    const purchaseId = uuidv4();
    const skinTyped = skin as { price: number };
    db.prepare(
      "INSERT INTO purchases (id, user_id, skin_id, price_paid) VALUES (?, ?, ?, ?)"
    ).run(purchaseId, user.id, skinId, skinTyped.price);

    return Response.json({
      purchase_id: purchaseId,
      message: "Purchase successful! Skin added to your library.",
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Purchase error:", err);
    return Response.json({ error: "Purchase failed" }, { status: 500 });
  }
}
