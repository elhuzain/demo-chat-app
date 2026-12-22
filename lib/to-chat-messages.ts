import {
  avatarIcons,
  type AvatarIcon,
  type ChatMessage,
  type Profile,
  type Thread,
} from "./chat";
import { formatAgo, formatDay, formatTime } from "./format-date";
import type { MessageRow, NewMessage } from "./supabase";

export type OutgoingMessage = {
  message: NewMessage;
  sentAt: string;
  status: "sending" | "failed";
};

/**
 * Top-level messages by channel id, oldest first, with their replies summarised.
 * Unsent messages go last, whatever this computer's clock says.
 */
export function toChatMessages(
  rows: Record<string, MessageRow>,
  outbox: Record<string, OutgoingMessage>,
  now: Date,
): Record<string, ChatMessage[]> {
  const sorted = Object.values(rows).toSorted(
    (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at),
  );

  const replies: Record<string, MessageRow[]> = {};
  for (const row of sorted) {
    if (row.parent_id) (replies[row.parent_id] ??= []).push(row);
  }

  const byChannel: Record<string, ChatMessage[]> = {};
  for (const row of sorted) {
    if (row.parent_id) continue;
    (byChannel[row.channel_id] ??= []).push({
      ...toChatMessage(row, now),
      thread: replies[row.id] && toThread(replies[row.id], now),
    });
  }

  for (const { message, sentAt, status } of Object.values(outbox)) {
    if (message.parent_id || rows[message.id]) continue;
    (byChannel[message.channel_id] ??= []).push({
      ...toChatMessage({ ...message, created_at: sentAt }, now),
      status,
    });
  }
  return byChannel;
}

function toChatMessage(row: MessageRow, now: Date): ChatMessage {
  const date = new Date(row.created_at);
  return {
    id: row.id,
    author: toProfile(row),
    day: formatDay(date, now),
    time: formatTime(date),
    text: row.content,
    mentions: row.mentions,
  };
}

function toThread(replies: MessageRow[], now: Date): Thread {
  const people = new Map(replies.map((row) => [row.user_name, toProfile(row)]));
  const last = replies[replies.length - 1];
  return {
    participants: [...people.values()].slice(0, 3),
    replies: replies.length,
    lastReply: formatAgo(new Date(last.created_at), now),
  };
}

function toProfile({ user_name, user_icon }: MessageRow): Profile {
  const known = (avatarIcons as readonly string[]).includes(user_icon);
  return { name: user_name, icon: known ? (user_icon as AvatarIcon) : "star" };
}
