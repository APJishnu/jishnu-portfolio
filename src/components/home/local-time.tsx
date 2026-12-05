"use client";

import { Clock3 } from "lucide-react";
import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());

/** My local time in Kerala (IST), so visitors in other time zones know when I'll reply. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(fmt());
    const t = window.setInterval(() => setTime(fmt()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="float-chip chip-time">
      <Clock3 size={15} aria-hidden="true" />
      <span>
        <b suppressHydrationWarning>{time ?? "--:--"}</b> IST in Kerala
      </span>
    </span>
  );
}
