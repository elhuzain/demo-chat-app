import { useState } from "react";
import { createMessage, type MessageRow, type NewMessage } from "@/lib/supabase";
import type { OutgoingMessage } from "@/lib/to-chat-messages";

/** This tab's messages that the database hasn't confirmed, by id. */
export function useOutbox(onSaved: (message: MessageRow) => void) {
  const [outbox, setOutbox] = useState<Record<string, OutgoingMessage>>({});

  async function send(message: NewMessage) {
    const outgoing = { message, sentAt: new Date().toISOString() };
    setOutbox((current) => ({
      ...current,
      [message.id]: { ...outgoing, status: "sending" },
    }));
    try {
      const saved = await createMessage(message);
      onSaved(saved);
      setOutbox((current) => {
        const rest = { ...current };
        delete rest[saved.id];
        return rest;
      });
    } catch (error) {
      console.error("Could not send the message:", error);
      setOutbox((current) => ({
        ...current,
        [message.id]: { ...outgoing, status: "failed" },
      }));
    }
  }

  function retry(id: string) {
    const outgoing = outbox[id];
    if (outgoing?.status === "failed") void send(outgoing.message);
  }

  return { outbox, send, retry };
}
