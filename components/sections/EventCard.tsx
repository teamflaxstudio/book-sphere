import React from "react";
import Image from "next/image";
import { Event } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { H3, Muted, Small } from "@/components/ui-shared/Typography";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
  return (
    <Card className="group overflow-hidden border-none shadow-none bg-background flex flex-col md:flex-row gap-8 items-start mb-12 last:mb-0">
      <div className="relative w-full md:w-80 aspect-[4/3] overflow-hidden rounded-none border border-border/50">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-accent text-primary px-3 py-1 font-bold text-[10px] tracking-widest uppercase">
          {event.category}
        </div>
      </div>
      
      <div className="flex-1 space-y-4">
        <div className="flex items-center gap-6 text-accent">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span className="text-xs font-bold tracking-widest uppercase">{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span className="text-xs font-bold tracking-widest uppercase">{event.time}</span>
          </div>
        </div>
        
        <H3 className="text-3xl font-serif group-hover:text-accent transition-colors">{event.title}</H3>
        
        <Lead className="text-base text-muted-foreground max-w-2xl italic">
          {event.description}
        </Lead>

        <div className="flex items-center gap-2 text-muted-foreground pt-2">
          <MapPin className="h-4 w-4 text-accent" />
          <span className="text-sm font-serif">{event.location}</span>
        </div>

        <Button variant="outline" className="rounded-none border-primary/20 hover:border-accent hover:text-accent font-bold tracking-widest px-8">
          REGISTER FOR EVENT
        </Button>
      </div>
    </Card>
  );
};

import { Lead } from "@/components/ui-shared/Typography";
