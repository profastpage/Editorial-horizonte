'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';

export const NAV_COLLECTIONS = [
  { id: 'cjma', code: 'CJMA', label: 'José María Arguedas' },
  { id: 'ccv', code: 'CCV', label: 'César Vallejo' },
  { id: 'cfc', code: 'CFC', label: 'Francisco Carrillo' },
  { id: 'crb', code: 'CRB', label: 'Ralph Bolton' },
  { id: 'cn', code: 'CN', label: 'Narrativa' },
  { id: 'cp', code: 'CP', label: 'Poesía' },
  { id: 'ce', code: 'CE', label: 'Ensayo y Ciencias Sociales' },
  { id: 'cij', code: 'CIJ', label: 'Infanto-Juvenil' },
  { id: 'cm', code: 'CM', label: 'Miscelánea' },
  { id: 'ci', code: 'CI', label: 'Idiomas' },
] as const;

export function NavbarCollectionsMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white/95 hover:text-[#F9ECD6] transition-colors cursor-pointer"
        aria-expanded={open}
      >
        <span>Colecciones</span>
        <ChevronDown className="size-3.5 opacity-80" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 w-[500px] rounded-b-xl border border-border/80 bg-card text-card-foreground shadow-2xl p-4">
          <div className="pb-2 mb-2.5 border-b border-border/60 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              10 Colecciones Oficiales
            </span>
            <Link
              href="/catalogo"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-0.5"
            >
              Ver todo <ChevronRight className="size-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                href={`/catalogo?collection=${col.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-muted/80 hover:text-primary transition-colors group"
              >
                <span className="truncate">
                  <span className="font-mono text-[10px] font-bold text-primary/70 mr-1.5">
                    {col.code}
                  </span>
                  {col.label}
                </span>
                <ChevronRight className="size-3 opacity-0 group-hover:opacity-70 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
