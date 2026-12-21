import { useId } from "react";
import { avatarIcons, type AvatarIcon } from "@/lib/chat";
import { AvatarOption } from "../avatar-option";

type AvatarPickerProps = {
  value: AvatarIcon;
  onChange: (icon: AvatarIcon) => void;
};

export function AvatarPicker({ value, onChange }: AvatarPickerProps) {
  const name = useId();
  return (
    <fieldset>
      <legend className="type-caption mb-2 font-medium">Icon</legend>
      <div className="relative -mx-1.5 flex flex-wrap">
        {avatarIcons.map((icon) => (
          <AvatarOption
            key={icon}
            icon={icon}
            name={name}
            checked={icon === value}
            onChange={() => onChange(icon)}
          />
        ))}
      </div>
    </fieldset>
  );
}
