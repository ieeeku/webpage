import Link from "next/link";
import { EventItem, formatEventDate, getUpcomingEvents } from "@/lib/data/events";

export function SpeakerNote({
  note,
  className = "",
}: {
  note: NonNullable<EventItem["speakerNote"]>;
  className?: string;
}) {
  return (
    <figure className={`rounded-lg border-l-2 border-tertiary bg-surface p-6 ${className}`}>
      <p className="font-mono text-label uppercase text-tertiary">
        Interrupt anytime: questions welcome
      </p>
      <blockquote className="mt-3 text-[1.02rem] leading-relaxed text-primary">
        “{note.quote}”
      </blockquote>
      <figcaption className="mt-3 font-mono text-label uppercase text-secondary">
        — {note.author}
      </figcaption>
    </figure>
  );
}

export function TopicList({ topics, className = "" }: { topics: string[]; className?: string }) {
  return (
    <div className={`rounded-lg border border-secondary/25 p-6 ${className}`}>
      <p className="font-mono text-label uppercase text-tertiary">What the session covers</p>
      <p className="mt-2 text-body text-secondary">
        We are pausing disclosure of the actual slide content. Below are only the topics that will
        be covered in the lecture, so you can prepare questions in advance.
      </p>
      <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {topics.map((topic, i) => (
          <li key={topic} className="flex gap-3 text-body text-primary">
            <span className="font-mono text-label leading-[1.55rem] text-secondary">
              {String(i + 1).padStart(2, "0")}
            </span>
            {topic}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function EventSpotlight() {
  const event = getUpcomingEvents().find((e) => e.poster);
  if (!event) return null;

  const details = [
    ["Speaker", event.speaker],
    ["Date", `${formatEventDate(event.date)}`],
    ["Time", event.time],
    ["Venue", event.location],
  ].filter(([, v]) => v);

  return (
    <section className="border-b border-secondary/20 bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-20">
        <Link href={`/events/${event.slug}`} className="self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.poster}
            alt={`${event.title} poster`}
            className="w-full rounded-lg border border-secondary/20 transition-opacity hover:opacity-95"
          />
        </Link>

        <div>
          <p className="font-mono text-label uppercase text-tertiary">
            # Spotlight · Upcoming guest lecture
          </p>
          <h2 className="mt-3 text-h1 text-primary sm:text-display-sm">{event.title}</h2>
          <p className="mt-4 text-body text-secondary">{event.description[1]}</p>

          <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-[auto_1fr]">
            {details.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="font-mono text-label uppercase text-secondary">{label}</dt>
                <dd className="text-body text-primary">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.02em] text-secondary/80">
            {event.registerUrl ? "Registration open" : "Registration opens soon"} · Open to
            undergraduates across Nepal · No prior quantum knowledge needed
            {event.registerUrl && " · Zoom link is sent by email after registering"}
          </p>

          {event.speakerNote && <SpeakerNote note={event.speakerNote} className="mt-8" />}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {event.registerUrl && (
              <a
                href={event.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-tertiary px-5 py-3 text-center font-mono text-label uppercase text-on-primary transition-opacity hover:opacity-90"
              >
                Register now
              </a>
            )}
            <Link
              href={`/events/${event.slug}`}
              className="rounded-md border border-secondary/40 px-5 py-3 text-center font-mono text-label uppercase text-primary transition-colors hover:border-tertiary hover:text-tertiary"
            >
              Event details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
