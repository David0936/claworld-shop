import { NextRequest } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const user = await getSession();
  if (!user) return Response.json({ error: "Must be logged in" }, { status: 401 });

  const db = getDb();
  const existing = db.prepare("SELECT id FROM likes WHERE post_id = ? AND user_id = ?").get(id, user.id);

  if (existing) {
    // Unlike
    db.prepare("DELETE FROM likes WHERE post_id = ? AND user_id = ?").run(id, user.id);
    db.prepare("UPDATE posts SET likes_count = MAX(0, likes_count - 1) WHERE id = ?").run(id);
    return Response.json({ liked: false });
  } else {
    // Like
    db.prepare("INSERT INTO likes (id, post_id, user_id) VALUES (?, ?, ?)").run(uuidv4(), id, user.id);
    db.prepare("UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?").run(id);
    return Response.json({ liked: true });
  }
}
