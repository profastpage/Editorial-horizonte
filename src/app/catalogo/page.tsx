import { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { CatalogSection } from '@/components/catalog';
import { Footer } from '@/components/footer';
import { CartPanel } from '@/components/cart';
import { CheckoutDialog } from '@/components/checkout';
import { getSanityBooks } from '@/lib/sanity';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Catálogo de Libros',
  description:
    'Catálogo completo de obras de José María Arguedas, César Vallejo, literatura peruana, historia, poesía y ciencias sociales.',
};

export default async function CatalogoPage() {
  const books = await getSanityBooks();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 pt-8 pb-16">
        <CatalogSection isSubpage={true} initialBooks={books} />
      </main>
      <Footer />
      <CartPanel />
      <CheckoutDialog />
    </div>
  );
}
