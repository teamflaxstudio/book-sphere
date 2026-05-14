import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { H1, Lead } from "@/components/ui-shared/Typography";

export const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1507842217351-584c71ed2704?auto=format&fit=crop&q=80&w=2000')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-primary-foreground">
          <div className="inline-block px-3 py-1 bg-accent/20 border border-accent/30 rounded-none mb-6">
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Est. 1924 • Historic Sanctuary</span>
          </div>
          <H1 className="mb-6 text-5xl md:text-7xl leading-[1.1] tracking-tight">
            The Art of <br />
            <span className="text-accent italic font-serif">Curated Knowledge</span>
          </H1>
          <Lead className="text-primary-foreground/70 mb-10 max-w-xl text-lg leading-relaxed border-l-2 border-accent/30 pl-6">
            Step into BookSphere, where silence is respected and curiosity is rewarded. 
            Access over 50,000 volumes across five centuries.
          </Lead>
          <div className="flex flex-wrap gap-6 items-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-bold rounded-none px-10 h-14">
              Explore Collection
            </Button>
            <Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors font-sans font-semibold tracking-wider text-sm border-b border-white/20 pb-1">
              OUR HISTORY
            </Link>
          </div>
        </div>
      </div>

      {/* Elegant scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/40 text-xs tracking-widest uppercase">
        <span className="rotate-90 inline-block font-sans">—</span>
        Scroll
      </div>
    </section>
  );
};
