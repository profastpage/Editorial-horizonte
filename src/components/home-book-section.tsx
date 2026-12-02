'use client';

import * as React from 'react';
import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BookCard } from '@/components/book-card';
import { cn } from '@/lib/utils';
import type { BookWithDetails } from '@/lib/types';

interface HomeBookSectionProps {
  title: string;
  viewAllHref: string;
  books: BookWithDetails[];
  mode?: 'grid' | 'carousel';
  variant?: 'white' | 'cream';
}

export function HomeBookSection({
  title,
  viewAllHref,
  books,
  mode = 'grid',
  variant = 'white',
}: HomeBookSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (books.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      className={cn(
        'w-full py-8 sm:py-11',
        variant === 'cream'
          ? 'bg-[#fcf7ef] dark:bg-stone-900/45 border-y border-amber-900/10'
          : 'bg-background'
      )}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Encabezado estilo El Virrey: título + barra subrayada + Ver todos */}
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold uppercase tracking-wide text-foreground">
              {title}
            </h2>
            <div className="w-16 h-0.5 bg-[#1a3c34] dark:bg-emerald-500 mt-1.5" />
          </div>
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-0.5 text-xs sm:text-sm font-semibold text-[#1a3c34] dark:text-emerald-400 hover:underline shrink-0"
          >
            <span>Ver todos</span>
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {mode === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {books.slice(0, 4).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="relative group/carousel">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label={`Anterior en ${title}`}
              className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 size-9 items-center justify-center rounded-full bg-background/95 border border-border shadow-md text-foreground hover:bg-[#1a3c34] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-3 sm:gap-5 overflow-x-auto scroll-smooth pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {books.map((book) => (
                <div
                  key={book.id}
                  className="w-[46%] sm:w-[31.5%] lg:w-[calc((100%-3.75rem)/4)] shrink-0 snap-start"
                >
                  <BookCard book={book} />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label={`Siguiente en ${title}`}
              className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 size-9 items-center justify-center rounded-full bg-background/95 border border-border shadow-md text-foreground hover:bg-[#1a3c34] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
