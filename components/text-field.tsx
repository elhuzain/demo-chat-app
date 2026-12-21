import { useId, type ComponentProps } from "react";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  error?: string | null;
};

export function TextField({ label, error, ...props }: TextFieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="type-caption mb-2 block font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="type-body h-11 w-full rounded-sm border border-ink-muted bg-paper px-3 placeholder:text-ink-muted"
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-caption text-ink">
          {error}
        </p>
      )}
    </div>
  );
}
