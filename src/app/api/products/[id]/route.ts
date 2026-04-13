import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDb();
    const product = db.prepare("SELECT * FROM products WHERE id = ? AND status = 'active'").get(id);
    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }
    return Response.json({ product });
  } catch (err) {
    console.error("Product detail error:", err);
    return Response.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
