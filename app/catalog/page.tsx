"use client";

import React, { useState } from "react";
import { Section } from "@/components/ui-shared/Section";
import { H1, H2, Lead, Small, Muted } from "@/components/ui-shared/Typography";
import { BookCard } from "@/components/sections/BookCard";
import { books } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const genres = Array.from(new Set(books.map((b) => b.genre)));

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                         book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre ? book.genre === selectedGenre : true;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="pt-20">
      {/* Search Header */}
      <Section background="muted" className="border-b">
        <div className="max-w-4xl mx-auto text-center">
          <Small className="text-accent uppercase tracking-[0.4em] font-bold mb-4 block">
            Digital Archive
          </Small>
          <H1 className="mb-8">The Library Gallery</H1>
          
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input 
              placeholder="Search by title or author..." 
              className="pl-12 h-14 rounded-none border-primary/10 bg-background shadow-sm text-lg italic font-serif"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </Section>

      <Section background="default">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="h-4 w-4 text-accent" />
                <h4 className="text-sm font-bold tracking-[0.2em] uppercase">Filter By Genre</h4>
              </div>
              <ul className="space-y-3 font-serif">
                <li>
                  <button
                    onClick={() => setSelectedGenre(null)}
                    className={`text-sm transition-colors hover:text-accent ${!selectedGenre ? 'text-accent font-bold' : 'text-muted-foreground'}`}
                  >
                    All Collections
                  </button>
                </li>
                {genres.map((genre) => (
                  <li key={genre}>
                    <button
                      onClick={() => setSelectedGenre(genre)}
                      className={`text-sm transition-colors hover:text-accent ${selectedGenre === genre ? 'text-accent font-bold' : 'text-muted-foreground'}`}
                    >
                      {genre}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-accent/5 border border-accent/10">
              <h5 className="font-serif font-bold mb-2">Member Access</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Log in to reserve physical copies or access premium digital manuscripts.
              </p>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex justify-between items-end mb-10 border-b pb-6">
              <Muted className="text-xs uppercase tracking-widest font-bold">
                Showing {filteredBooks.length} Results
              </Muted>
            </div>

            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
                {filteredBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border border-dashed rounded-none">
                <H2 className="text-muted-foreground/30 mb-2">No Volumes Found</H2>
                <Muted>Try adjusting your search or filters to find what you're looking for.</Muted>
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
