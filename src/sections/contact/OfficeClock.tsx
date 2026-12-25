"use client";

import { useSyncExternalStore } from "react";
import { OFFICE_HOURS } from "@/lib/site";

const OFFICE_ZONE = "Asia/Colombo";

/** Current minute, shared by every clock on the page. `null` while server-rendering. */
function useMinute() {
  return useSyncExternalStore(
    (notify) => {
      const id = setInterval(notify, 5000);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / 60000),
    () => null,
  );
}

function officeNow(minute: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: OFFICE_ZONE, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(minute * 60000);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: OFFICE_HOURS.findIndex((d) => d.day === get("weekday")),
    hour: Number(get("hour")) + Number(get("minute")) / 60,
  };
}

function clock(hour: number) {
  return `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;
}

function status(minute: number) {
  const { day, hour } = officeNow(minute);
  const today = OFFICE_HOURS[day].hours;
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Open now until ${clock(today[1])}` };
  if (today && hour < today[0]) return { open: false, text: `Closed now. Opens today at ${clock(today[0])}` };
  for (let i = 1; i <= 7; i++) {
    const next = OFFICE_HOURS[(day + i) % 7];
    if (next.hours) return { open: false, text: `Closed now. Opens ${i === 1 ? "tomorrow" : next.day} at ${clock(next.hours[0])}` };
  }
  return { open: false, text: "Closed now" };
}

export function OfficeStatus({ className = "" }: { className?: string }) {
  const minute = useMinute();
  const s = minute === null ? null : status(minute);
  return (
    <p className={`ostat ${s?.open ? "is-open" : ""} ${className}`.trim()}>
      <span className="ostat__dot" aria-hidden="true" />
      {s ? s.text : "Checking opening hours"}
    </p>
  );
}

export function LocalTime({ timeZone }: { timeZone: string }) {
  const minute = useMinute();
  return (
    <span className="ltime">
      {minute === null
        ? "--:--"
        : new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(minute * 60000)}
    </span>
  );
}

export function HoursTable() {
  const minute = useMinute();
  const today = minute === null ? -1 : officeNow(minute).day;
  // Listed Monday to Sunday
  const week = [1, 2, 3, 4, 5, 6, 0];
  return (
    <table className="hours">
      <caption className="sr-only">Opening hours, Sri Lanka time</caption>
      <tbody>
        {week.map((i) => {
          const { day, hours } = OFFICE_HOURS[i];
          return (
            <tr key={day} className={i === today ? "is-today" : undefined}>
              <th scope="row">{day}{i === today && <span className="hours__today"> (today)</span>}</th>
              <td className={hours ? undefined : "is-closed"}>{hours ? `${clock(hours[0])} – ${clock(hours[1])}` : "Closed"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
