"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/**
 * Live clock in the site's timezone (Zug). Rendered only on the client, so the
 * server markup stays stable. The placeholder is as wide as the time.
 */
export function LocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.timezone,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();

    const interval = setInterval(update, 10_000);
    return () => clearInterval(interval);
  }, []);

  return <span className="tabular-nums">{time}</span>;
}
