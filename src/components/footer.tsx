'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, Clock, ArrowUp } from 'lucide-react';

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a3c34] text-white mt-auto relative">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Brand & Address */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 font-serif text-xl font-bold text-white">
              <img src="/logo.png" alt="Logo" className="size-8 object-contain brightness-0 invert" />
              <span>Horizonte Libros</span>
            </Link>
            <p className="text-xs text-white/80 leading-relaxed">
              Desde su fundación en 1968, casa editorial de José María Arguedas, César Vallejo, Francisco Carrillo, Ralph Bolton y destacados pensadores de las humanidades y ciencias sociales.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://facebook.com/editorial.horizonte"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F9ECD6] hover:text-[#1a3c34] transition-colors"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="https://instagram.com/editorialhorizonte"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F9ECD6] hover:text-[#1a3c34] transition-colors"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://wa.me/51955637859"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F9ECD6] hover:text-[#1a3c34] transition-colors"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>

          {/* 2. Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F9ECD6]">
              Contacto
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-white/85">
              <p className="flex items-start gap-2">
                <MapPin className="size-4 shrink-0 text-[#F9ECD6] mt-0.5" />
                <span>Jirón Sucre 470, San Miguel, Lima Metropolitana</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-[#F9ECD6]" />
                <a href="https://wa.me/51955637859" target="_blank" rel="noopener noreferrer" className="hover:text-[#F9ECD6] transition-colors">
                  +51 955 637 859
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-[#F9ECD6]" />
                <a href="mailto:contacto@horizontelibros.com" className="hover:text-[#F9ECD6] transition-colors">
                  contacto@horizontelibros.com
                </a>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="size-4 shrink-0 text-[#F9ECD6] mt-0.5" />
                <span>Lun – Sáb: 9:30 a.m. – 6:30 p.m.</span>
              </p>
            </div>
          </div>

          {/* 3. Catálogo & Colecciones */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F9ECD6]">
              Colecciones
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              <li>
                <Link href="/catalogo?collection=cjma" className="hover:text-[#F9ECD6] transition-colors">
                  José María Arguedas (CJMA)
                </Link>
              </li>
              <li>
                <Link href="/catalogo?collection=ccv" className="hover:text-[#F9ECD6] transition-colors">
                  César Vallejo (CCV)
                </Link>
              </li>
              <li>
                <Link href="/catalogo?collection=cn" className="hover:text-[#F9ECD6] transition-colors">
                  Narrativa (CN)
                </Link>
              </li>
              <li>
                <Link href="/catalogo?collection=ce" className="hover:text-[#F9ECD6] transition-colors">
                  Ensayo (CE)
                </Link>
              </li>
              <li>
                <Link href="/catalogo?novedades=true" className="hover:text-[#F9ECD6] transition-colors">
                  Novedades 2026
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Atención al Cliente */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F9ECD6]">
              Atención al Cliente
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              <li>
                <Link href="/#nosotros" className="hover:text-[#F9ECD6] transition-colors">
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link href="/distribucion" className="hover:text-[#F9ECD6] transition-colors">
                  Distribución y Librerías
                </Link>
              </li>
              <li>
                <Link href="/mi-cuenta" className="hover:text-[#F9ECD6] transition-colors">
                  Mi cuenta y Pedidos
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="hover:text-[#F9ECD6] transition-colors">
                  Pedidos especiales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 pb-4 sm:flex-row text-xs text-white/70 sm:pr-44">
          <p>© 2026 Editorial Horizonte · Horizonte Libros. Todos los derechos reservados.</p>
          <p>Lima, Perú · Para envíos a otras regiones del país o al extranjero, coordinar por WhatsApp.</p>
        </div>
        <div className="pt-3 pb-6 sm:pb-2 border-t border-white/10 text-center text-xs text-white/70">
          <a
            href="https://fastpagepro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:opacity-90 transition-opacity"
          >
            <span>Diseñado &amp; Desarrollado por</span>
            <span className="font-semibold text-[#F9ECD6] underline underline-offset-2">
              fastpagepro.com
            </span>
          </a>
        </div>
      </div>

      {/* Scroll to top button (visible only after scrolling) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="hidden sm:flex fixed bottom-20 right-5 z-30 size-9 items-center justify-center rounded-full bg-[#1a3c34] border border-white/25 text-white shadow-lg hover:bg-[#142e28] transition-colors cursor-pointer"
        >
          <ArrowUp className="size-4" />
        </button>
      )}
    </footer>
  );
}
