import type { ComponentProps } from "react";
import { MentionList } from "../list/mention-list";

/** Floating member picker, opened by typing @ in the composer. */
export function MentionMenu(props: ComponentProps<typeof MentionList>) {
  return (
    <div className="w-80 max-w-full rounded-md border border-line bg-paper p-2 shadow-soft">
      <p className="type-label px-2 pt-1.5 pb-2.5">
        {props.query ? `Members matching “${props.query}”` : "Members"}
      </p>
      <MentionList {...props} />
      <p className="mt-2 border-t border-line px-2 pt-2 pb-1 text-xs text-ink-muted">
        ↑ ↓ to move · ↵ to pick · esc to close
      </p>
    </div>
  );
}
