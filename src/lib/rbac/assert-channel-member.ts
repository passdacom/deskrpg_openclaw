import { and, eq } from "drizzle-orm";
import { channelMembers, db } from "@/db";

export async function isChannelMember(userId: string, channelId: string): Promise<boolean> {
  const rows = await db
    .select({ id: channelMembers.id })
    .from(channelMembers)
    .where(and(eq(channelMembers.userId, userId), eq(channelMembers.channelId, channelId)))
    .limit(1);
  return rows.length > 0;
}
