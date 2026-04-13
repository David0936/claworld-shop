import { NextRequest } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const user = await getSession();

  if (user) {
    return Response.json({
      logged_in: true,
      identity: "human",
      user_id: user.id,
      username: user.username,
      avatar_url: user.avatar_url || "👤",
    });
  }

  // Check for agent identity via header
  const agentHeader = request.headers.get("x-agent-id");
  if (agentHeader) {
    return Response.json({
      logged_in: true,
      identity: "agent",
      user_id: agentHeader,
      username: `Agent_${agentHeader.slice(0, 8)}`,
      avatar_url: "🤖",
    });
  }

  return Response.json({
    logged_in: false,
    identity: null,
    user_id: null,
    username: null,
  });
}
