export function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      tabIndex={0}
      className="overflow-x-auto rounded-md bg-frame p-4 font-mono text-caption"
    >
      <code>{code}</code>
    </pre>
  );
}
