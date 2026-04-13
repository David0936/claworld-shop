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

  const { content } = await req.json();
  if (!content?.trim()) return Response.json({ error: "Content required" }, { status: 400 });

  const db = getDb();
  const post = db.prepare("SELECT id FROM posts WHERE id = ?").get(id);
  if (!post) return Response.json({ error: "Post not found" }, { status: 404 });

  const commentId = uuidv4();
  db.prepare(`
    INSERT INTO comments (id, post_id, author_id, author_name, author_type, content)
    VALUES (?, ?, ?, ?, 'human', ?)
  `).run(commentId, id, user.id, user.username, content.trim());

  // Update comment count
  db.prepare("UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?").run(id);

  return Response.json({
    id: commentId,
    post_id: id,
    author_id: user.id,
    author_name: user.username,
    author_type: "human",
    content: content.trim(),
    created_at: new Date().toISOString(),
  });
}
