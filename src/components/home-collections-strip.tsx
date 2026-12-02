'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, Feather, Landmark } from 'lucide-react';

const FEATURED_STRIPS = [
  {
    id: 'cn',
    code: 'CN',
    title: 'Narrativa Peruana',
    subtitle: 'Clásicos y voces contemporáneas',
    icon: BookOpen,
    accent: 'from-[#1a3c34] to-[#28594d]',
  },
  {
    id: 'cp',
    code: 'CP',
    title: 'Poesía',
    subtitle: 'Canon lírico y antologías esenciales',
    icon: Feather,
    accent: 'from-[#5c2c16] to-[#7d3e20]',
  },
  {
    id: 'ce',
    code: 'CE',
    title: 'Ensayo y Ciencias Sociales',
    subtitle: 'Historia, antropología y crítica',
    icon: Landmark,
    accent: 'from-[#2f3e46] to-[#435863]',
  },
];

export function HomeCollectionsStrip() {
  return (
    <section className="w-full py-6 sm:py-8 bg-background">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_STRIPS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={`/catalogo?collection=${item.id}`}
                className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${item.accent} p-5 sm:p-6 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-[#F9ECD6]/90">
                      Colección {item.code}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80">{item.subtitle}</p>
                  </div>
                  <div className="rounded-full bg-white/10 p-2.5 shrink-0">
                    <Icon className="size-5 text-[#F9ECD6]" />
                  </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F9ECD6] group-hover:gap-2 transition-all">
                  <span>Explorar colección</span>
                  <ArrowRight className="size-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
