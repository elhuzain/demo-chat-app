import { getSupabase, REQUEST_TIMEOUT } from "./client";
import type { MessageRow, NewMessage } from "./types";

const MESSAGE_LIMIT = 1000;
const UNIQUE_VIOLATION = "23505";

/** The newest messages across all channels, oldest first. */
export async function getMessages(): Promise<MessageRow[]> {
  const { data, error } = await getSupabase()
    .from("message")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(MESSAGE_LIMIT)
    .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

  if (error) throw error;
  return data.reverse();
}

/** Safe to retry with the same id: a message that was already saved is returned. */
export async function createMessage(message: NewMessage): Promise<MessageRow> {
  const { data, error } = await getSupabase()
    .from("message")
    .insert(message)
    .select()
    .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT))
    .single();

  if (error?.code === UNIQUE_VIOLATION) return getMessage(message.id);
  if (error) throw error;
  return data;
}

async function getMessage(id: string): Promise<MessageRow> {
  const { data, error } = await getSupabase()
    .from("message")
    .select("*")
    .eq("id", id)
    .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT))
    .single();

  if (error) throw error;
  return data;
}
