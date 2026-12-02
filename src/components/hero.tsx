'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="inicio" className="w-full pt-4 sm:pt-6 pb-2">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Contenedor estilo librería: banner editorial enmarcado para mostrar libros debajo al instante */}
        <div className="relative w-full aspect-[9/14] sm:aspect-[16/6.8] sm:max-h-[440px] flex items-end justify-center overflow-hidden rounded-xl border border-border/60 shadow-sm bg-[#e9dfce]">
          <picture className="absolute inset-0 w-full h-full">
            <source media="(max-width: 768px)" srcSet="/hero-mobile.webp" />
            <img
              src="/hero-desktop.webp"
              alt="Editorial Horizonte - Comprometidos con la difusión del pensamiento y el arte peruano y latinoamericano"
              className="w-full h-full object-cover object-top sm:object-center brightness-[0.97] dark:brightness-[0.82]"
              loading="eager"
            />
          </picture>

          {/* CTA Desktop ubicado en la franja inferior central sin tapar el texto */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="hidden sm:block relative z-10 pb-2.5 text-center"
          >
            <Button
              size="lg"
              asChild
              className="gap-2 bg-[#1a3c34] hover:bg-[#142e28] text-white font-bold px-6 py-4 rounded-xl shadow-lg text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 border border-white/20"
            >
              <Link href="/catalogo">
                <span>Explorar Catálogo</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* CTA Mobile debajo del banner */}
        <div className="sm:hidden pt-3 pb-2 text-center">
          <Button
            size="lg"
            asChild
            className="w-full gap-2 bg-[#1a3c34] hover:bg-[#142e28] text-white font-bold py-5 rounded-xl shadow-sm text-sm"
          >
            <Link href="/catalogo">
              <span>Explorar Catálogo</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
