import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Not authenticated");

    const { skin_id } = await req.json();

    const db = getDb();
    const purchase = db
      .prepare("SELECT * FROM purchases WHERE user_id = ? AND skin_id = ?")
      .get(user.id, skin_id);

    if (!purchase) throw new ApiError(403, "You don't own this skin");

    const skin = db.prepare("SELECT * FROM skins WHERE id = ?").get(skin_id) as {
      name: string; download_url: string; image_url: string; rarity: string;
    };

    return Response.json({
      message: "Sync confirmed — skin is owned",
      skin_id,
      name: skin?.name,
      download_url: skin?.download_url,
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    return Response.json({ error: "Sync failed" }, { status: 500 });
  }
}
