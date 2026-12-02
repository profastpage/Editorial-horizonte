'use client';

import * as React from 'react';
import { HomeBookSection } from '@/components/home-book-section';
import { HomeCollectionsStrip } from '@/components/home-collections-strip';
import type { BookWithDetails } from '@/lib/types';

interface HomeRowsProps {
  novedades: BookWithDetails[];
  arguedas: BookWithDetails[];
  narrativa: BookWithDetails[];
  ensayo: BookWithDetails[];
  poesiaYOtros: BookWithDetails[];
}

export function HomeRows({
  novedades,
  arguedas,
  narrativa,
  ensayo,
  poesiaYOtros,
}: HomeRowsProps) {
  return (
    <div className="w-full">
      {/* 1. Novedades Oficiales (Grid de 6 libros) */}
      <HomeBookSection
        title="Novedades"
        viewAllHref="/catalogo?novedades=true"
        books={novedades}
        mode="grid"
        variant="white"
      />

      {/* 2. Colección José María Arguedas (Carrusel horizontal con flechas) */}
      <HomeBookSection
        title="Colección José María Arguedas (CJMA)"
        viewAllHref="/catalogo?collection=cjma"
        books={arguedas}
        mode="carousel"
        variant="cream"
      />

      {/* 3. Banda de 3 colecciones destacadas */}
      <HomeCollectionsStrip />

      {/* 4. Colección Narrativa (Grid en banda crema) */}
      <HomeBookSection
        title="Narrativa Peruana (CN)"
        viewAllHref="/catalogo?collection=cn"
        books={narrativa}
        mode="grid"
        variant="cream"
      />

      {/* 5. Colección Ensayo y Ciencias Sociales (Grid sobre blanco) */}
      <HomeBookSection
        title="Ensayo y Ciencias Sociales (CE)"
        viewAllHref="/catalogo?collection=ce"
        books={ensayo}
        mode="grid"
        variant="white"
      />

      {/* 6. Poesía, Vallejo e Infanto-Juvenil (Carrusel en banda crema) */}
      <HomeBookSection
        title="Poesía, Vallejo e Infanto-Juvenil"
        viewAllHref="/catalogo?collection=cp"
        books={poesiaYOtros}
        mode="carousel"
        variant="cream"
      />
    </div>
  );
}
