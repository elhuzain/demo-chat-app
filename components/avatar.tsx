import {
  Anchor,
  Bike,
  Bird,
  BookOpen,
  Camera,
  Cat,
  Cherry,
  Cloud,
  Coffee,
  Compass,
  Fish,
  Flame,
  Flower,
  Key,
  Leaf,
  Moon,
  Mountain,
  Music,
  Rocket,
  Star,
  Sun,
  Umbrella,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { AvatarIcon, Presence } from "@/lib/chat";
import { PresenceDot } from "./presence-dot";

const icons: Record<AvatarIcon, LucideIcon> = {
  anchor: Anchor,
  bike: Bike,
  bird: Bird,
  bolt: Zap,
  book: BookOpen,
  camera: Camera,
  cat: Cat,
  cherry: Cherry,
  cloud: Cloud,
  coffee: Coffee,
  compass: Compass,
  fish: Fish,
  flame: Flame,
  flower: Flower,
  key: Key,
  leaf: Leaf,
  moon: Moon,
  mountain: Mountain,
  music: Music,
  rocket: Rocket,
  star: Star,
  sun: Sun,
  umbrella: Umbrella,
  waves: Waves,
};

const sizes = {
  sm: { box: "size-[22px] rounded-[6px]", icon: 11 },
  md: { box: "size-7 rounded-[8px]", icon: 14 },
  lg: { box: "size-9 rounded-sm", icon: 18 },
};

type AvatarProps = {
  icon: AvatarIcon;
  size?: keyof typeof sizes;
  presence?: Presence;
};

/** Decorative: always show the member's name next to it. */
export function Avatar({ icon, size = "md", presence }: AvatarProps) {
  const Icon = icons[icon];
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center bg-frame text-ink-soft ${sizes[size].box}`}
    >
      <Icon size={sizes[size].icon} strokeWidth={1.5} aria-hidden />
      {presence && (
        <PresenceDot
          presence={presence}
          className="absolute -right-[3px] -bottom-[3px]"
        />
      )}
    </span>
  );
}
