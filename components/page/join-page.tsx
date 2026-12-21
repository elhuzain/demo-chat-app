"use client";

import { useState, type FormEvent } from "react";
import type { AvatarIcon, Profile } from "@/lib/chat";
import { validateName } from "@/lib/session";
import { Button } from "../button";
import { Frame } from "../container/frame";
import { AvatarPicker } from "../list/avatar-picker";
import { Logo } from "../logo";
import { TextField } from "../text-field";

type JoinPageProps = {
  /** Names of everyone online. They can't be used twice. */
  takenNames: string[];
  onJoin?: (profile: Profile) => void;
};

export function JoinPage({ takenNames, onJoin }: JoinPageProps) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState<AvatarIcon>("star");
  const [error, setError] = useState<string | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim().normalize("NFC");
    const problem = validateName(trimmed, takenNames);
    setError(problem);
    if (!problem) onJoin?.({ name: trimmed, icon });
  }

  return (
    <div className="flex h-full overflow-y-auto bg-paper p-4 text-ink">
      <div className="m-auto w-full max-w-[440px]">
        <Frame>
          <form
            onSubmit={submit}
            noValidate
            className="flex flex-col gap-6 p-6"
          >
            <Logo />
            <p className="type-body text-ink-soft">
              Pick a name and an icon to join. There are no accounts, but your
              messages are public.
            </p>
            <TextField
              label="Name"
              name="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
              error={error}
              maxLength={20}
              autoComplete="off"
            />
            <AvatarPicker value={icon} onChange={setIcon} />
            <Button variant="primary" type="submit">
              Join chat
            </Button>
          </form>
        </Frame>
      </div>
    </div>
  );
}
