import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuantumDeck from "@/components/QuantumSlides";
import { SpeakerNote } from "@/components/EventSpotlight";
import { events, getEventBySlug, formatEventDate } from "@/lib/data/events";

export function generateStaticParams() {
  return events.filter((e) => e.slides).map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const event = getEventBySlug(params.slug);
  return { title: event ? `Slides: ${event.title}` : "Slides" };
}

export default function EventSlidesPage({ params }: { params: { slug: string } }) {
  const event = getEventBySlug(params.slug);
  if (!event?.slides) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-10 md:py-10">
      <Link
        href={`/events/${event.slug}`}
        className="font-mono text-label uppercase text-secondary transition-colors hover:text-tertiary"
      >
        ← Event details
      </Link>
      <p className="mt-6 font-mono text-label uppercase text-tertiary">
        # Slides · {formatEventDate(event.date)} · {event.location}
      </p>
      <h1 className="mt-2 text-h1 text-primary">{event.title}</h1>
      <p className="mt-2 max-w-2xl text-body text-secondary">
        Step through the speaker&apos;s deck from the talk. Use the arrow keys,
        swipe, or the buttons below. Some slides have interactive demos you can try.
      </p>
      <p className="mt-2 font-mono text-[0.68rem] uppercase text-secondary/80 sm:hidden">
        Tip: rotate your phone or tap Fullscreen for a larger view.
      </p>

      <div className="mt-6">
        <QuantumDeck />
      </div>

      {event.speakerNote && <SpeakerNote note={event.speakerNote} className="mt-8" />}
    </main>
  );
}
