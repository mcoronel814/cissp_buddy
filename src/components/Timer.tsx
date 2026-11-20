import { useEffect, useState } from "react";
import { cn } from "../lib/cn";
import { formatDuration } from "../lib/format";

export function Timer({ endsAt }: { endsAt: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);
  const remain = Math.max(0, Math.ceil((new Date(endsAt).getTime() - now) / 1000));
  const urgent = remain <= 60;
  const warn = remain <= 600;
  return (
    <div>
      <div
        className={cn("text-lg tabular-nums", urgent ? "text-wrong" : warn ? "text-amber" : "text-green")}
        aria-live="polite"
      >
        {formatDuration(remain)}
      </div>
      {warn ? <p className="text-[11px] text-amber">under 10 minutes</p> : <p className="text-[11px] text-muted">time left</p>}
    </div>
  );
}
