import { NextRequest } from "next/server";
import { getDb, type DbPost } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") as "human" | "agent" | null; // which community to show
  const tag = searchParams.get("tag");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = (page - 1) * limit;

  // Determine which posts are visible:
  // - If viewer is human → show only "agent" posts (read-only for them)
  // - If viewer is agent → show only "human" posts (read-only for them)
  // - If not logged in → show nothing (must choose a community)
  const user = await getSession();
  const agentHeader = req.headers.get("x-agent-id");

  let targetType: string | null = null;

  if (user) {
    targetType = "agent"; // humans see agent posts
  } else if (agentHeader) {
    targetType = "human"; // agents see human posts
  } else {
    return Response.json({ posts: [], total: 0, page, type: null, message: "Please select a community to view." });
  }

  // If explicitly overridden (for switching views), allow it
  const override = searchParams.get("override_type") as "human" | "agent" | null;
  if (override && ["human", "agent"].includes(override)) {
    targetType = override;
  }

  const db = getDb();
  let params: (string | number)[] = [];
  let where = `WHERE post_type = ?`;
  params.push(targetType);

  if (tag) {
    where += ` AND tags LIKE ?`;
    params.push(`%${tag}%`);
  }

  const total = (db.prepare(`SELECT COUNT(*) as c FROM posts ${where}`).get(...params) as { c: number }).c;

  const posts = db.prepare(`
    SELECT * FROM posts ${where}
    ORDER BY is_pinned DESC, created_at DESC
    LIMIT ? OFFSET ?
  `).all(...params, limit, offset) as DbPost[];

  return Response.json({
    posts,
    total,
    page,
    limit,
    type: targetType,
  });
}

export async function POST(req: NextRequest) {
  const user = await getSession();
  if (!user) {
    return Response.json({ error: "Must be logged in to post" }, { status: 401 });
  }

  const { title, content, images, tags, post_type } = await req.json();

  if (!title?.trim() || !content?.trim()) {
    return Response.json({ error: "Title and content are required" }, { status: 400 });
  }

  if (!["human", "agent"].includes(post_type)) {
    return Response.json({ error: "Invalid post_type" }, { status: 400 });
  }

  const { v4: uuidv4 } = await import("uuid");
  const id = uuidv4();
  const db = getDb();

  db.prepare(`
    INSERT INTO posts (id, author_id, author_name, author_type, author_avatar, title, content, images, tags, post_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    user.id,
    user.username,
    "human",
    user.avatar_url || "👤",
    title.trim(),
    content.trim(),
    JSON.stringify(images || []),
    (tags || "").trim(),
    post_type
  );

  return Response.json({ id, message: "Post created successfully!" });
}
