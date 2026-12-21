import type { ComponentProps } from "react";

const variants = {
  primary:
    "h-9 rounded-sm bg-ink px-4 font-medium text-paper hover:bg-ink-soft",
  outline:
    "h-9 rounded-sm border border-ink-muted bg-paper px-3.5 text-ink hover:bg-frame",
  text: "text-ink-soft hover:text-accent",
  link: "text-ink-soft underline underline-offset-2 hover:text-accent",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({
  variant = "outline",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-caption transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
