"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import type { Member } from "@/lib/chat";
import { Button } from "../button";
import { Markdown } from "../list/markdown";
import { SegmentedControl } from "../list/segmented-control";
import { Frame } from "./frame";
import { MentionMenu } from "./mention-menu";

const modes = ["Write", "Preview"] as const;

type ComposerProps = {
  members: Member[];
  initialDraft?: string;
  onSend?: (text: string) => void;
};

export function Composer({ members, initialDraft = "", onSend }: ComposerProps) {
  const menuId = useId();
  const textarea = useRef<HTMLTextAreaElement>(null);
  const [mode, setMode] = useState<(typeof modes)[number]>("Write");
  const [draft, setDraft] = useState(initialDraft);
  const [caret, setCaret] = useState(initialDraft.length);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  // The @word that ends at the caret, if there is one
  const query = /(?:^|\s)@([\p{L}\p{M}\p{N}_]*)$/u.exec(draft.slice(0, caret))?.[1];
  const matches =
    query === undefined
      ? []
      : members
          .filter((m) => m.name.toLowerCase().startsWith(query.toLowerCase()))
          // Closest match first; equal lengths keep their order
          .sort((a, b) => (query ? a.name.length - b.name.length : 0));
  const menuOpen = mode === "Write" && !dismissed && matches.length > 0;

  function update(text: string, position: number) {
    setDraft(text);
    setCaret(position);
    setActiveIndex(0);
    setDismissed(false);
  }

  function pick(member: Member) {
    const start = caret - (query?.length ?? 0);
    const before = `${draft.slice(0, start)}${member.name} `;
    // Render first: the caret can only move once the new text is in place
    flushSync(() =>
      update(before + draft.slice(caret).trimStart(), before.length),
    );
    textarea.current?.focus();
    textarea.current?.setSelectionRange(before.length, before.length);
  }

  function send() {
    const text = draft.trim();
    if (!text) return;
    onSend?.(text);
    update("", 0);
    setMode("Write");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) return;
    if (menuOpen) {
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (step) {
        event.preventDefault();
        setActiveIndex((activeIndex + step + matches.length) % matches.length);
        return;
      }
      if ((event.key === "Enter" && !event.shiftKey) || event.key === "Tab") {
        event.preventDefault();
        pick(matches[activeIndex]);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        setDismissed(true);
        return;
      }
    }
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  }

  return (
    <div className="relative">
      {menuOpen && (
        <div className="absolute bottom-full left-6 z-10 mb-2 max-w-[calc(100%-48px)]">
          <MentionMenu
            id={menuId}
            members={matches}
            query={query ?? ""}
            activeIndex={activeIndex}
            onPick={pick}
          />
        </div>
      )}
      <Frame className="has-[textarea:focus-visible]:ring-1 has-[textarea:focus-visible]:ring-ink-muted">
        <div className="flex flex-col gap-2 p-3">
          <div className="flex items-center justify-between gap-4">
            <SegmentedControl
              label="Composer mode"
              options={modes}
              value={mode}
              onChange={setMode}
            />
            <span className="text-xs text-ink-muted">Markdown supported</span>
          </div>
          {mode === "Write" ? (
            <textarea
              ref={textarea}
              rows={2}
              maxLength={4000}
              value={draft}
              aria-label="Message"
              aria-autocomplete="list"
              aria-controls={menuOpen ? menuId : undefined}
              aria-activedescendant={
                menuOpen ? `${menuId}-${matches[activeIndex].id}` : undefined
              }
              placeholder="Write a message"
              onChange={(event) =>
                update(event.target.value, event.target.selectionStart)
              }
              onSelect={(event) => {
                const position = event.currentTarget.selectionStart;
                if (position === caret) return;
                setCaret(position);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              className="type-body block field-sizing-content max-h-48 min-h-[60px] w-full resize-none px-1 py-1 outline-none placeholder:text-ink-muted"
            />
          ) : (
            <div className="max-h-48 min-h-[60px] overflow-y-auto px-1 py-1">
              {draft.trim() ? (
                <Markdown source={draft} names={members.map((m) => m.name)} />
              ) : (
                <p className="type-body text-ink-muted">Nothing to preview</p>
              )}
            </div>
          )}
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs text-ink-muted">
              **bold** _italic_ `code` @mention
            </p>
            <Button variant="primary" onClick={send} disabled={!draft.trim()}>
              Send <span aria-hidden>↵</span>
            </Button>
          </div>
        </div>
      </Frame>
    </div>
  );
}
