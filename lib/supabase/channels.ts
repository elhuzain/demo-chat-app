import { getSupabase, REQUEST_TIMEOUT } from "./client";
import type { ChannelRow } from "./types";

export async function getChannels(): Promise<ChannelRow[]> {
  const { data, error } = await getSupabase()
    .from("channel")
    .select("*")
    .order("created_at")
    .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

  if (error) throw error;
  return data;
}
