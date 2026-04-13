import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Not authenticated");

    const { product_id } = await req.json();

    const db = getDb();
    const purchase = db
      .prepare("SELECT * FROM purchases WHERE user_id = ? AND product_id = ?")
      .get(user.id, product_id);

    if (!purchase) throw new ApiError(403, "You don't own this product");

    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(product_id) as {
      name: string; download_url: string; image_url: string; rarity: string; license_type: string;
    };

    return Response.json({
      message: "Sync confirmed — product is owned",
      product_id,
      name: product?.name,
      download_url: product?.download_url,
      license_type: product?.license_type || 'personal',
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    return Response.json({ error: "Sync failed" }, { status: 500 });
  }
}
