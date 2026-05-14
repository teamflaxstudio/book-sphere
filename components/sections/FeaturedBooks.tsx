import React from "react";
import { Section } from "@/components/ui-shared/Section";
import { H2, Lead, Small } from "@/components/ui-shared/Typography";
import { BookCard } from "@/components/sections/BookCard";
import { books } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const FeaturedBooks = () => {
  const featured = books.filter(b => b.featured).slice(0, 4);

  return (
    <Section background="default" className="pt-24 pb-32">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-accent/40" />
          <Small className="text-accent uppercase tracking-[0.4em] font-bold">
            The Collection
          </Small>
          <div className="h-[1px] w-12 bg-accent/40" />
        </div>
        <H2 className="text-4xl md:text-5xl mb-6">Curated Literature</H2>
        <div className="w-16 h-[2px] bg-accent/20 mx-auto mb-6" />
        <Lead className="text-lg italic opacity-75">
          "A room without books is like a body without a soul."
        </Lead>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
        {featured.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      
      <div className="mt-20 text-center">
        <Button variant="outline" className="rounded-none border-primary/20 hover:border-accent hover:text-accent font-bold tracking-widest px-10 h-14 group">
          BROWSE FULL ARCHIVE <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-2" />
        </Button>
      </div>
    </Section>
  );
};
