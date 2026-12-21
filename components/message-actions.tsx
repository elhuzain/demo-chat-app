/** Floating menu shown on a hovered or focused message. */
export function MessageActions({ onReply }: { onReply?: () => void }) {
  return (
    <div className="rounded-sm border border-line bg-paper p-1 shadow-soft">
      <button
        type="button"
        onClick={onReply}
        className="flex h-[30px] cursor-pointer items-center rounded-[6px] px-2.5 text-caption hover:bg-frame focus-visible:bg-frame"
      >
        Reply in thread
      </button>
    </div>
  );
}
