import { useEffect, useState } from "react";

const IDLE_AFTER = 5 * 60_000;
const ACTIVITY = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"];

/** When this tab was last used, in ms, once that's 5 minutes ago. Else null. */
export function useIdle(): number | null {
  const [idleSince, setIdleSince] = useState<number | null>(null);

  useEffect(() => {
    let lastActive = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;

    function check() {
      const remaining = lastActive + IDLE_AFTER - Date.now();
      if (remaining > 0) {
        timer = setTimeout(check, remaining);
      } else {
        timer = undefined;
        setIdleSince(lastActive);
      }
    }

    function handleActivity() {
      lastActive = Date.now();
      if (timer !== undefined) return;
      setIdleSince(null);
      check();
    }

    function handleVisibility() {
      if (document.visibilityState === "visible") handleActivity();
    }

    check();
    const options = { capture: true, passive: true };
    ACTIVITY.forEach((type) =>
      window.addEventListener(type, handleActivity, options),
    );
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearTimeout(timer);
      ACTIVITY.forEach((type) =>
        window.removeEventListener(type, handleActivity, options),
      );
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return idleSince;
}
