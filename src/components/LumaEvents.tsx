"use client";

import { useSyncExternalStore } from "react";
import lumaData from "@/content/luma-events.json";

type LumaEvent = {
  title: string;
  start: string;
  end?: string;
  url: string;
  hosts?: string;
};

const events = lumaData.events as LumaEvent[];
const CALENDAR_URL = lumaData.calendar;

const fmt = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/New_York",
  timeZoneName: "short",
});

// Render the split on the client so a static export never goes stale: an event
// moves from Upcoming to Past as soon as its end time passes. The server
// snapshot is an empty "now" so hydration is stable.
const subscribe = () => () => {};
const getNow = () => Date.now();
const getServerNow = () => 0;

function EventCard({ e }: { e: LumaEvent }) {
  return (
    <a
      href={e.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-glow flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong"
    >
      <p className="font-mono text-xs text-accent">{fmt.format(new Date(e.start))}</p>
      <h3 className="mt-3 font-heading text-lg uppercase leading-snug tracking-wide">
        {e.title}
      </h3>
      {e.hosts ? (
        <p className="mt-2 text-xs text-muted">Hosted by {e.hosts}</p>
      ) : null}
      <span className="mt-auto pt-4 text-xs uppercase tracking-wider text-muted">
        View on Luma <span aria-hidden>↗</span>
      </span>
    </a>
  );
}

export function LumaEvents() {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const endOf = (e: LumaEvent) => new Date(e.end ?? e.start).getTime();
  const upcoming = events.filter((e) => endOf(e) >= now);
  const past = events.filter((e) => endOf(e) < now).reverse();

  return (
    <>
      <h2 className="mt-20 font-heading text-2xl uppercase tracking-wide">
        Upcoming events
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Everything on our{" "}
        <a
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline-offset-4 hover:underline"
        >
          Luma calendar
        </a>
        , hosted by the CoLab or shared with our community.
      </p>
      {upcoming.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {upcoming.map((e) => (
            <EventCard key={e.url + e.start} e={e} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-border bg-card p-6 text-sm text-muted">
          No events are scheduled right now.{" "}
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            Follow us on Luma
          </a>{" "}
          to hear about the next one.
        </p>
      )}

      {past.length > 0 ? (
        <>
          <h2 className="mt-20 font-heading text-2xl uppercase tracking-wide">
            Past events on Luma
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {past.map((e) => (
              <EventCard key={e.url + e.start} e={e} />
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}
