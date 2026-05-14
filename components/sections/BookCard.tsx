import React from "react";
import Image from "next/image";
import { Book } from "@/lib/data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { H3, Muted } from "@/components/ui-shared/Typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  return (
    <Card className="group overflow-hidden border-none shadow-none bg-transparent">
      <div className="relative aspect-[2/3] overflow-hidden rounded-none bg-muted mb-6 transition-transform duration-700 group-hover:-translate-y-2">
        <Image
          src={book.coverImage}
          alt={book.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
        />
        
        {/* Elegant Minimal Overlay */}
        <div className="absolute inset-0 border-[1px] border-white/0 group-hover:border-white/20 transition-all duration-500 m-4" />
        
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-primary/90 to-transparent">
          <Button variant="outline" className="w-full rounded-none border-white/40 text-white hover:bg-white hover:text-primary transition-colors text-[10px] tracking-[0.2em] font-bold h-10">
            DISCOVER
          </Button>
        </div>
      </div>
      
      <CardContent className="px-0 text-center">
        <div className="mb-3 flex items-center justify-center gap-3">
          <div className="h-[1px] w-6 bg-accent/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">
            {book.genre}
          </span>
          <div className="h-[1px] w-6 bg-accent/30" />
        </div>
        
        <H3 className="text-xl md:text-2xl leading-tight mb-2 font-serif group-hover:text-accent transition-colors">
          {book.title}
        </H3>
        
        <div className="relative inline-block">
          <p className="text-sm text-muted-foreground italic font-serif opacity-80 pb-1">
            {book.author}
          </p>
          <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent/50 group-hover:w-full transition-all duration-700 mx-auto right-0" />
        </div>
      </CardContent>
    </Card>
  );
};
