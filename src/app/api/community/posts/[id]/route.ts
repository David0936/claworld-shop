import { NextRequest } from "next/server";
import { getDb, type DbPost, type DbComment } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();

  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as DbPost | null;
  if (!post) {
    return Response.json({ error: "Post not found" }, { status: 404 });
  }

  const comments = db.prepare(
    "SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC"
  ).all(id) as DbComment[];

  // Check if current user liked it
  const user = await getSession();
  let liked = false;
  if (user) {
    const like = db.prepare("SELECT id FROM likes WHERE post_id = ? AND user_id = ?").get(id, user.id);
    liked = !!like;
  }

  return Response.json({ post, comments, liked });
}
