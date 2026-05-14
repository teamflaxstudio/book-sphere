import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Small, Lead, Muted } from "@/components/ui-shared/Typography";
import Image from "next/image";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1470&auto=format&fit=crop",
    title: "The Main Hall",
    span: "col-span-1 md:col-span-2 md:row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800",
    title: "Rare Manuscripts",
    span: "col-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800",
    title: "Study Corridors",
    span: "col-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800",
    title: "Reading Nooks",
    span: "col-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
    title: "The Kids Section",
    span: "col-span-1 md:col-span-2"
  }
];

export default function GalleryPage() {
  return (
    <div className="pt-20">
      <Section background="muted" className="text-center">
        <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
          Visual Archive
          </Small>
          <H1 className="mb-6">The Soul of BookSphere</H1>
          <Lead className="max-w-2xl mx-auto italic">
            Experience the architectural beauty and quiet corners of our historic campus.
          </Lead>
      </Section>

      <Section background="default">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryImages.map((img, i) => (
            <div 
              key={i} 
              className={`relative overflow-hidden group border border-border/50 ${img.span}`}
            >
              <Image 
                src={img.url} 
                alt={img.title} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0" 
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                <div className="h-[1px] w-8 bg-accent mb-4" />
                <h4 className="text-white font-serif text-xl italic">{img.title}</h4>
                <div className="h-[1px] w-8 bg-accent mt-4" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section background="accent" className="text-center">
        <H2>A Space for Reflection</H2>
        <Lead className="max-w-xl mx-auto mb-10">
          "Architecture is the learned game, correct and magnificent, of forms assembled in the light."
        </Lead>
        <div className="inline-block border-b border-primary pb-px font-bold tracking-widest text-xs">VISIT US IN PERSON</div>
      </Section>
    </div>
  );
}
