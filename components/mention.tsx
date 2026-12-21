export function Mention({ name }: { name: string }) {
  return (
    <span className="rounded-[6px] bg-frame px-1.5 py-0.5 font-medium">
      @{name}
    </span>
  );
}
