import { NextRequest } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const user = await getSession();
    if (!user) throw new ApiError(401, "Please login first");

    const { productId } = await params;
    const db = getDb();

    const product = db.prepare("SELECT * FROM products WHERE id = ? AND status = 'active'").get(productId);
    if (!product) throw new ApiError(404, "Product not found");

    const existing = db
      .prepare("SELECT id FROM purchases WHERE user_id = ? AND product_id = ?")
      .get(user.id, productId);
    if (existing) throw new ApiError(409, "You already own this product");

    const purchaseId = uuidv4();
    const prodTyped = product as { price: number; name: string; license_type: string };
    db.prepare(
      "INSERT INTO purchases (id, user_id, product_id, amount, license_type) VALUES (?, ?, ?, ?, ?)"
    ).run(purchaseId, user.id, productId, prodTyped.price, prodTyped.license_type || 'personal');

    // Also add to user_assets
    const assetId = uuidv4();
    const productTyped2 = product as { name: string; category: string; download_url: string };
    db.prepare(
      "INSERT INTO user_assets (id, user_id, product_id, source_type, source_id, asset_type, download_url) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(assetId, user.id, productId, 'purchase', purchaseId, productTyped2.category, productTyped2.download_url || '');

    return Response.json({
      purchase_id: purchaseId,
      asset_id: assetId,
      product_name: prodTyped.name,
      message: "Purchase successful! Added to your Library.",
    });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json({ error: err.message }, { status: err.statusCode });
    }
    console.error("Purchase error:", err);
    return Response.json({ error: "Purchase failed" }, { status: 500 });
  }
}
