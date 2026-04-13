import { NextRequest } from "next/server";
import { getDb, type DbSkin } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDb();
    const skin = db.prepare("SELECT * FROM skins WHERE id = ? AND is_active = 1").get(id) as DbSkin | null;
    if (!skin) {
      return Response.json({ error: "Skin not found" }, { status: 404 });
    }
    return Response.json({ skin });
  } catch (err) {
    console.error("Skin detail error:", err);
    return Response.json({ error: "Failed to fetch skin" }, { status: 500 });
  }
}
