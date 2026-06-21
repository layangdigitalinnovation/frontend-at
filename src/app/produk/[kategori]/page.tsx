import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategories, getProductsByCategory, getAllProducts } from '@/lib/data-source';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductSearch } from '@/components/product/ProductSearch';
import { ProductFilter } from '@/components/product/ProductFilter';
import { ChevronRight } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{
    kategori: string;
  }>;
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const params = await props.params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === params.kategori);

  if (!category) {
    return { title: 'Kategori Tidak Ditemukan' };
  }

  return {
    title: `${category.nama} | PT. Anugrah Teknik`,
    description: category.deskripsi,
  };
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((cat) => ({
    kategori: cat.slug,
  }));
}

export default async function KategoriProdukPage(props: CategoryPageProps) {
  const params = await props.params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === params.kategori);

  if (!category) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const products = await getProductsByCategory(params.kategori);
  
  // Get materials available in this category
  const materials = Array.from(new Set(products.flatMap((p) => p.material))).sort();

  return (
    <div className="bg-background-alt min-h-screen py-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center text-sm text-text-secondary mb-8 gap-y-2">
          <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/produk" className="hover:text-primary transition-colors">Katalog Produk</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-text-primary font-medium">{category.nama}</span>
        </nav>

        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">{category.nama}</h1>
          <p className="text-text-secondary max-w-3xl">{category.deskripsi}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-1/4 shrink-0 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border">
              <h3 className="font-heading font-bold text-lg text-primary mb-4 pb-2 border-b border-gray-100">Kategori</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/produk" className="block py-2 text-text-secondary hover:text-primary transition-colors">
                    Semua Produk ({allProducts.length})
                  </Link>
                </li>
                {categories.map((cat) => {
                  const count = allProducts.filter(p => p.kategoriSlug === cat.slug).length;
                  const isActive = cat.slug === params.kategori;
                  return (
                    <li key={cat.slug}>
                      <Link 
                        href={`/produk/${cat.slug}`} 
                        className={`block py-2 transition-colors ${
                          isActive ? 'text-accent font-medium' : 'text-text-secondary hover:text-primary'
                        }`}
                      >
                        {cat.nama} <span className="text-gray-400 text-sm">({count})</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {materials.length > 0 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-border">
                <ProductFilter availableMaterials={materials} />
              </div>
            )}
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <ProductSearch />
            <ProductGrid products={products} />
          </main>
        </div>
      </div>
    </div>
  );
}
