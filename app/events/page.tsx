import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Small, Lead } from "@/components/ui-shared/Typography";
import { EventCard } from "@/components/sections/EventCard";
import { events } from "@/lib/data";

export default function EventsPage() {
  return (
    <div className="pt-20">
      <Section background="muted" className="border-b">
        <div className="max-w-4xl mx-auto text-center">
          <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
            Cultural Calendar
          </Small>
          <H1 className="mb-6">Gatherings & Workshops</H1>
          <Lead className="max-w-2xl mx-auto italic">
            Join our community for evenings of poetry, historical seminars, and children's story hours.
          </Lead>
        </div>
      </Section>

      <Section background="default">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-[1px] flex-1 bg-accent/20" />
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Upcoming Agenda</span>
            <div className="h-[1px] flex-1 bg-accent/20" />
          </div>
          
          <div className="space-y-20">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </Section>

      <Section background="accent" className="text-center">
        <div className="max-w-2xl mx-auto">
          <H2>Host an Event</H2>
          <Lead className="mb-8">
            Our lecture halls and meeting rooms are available for academic and community gatherings.
          </Lead>
          <div className="flex justify-center gap-6">
            <span className="text-sm font-bold tracking-widest border-b border-primary pb-1">INQUIRE FOR BOOKING</span>
          </div>
        </div>
      </Section>
    </div>
  );
}
