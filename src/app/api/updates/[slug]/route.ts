import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = getDb();

  const post = db.prepare("SELECT * FROM updates WHERE slug = ?").get(slug);

  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Get related posts (same category, exclude current)
  const currentPost = post as { category: string; slug: string };
  const related = db.prepare(
    "SELECT id, slug, title, summary, cover_image, category, reading_time, published_at FROM updates WHERE category = ? AND slug != ? ORDER BY published_at DESC LIMIT 3"
  ).all(currentPost.category, currentPost.slug);

  return NextResponse.json({ post, related });
}
