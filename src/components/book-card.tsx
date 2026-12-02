'use client';

import * as React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ShoppingCart, Check, BookOpen, Sparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import type { BookWithDetails } from '@/lib/types';

interface BookCardProps {
  book: BookWithDetails;
  className?: string;
  onClick?: () => void;
}

export const BookCard = React.forwardRef<HTMLDivElement, BookCardProps>(
  ({ className, book, onClick, ...props }, ref) => {
    const { addToCart } = useAppStore();
    const { toast } = useToast();
    const [isAdded, setIsAdded] = useState(false);

    const imageUrl = book.coverUrl || null;
    const authors = book.authors.map((a) => a.author.name).join(', ') || 'Editorial Horizonte';
    const originLabel = book.originType === 'PROPIO' ? 'Sello propio' : 'Sello distribuido';
    const outOfStock = book.totalStock === 0;

    const handleAddToCart = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (outOfStock) return;

      addToCart({
        bookId: book.id,
        title: book.title,
        price: book.price,
        originType: book.originType,
      });

      setIsAdded(true);
      toast({
        title: '¡Agregado a Mi compra!',
        description: `"${book.title}" se añadió a tu pedido.`,
      });
      setTimeout(() => setIsAdded(false), 1800);
    };

    return (
      <div
        ref={ref}
        className={cn('group flex flex-col h-full text-center', className)}
        {...props}
      >
        <Link
          href={`/libro/${book.slug}`}
          onClick={onClick}
          className="relative flex flex-col h-full rounded-xl p-2.5 sm:p-3 transition-all duration-200 hover:bg-black/[0.025] dark:hover:bg-white/[0.04]"
        >
          {/* Badges superiores oficiales */}
          <div className="flex items-center justify-between gap-1 mb-2 min-h-[20px]">
            <span className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-normal bg-muted text-muted-foreground border border-border/60 whitespace-nowrap shrink-0">
              {originLabel}
            </span>
            {book.isNew && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 text-white px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-normal whitespace-nowrap shrink-0">
                <Sparkles className="size-2.5" />
                Novedad
              </span>
            )}
          </div>

          {/* Escenario de portada estilo librería (alineada al fondo, limpia y sin recortes) */}
          <div className="relative h-[190px] sm:h-[215px] w-full flex items-end justify-center mb-3 overflow-hidden">
            {imageUrl ? (
              <div className="relative max-h-full max-w-[85%] overflow-hidden rounded-r-sm rounded-l-2xs shadow-[0_8px_16px_-6px_rgba(0,0,0,0.28)] border border-black/10 transition-transform duration-300 group-hover:scale-[1.03]">
                <img
                  src={imageUrl}
                  alt={`Portada de ${book.title}`}
                  className="max-h-[185px] sm:max-h-[210px] w-auto object-contain block select-none"
                  loading="lazy"
                />
                <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none" />
              </div>
            ) : (
              <div className="w-32 sm:w-36 h-[180px] sm:h-[200px] flex flex-col justify-between p-3 text-center bg-[#f7f4ee] dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-r-md rounded-l-2xs shadow-[0_8px_16px_-6px_rgba(0,0,0,0.22)] relative overflow-hidden select-none transition-transform duration-300 group-hover:scale-[1.03]">
                <div className="flex justify-center pt-1 opacity-40">
                  <BookOpen className="size-5 text-foreground stroke-1" />
                </div>
                <div className="my-auto px-1 space-y-1">
                  <span className="font-serif text-[11px] font-bold text-foreground leading-snug line-clamp-3">
                    {book.title}
                  </span>
                  <span className="text-[9px] text-muted-foreground block line-clamp-1">
                    {authors}
                  </span>
                </div>
                <div className="pt-1.5 border-t border-black/5 dark:border-white/5">
                  <span className="text-[8px] text-muted-foreground font-medium">
                    {book.formatDescription || `${book.pages || 160} págs.`}
                  </span>
                </div>
                <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none" />
              </div>
            )}
          </div>

          {/* Título y Autor centrados (estilo librería) */}
          <div className="flex flex-col flex-1 justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-xs sm:text-sm text-foreground line-clamp-2 leading-snug min-h-[2.25rem] group-hover:text-primary transition-colors">
                {book.title}
              </h3>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide text-[#1a3c34] dark:text-emerald-400 line-clamp-1">
                {authors}
              </p>
            </div>

            {/* Disponibilidad, Precio y CTA Comprar */}
            <div className="space-y-2 pt-1 mt-auto">
              <div className="flex justify-center">
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white',
                    outOfStock ? 'bg-stone-400 dark:bg-stone-600' : 'bg-[#008a00]'
                  )}
                >
                  {outOfStock ? 'Agotado' : 'Disponible'}
                </span>
              </div>

              <div className="font-serif text-base sm:text-lg font-bold text-foreground tracking-tight">
                {`S/\u00A0${book.price.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              </div>

              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAddToCart}
                className={cn(
                  'w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors cursor-pointer',
                  outOfStock
                    ? 'bg-muted text-muted-foreground cursor-not-allowed'
                    : isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#1a3c34] hover:bg-[#142e28] text-white'
                )}
              >
                {isAdded ? (
                  <>
                    <Check className="size-3.5" />
                    <span>Añadido</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="size-3.5" />
                    <span>{outOfStock ? 'Sin stock' : 'Comprar'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Link>
      </div>
    );
  }
);
BookCard.displayName = 'BookCard';
