import type { ComponentProps } from "react";
import type { AvatarIcon } from "@/lib/chat";
import { Avatar } from "./avatar";

type AvatarOptionProps = Omit<ComponentProps<"input">, "type"> & {
  icon: AvatarIcon;
};

/** A radio button drawn as an avatar. */
export function AvatarOption({ icon, ...props }: AvatarOptionProps) {
  return (
    <label className="flex cursor-pointer rounded-md border border-transparent p-[5px] transition-colors hover:border-line-strong has-checked:border-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
      <input
        type="radio"
        value={icon}
        aria-label={icon}
        className="sr-only"
        {...props}
      />
      <Avatar icon={icon} size="lg" />
    </label>
  );
}
