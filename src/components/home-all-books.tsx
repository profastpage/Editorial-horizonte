'use client';

import * as React from 'react';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { BookCard } from '@/components/book-card';
import { COLECCIONES_HORIZONTE } from '@/components/catalog';
import { cn } from '@/lib/utils';
import type { BookWithDetails } from '@/lib/types';

interface HomeAllBooksProps {
  books: BookWithDetails[];
}

export function HomeAllBooks({ books }: HomeAllBooksProps) {
  const [activeCollection, setActiveCollection] = useState<string>('all');

  const visibleBooks = useMemo(() => {
    if (activeCollection === 'all') return books;
    return books.filter(
      (b) => (b.collectionId || '').toLowerCase() === activeCollection
    );
  }, [books, activeCollection]);

  return (
    <section id="todos-los-libros" className="w-full py-10 sm:py-12 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold uppercase tracking-wide text-foreground">
              Catálogo Completo — Todos los Libros
            </h2>
            <div className="w-16 h-0.5 bg-[#1a3c34] dark:bg-emerald-500 mt-1.5" />
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              {visibleBooks.length} {visibleBooks.length === 1 ? 'obra disponible' : 'obras disponibles'} para compra directa
            </p>
          </div>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-0.5 text-xs sm:text-sm font-semibold text-[#1a3c34] dark:text-emerald-400 hover:underline shrink-0"
          >
            <span>Explorar por series</span>
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {/* Filtro rápido por colección */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          <button
            type="button"
            onClick={() => setActiveCollection('all')}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
              activeCollection === 'all'
                ? 'bg-[#1a3c34] text-white border-[#1a3c34]'
                : 'bg-card text-foreground/80 border-border hover:border-[#1a3c34]/50'
            )}
          >
            Todos ({books.length})
          </button>
          {COLECCIONES_HORIZONTE.map((col) => {
            const count = books.filter(
              (b) => (b.collectionId || '').toLowerCase() === col.id
            ).length;
            if (count === 0) return null;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveCollection(col.id)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border',
                  activeCollection === col.id
                    ? 'bg-[#1a3c34] text-white border-[#1a3c34]'
                    : 'bg-card text-foreground/80 border-border hover:border-[#1a3c34]/50'
                )}
              >
                {col.code} · {col.short} ({count})
              </button>
            );
          })}
        </div>

        {/* Grilla de todos los libros (4 columnas en desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
