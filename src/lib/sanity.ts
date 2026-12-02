import { getAllBooks } from '@/lib/books';
import type { BookWithDetails } from '@/lib/types';

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '8498igue';
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

interface SanityBookDoc {
  _id: string;
  legacyId?: string;
  title: string;
  slug?: { current?: string };
  authorName?: string;
  collectionId?: string;
  series?: string;
  originType?: string;
  price: number;
  stockDisponible?: number;
  coverImageUrl?: string;
  coverUrl?: string;
  isbn?: string;
  pages?: number;
  year?: number;
  formatDescription?: string;
  synopsis?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isActive?: boolean;
}

function mapSanityBook(doc: SanityBookDoc): BookWithDetails {
  const id = doc.legacyId || doc._id;
  const slug = doc.slug?.current || id;
  const authorName = doc.authorName || 'Editorial Horizonte';
  const coverUrl = doc.coverImageUrl || doc.coverUrl || null;

  return {
    id,
    title: doc.title,
    slug,
    isbn: doc.isbn || null,
    originType: doc.originType === 'TERCERO' ? 'TERCERO' : 'PROPIO',
    publisherId: null,
    collectionId: doc.collectionId || null,
    series: doc.series || null,
    price: Number(doc.price) || 0,
    coverUrl,
    pages: doc.pages || null,
    year: doc.year || null,
    formatDescription: doc.formatDescription || null,
    synopsis: doc.synopsis || null,
    isFeatured: Boolean(doc.isFeatured),
    isNew: Boolean(doc.isNew),
    isActive: doc.isActive !== false,
    authors: [
      {
        authorId: `author-${id}`,
        order: 1,
        author: { id: `author-${id}`, name: authorName, nationality: null },
      },
    ],
    categories: [],
    publisher: null,
    totalStock: typeof doc.stockDisponible === 'number' ? doc.stockDisponible : 10,
  };
}

export async function getSanityBooks(): Promise<BookWithDetails[]> {
  try {
    const query = encodeURIComponent(
      `*[_type == "book" && isActive != false]{
        _id, legacyId, title, slug, authorName, collectionId, series,
        originType, price, stockDisponible, coverUrl, isbn, pages, year,
        formatDescription, synopsis, isNew, isFeatured, isActive,
        "coverImageUrl": coverImage.asset->url
      }`
    );
    const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${query}`;
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) return getAllBooks();
    const json = await res.json();
    const docs: SanityBookDoc[] = json.result || [];
    if (docs.length === 0) return getAllBooks();
    return docs.map(mapSanityBook);
  } catch {
    return getAllBooks();
  }
}

export async function getSanityBookBySlug(slug: string): Promise<BookWithDetails | null> {
  const books = await getSanityBooks();
  const decoded = decodeURIComponent(slug);
  return books.find((b) => b.slug === decoded || b.slug === slug) || null;
}
