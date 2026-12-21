type ChannelHeadingProps = { name: string; description?: string };

export function ChannelHeading({ name, description }: ChannelHeadingProps) {
  return (
    <div className="flex min-w-0 items-baseline gap-3">
      <h2 className="type-h3 whitespace-nowrap">
        <span className="text-ink-muted"># </span>
        {name}
      </h2>
      {description && (
        <p className="type-caption truncate text-ink-soft">{description}</p>
      )}
    </div>
  );
}
