import { and, eq } from "drizzle-orm";
import { channelMembers, db } from "@/db";

// Postgres `invalid_text_representation` — fired when a UUID column receives
// a malformed value. We treat it as "not a member" so the API surface
// returns 403 instead of leaking a 500 with the underlying SQL error.
const PG_INVALID_TEXT_REPRESENTATION = "22P02";

function isInvalidUuidError(err: unknown): boolean {
  if (typeof err !== "object" || err === null) return false;
  const direct = (err as { code?: unknown }).code;
  if (direct === PG_INVALID_TEXT_REPRESENTATION) return true;
  // Drizzle wraps the underlying pg error; the original code lives on `cause`.
  const cause = (err as { cause?: unknown }).cause;
  if (typeof cause === "object" && cause !== null) {
    return (cause as { code?: unknown }).code === PG_INVALID_TEXT_REPRESENTATION;
  }
  return false;
}

export async function isChannelMember(userId: string, channelId: string): Promise<boolean> {
  try {
    const rows = await db
      .select({ id: channelMembers.id })
      .from(channelMembers)
      .where(and(eq(channelMembers.userId, userId), eq(channelMembers.channelId, channelId)))
      .limit(1);
    return rows.length > 0;
  } catch (err) {
    if (isInvalidUuidError(err)) return false;
    throw err;
  }
}
