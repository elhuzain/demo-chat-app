type SegmentedControlProps<T extends string> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange?: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-sm bg-frame p-[3px]"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange?.(option)}
          className={`h-7 cursor-pointer rounded-[7px] px-3 text-caption transition-colors ${
            option === value
              ? "bg-paper font-medium text-ink"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
