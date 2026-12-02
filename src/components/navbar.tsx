'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SearchModal } from '@/components/search-modal';
import { NavbarCollectionsMenu, NAV_COLLECTIONS } from '@/components/navbar-collections-menu';
import { cn } from '@/lib/utils';
import {
  ShoppingBasket,
  Menu,
  Sun,
  Moon,
  User,
  Search,
  ChevronRight,
  Instagram,
  Facebook,
  MessageCircle,
  Layers,
  Truck,
} from 'lucide-react';

export function Navbar() {
  const { setCartOpen, cartCount, setSearchOpen, setSearchQuery } = useAppStore();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inlineQuery, setInlineQuery] = useState('');
  const count = cartCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(inlineQuery.trim());
    router.push(
      inlineQuery.trim()
        ? `/catalogo?q=${encodeURIComponent(inlineQuery.trim())}`
        : '/catalogo'
    );
  };

  const mainLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/catalogo?novedades=true', label: 'Novedades' },
    { href: '/catalogo', label: 'Catálogo Completo' },
    { href: '/distribucion', label: 'Distribución' },
    { href: '/#contacto', label: 'Contacto' },
  ];

  return (
    <>
      <header className="w-full z-40 relative bg-background border-b border-border/50">
        {/* ─── 1. TOP UTILITY BAR (EL VIRREY STYLE - WARM CREAM) ─── */}
        <div className="bg-[#F9ECD6] dark:bg-stone-900 border-b border-amber-900/10 text-stone-700 dark:text-stone-300 text-xs">
          <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 sm:gap-5 font-medium truncate">
              <Link href="/#nosotros" className="hover:text-[#1a3c34] dark:hover:text-white transition-colors">
                Quiénes somos
              </Link>
              <Link href="/distribucion" className="hidden sm:inline hover:text-[#1a3c34] dark:hover:text-white transition-colors">
                Distribución
              </Link>
              <Link href="/#contacto" className="hover:text-[#1a3c34] dark:hover:text-white transition-colors">
                Contacto
              </Link>
              <a
                href="https://wa.me/51955637859"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1a3c34] dark:hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label="Cambiar tema"
                className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Sun className="size-3.5 scale-100 dark:scale-0 transition-transform" />
                <Moon className="size-3.5 scale-0 dark:scale-100 -mt-3.5 transition-transform" />
              </button>
              <Link
                href="/mi-cuenta"
                className="inline-flex items-center gap-1 font-semibold hover:text-[#1a3c34] dark:hover:text-white transition-colors"
              >
                <User className="size-3.5" />
                <span>Mi cuenta</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Spacer when middle bar becomes fixed on scroll */}
        {scrolled && <div className="h-[68px] sm:h-[82px]" aria-hidden="true" />}

        {/* ─── 2. MIDDLE BOOKSTORE HEADER (LOGO + SEARCH + MI COMPRA) ─── */}
        <div
          className={cn(
            'w-full transition-all duration-200',
            scrolled
              ? 'fixed top-0 inset-x-0 z-40 bg-[#1a3c34]/95 text-white backdrop-blur-md shadow-md py-2.5'
              : 'bg-background text-foreground py-3 sm:py-4'
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-6 px-3 sm:px-6 lg:px-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <img
                src="/logo.png"
                alt="Horizonte Libros"
                className={cn(
                  'size-8 sm:size-10 object-contain transition-transform group-hover:scale-105',
                  scrolled ? 'brightness-0 invert' : 'dark:invert'
                )}
              />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-base sm:text-xl leading-none tracking-tight">
                  Horizonte Libros
                </span>
                <span
                  className={cn(
                    'text-[9px] sm:text-[10px] uppercase tracking-widest font-semibold mt-0.5',
                    scrolled ? 'text-[#F9ECD6]/80' : 'text-muted-foreground'
                  )}
                >
                  Editorial &amp; Librería
                </span>
              </div>
            </Link>

            {/* Center Pill Search (Desktop) */}
            <div className="hidden md:flex flex-col flex-1 max-w-xl">
              <form onSubmit={handleSearchSubmit} className="flex w-full items-center">
                <input
                  type="text"
                  value={inlineQuery}
                  onChange={(e) => setInlineQuery(e.target.value)}
                  placeholder="Título, Autor o ISBN..."
                  className={cn(
                    'h-10 flex-1 rounded-l-full border px-4 text-sm focus:outline-none transition-colors',
                    scrolled
                      ? 'bg-white text-stone-900 border-transparent placeholder:text-stone-500'
                      : 'bg-muted/40 border-border text-foreground placeholder:text-muted-foreground focus:border-primary'
                  )}
                />
                <button
                  type="submit"
                  aria-label="Buscar libros"
                  className={cn(
                    'h-10 px-5 rounded-r-full flex items-center justify-center transition-colors cursor-pointer',
                    scrolled
                      ? 'bg-[#F9ECD6] text-[#1a3c34] hover:bg-amber-100'
                      : 'bg-[#1a3c34] text-white hover:bg-[#142e28]'
                  )}
                >
                  <Search className="size-4" />
                </button>
              </form>
              <div className="flex justify-end mt-1 pr-2">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className={cn(
                    'inline-flex items-center gap-0.5 text-[11px] font-medium hover:underline cursor-pointer',
                    scrolled ? 'text-[#F9ECD6]/90' : 'text-muted-foreground hover:text-primary'
                  )}
                >
                  <ChevronRight className="size-3" />
                  <span>Búsqueda avanzada (Ctrl+K)</span>
                </button>
              </div>
            </div>

            {/* Right Actions: Mobile Search, Cart ("Mi compra"), Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                aria-label="Buscar libros"
                className={cn('md:hidden size-9 rounded-full', scrolled && 'text-white hover:bg-white/15')}
              >
                <Search className="size-4" />
              </Button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Abrir carrito Mi compra"
                className={cn(
                  'relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                  scrolled
                    ? 'hover:bg-white/15 text-white'
                    : 'hover:bg-muted text-foreground'
                )}
              >
                <div className="relative">
                  <ShoppingBasket className={cn('size-6', scrolled ? 'text-[#F9ECD6]' : 'text-[#1a3c34] dark:text-emerald-400')} />
                  <span
                    className={cn(
                      'absolute -top-1.5 -right-2 inline-flex items-center justify-center size-4 rounded-full text-[10px] font-bold',
                      scrolled ? 'bg-[#F9ECD6] text-[#1a3c34]' : 'bg-[#1a3c34] text-white dark:bg-emerald-500 dark:text-stone-950'
                    )}
                  >
                    {count}
                  </span>
                </div>
                <span className="hidden sm:inline">Mi compra</span>
              </button>

              {/* Mobile Drawer */}
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Abrir menú"
                    className={cn('md:hidden size-9 rounded-lg', scrolled && 'text-white hover:bg-white/15')}
                  >
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-76 p-5 overflow-y-auto">
                  <div className="space-y-5 pt-2">
                    <div className="flex items-center gap-2.5 pb-3 border-b">
                      <img src="/logo.png" alt="Logo" className="size-7 object-contain dark:invert" />
                      <span className="font-serif font-bold text-base">Horizonte Libros</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {mainLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                            pathname === item.href ? 'bg-[#1a3c34] text-white' : 'hover:bg-muted'
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="pt-3 border-t">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-2 mb-2">
                        Colecciones Oficiales
                      </p>
                      <div className="grid grid-cols-1 gap-1">
                        {NAV_COLLECTIONS.map((col) => (
                          <Link
                            key={col.id}
                            href={`/catalogo?collection=${col.id}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium hover:bg-muted"
                          >
                            <Layers className="size-3.5 text-primary shrink-0" />
                            <span>{col.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="pt-3 border-t text-xs text-muted-foreground space-y-1 px-2">
                      <p className="font-semibold text-foreground flex items-center gap-1.5">
                        <Truck className="size-3.5 text-primary" /> Jirón Sucre 470, San Miguel
                      </p>
                      <p>WhatsApp: +51 955 637 859</p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* ─── 3. PRIMARY NAVIGATION BAR (#1a3c34 FOREST GREEN) ─── */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:block w-full bg-[#1a3c34] text-white"
        >
          <div className="mx-auto flex h-11 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1">
              <Link
                href="/"
                className="px-3 py-2 text-sm font-semibold text-white/95 hover:text-[#F9ECD6] transition-colors"
              >
                Inicio
              </Link>
              <NavbarCollectionsMenu />
              {mainLinks.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-3 py-2 text-sm font-semibold transition-colors',
                    pathname === item.href ? 'text-[#F9ECD6] underline underline-offset-4' : 'text-white/95 hover:text-[#F9ECD6]'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 text-white/90">
              <a
                href="https://facebook.com/editorial.horizonte"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Editorial Horizonte"
                className="hover:text-[#F9ECD6] transition-colors"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="https://instagram.com/editorialhorizonte"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Editorial Horizonte"
                className="hover:text-[#F9ECD6] transition-colors"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://wa.me/51955637859"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Editorial Horizonte"
                className="hover:text-[#F9ECD6] transition-colors"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>
        </nav>
      </header>

      <SearchModal />
    </>
  );
}
