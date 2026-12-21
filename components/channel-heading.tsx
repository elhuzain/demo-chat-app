type ChannelHeadingProps = { name: string; topic?: string };

export function ChannelHeading({ name, topic }: ChannelHeadingProps) {
  return (
    <div className="flex min-w-0 items-baseline gap-3">
      <h2 className="type-h3 whitespace-nowrap">
        <span className="text-ink-muted"># </span>
        {name}
      </h2>
      {topic && (
        <p className="type-caption truncate text-ink-soft">{topic}</p>
      )}
    </div>
  );
}
