import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Lead, Small, Muted } from "@/components/ui-shared/Typography";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-20">
      <Section background="muted">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
              Our Heritage
            </Small>
            <H1 className="mb-6">The Legacy of BookSphere</H1>
            <Lead className="mb-8 font-serif italic text-xl">
              "A sanctuary for the mind, a gateway to the world."
            </Lead>
            <div className="space-y-6 text-muted-foreground leading-relaxed font-sans">
              <p>
                Founded in 1924, BookSphere began as a private collection of rare 
                manuscripts and historical volumes. Over the last century, it has 
                transformed into a world-class academic institution.
              </p>
              <p>
                Our mission is simple: to preserve the written word and provide a 
                haven for those who seek knowledge. Whether you are a student, a 
                researcher, or a curious reader, our doors are open to you.
              </p>
            </div>
          </div>
          <div className="relative aspect-square">
            <div className="absolute inset-x-8 -inset-y-8 border-[1px] border-accent/20 z-0" />
            <div className="relative h-full w-full z-10 overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=1200" 
                alt="Library Interior" 
                fill 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section background="default">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <H2>Our Principles</H2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="text-accent text-3xl font-serif italic">01.</div>
            <h4 className="font-bold tracking-widest text-xs uppercase">Preservation</h4>
            <Muted>
              We treat every volume with the respect it deserves, ensuring it lasts 
              for generations to come.
            </Muted>
          </div>
          <div className="space-y-4">
            <div className="text-accent text-3xl font-serif italic">02.</div>
            <h4 className="font-bold tracking-widest text-xs uppercase">Curated Access</h4>
            <Muted>
              Our collections are carefully selected to provide high-quality 
              resources across all academic disciplines.
            </Muted>
          </div>
          <div className="space-y-4">
            <div className="text-accent text-3xl font-serif italic">03.</div>
            <h4 className="font-bold tracking-widest text-xs uppercase">Community</h4>
            <Muted>
              We foster a quiet, respectful environment where minds of all ages 
              can gather and grow.
            </Muted>
          </div>
        </div>
      </Section>
    </div>
  );
}
