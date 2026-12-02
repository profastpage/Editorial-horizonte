import { Navbar } from '@/components/navbar';
import { HomeRows } from '@/components/home-rows';
import { HomeAllBooks } from '@/components/home-all-books';
import { AboutSection } from '@/components/about';
import { ContactSection } from '@/components/contact-section';
import { NewsletterCta } from '@/components/newsletter-cta';
import { Footer } from '@/components/footer';
import { CartPanel } from '@/components/cart';
import { CheckoutDialog } from '@/components/checkout';
import { getSanityBooks } from '@/lib/sanity';
import type { BookWithDetails } from '@/lib/types';

export const revalidate = 30;

function sortWithCoversFirst(list: BookWithDetails[]): BookWithDetails[] {
  return [...list].sort((a, b) => (b.coverUrl ? 1 : 0) - (a.coverUrl ? 1 : 0));
}

export default async function Home() {
  const books = await getSanityBooks();

  const allSorted = sortWithCoversFirst(books);
  const novedades = sortWithCoversFirst(books.filter((b) => b.isNew));
  const arguedas = sortWithCoversFirst(books.filter((b) => b.collectionId === 'cjma'));
  const narrativa = sortWithCoversFirst(books.filter((b) => b.collectionId === 'cn'));
  const ensayo = sortWithCoversFirst(books.filter((b) => b.collectionId === 'ce'));
  const poesiaYOtros = sortWithCoversFirst(
    books.filter((b) =>
      ['cp', 'ccv', 'cij'].includes(b.collectionId || '')
    )
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 pt-2 sm:pt-4">
        <HomeRows
          novedades={novedades}
          arguedas={arguedas}
          narrativa={narrativa}
          ensayo={ensayo}
          poesiaYOtros={poesiaYOtros}
        />
        <HomeAllBooks books={allSorted} />
        <AboutSection />
        <ContactSection />
      </main>
      <NewsletterCta />
      <Footer />
      <CartPanel />
      <CheckoutDialog />
    </div>
  );
}
