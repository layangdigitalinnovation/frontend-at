import { Metadata } from 'next';
import Link from 'next/link';
import { getAllProducts, getCategories } from '@/lib/data-source';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductSearch } from '@/components/product/ProductSearch';
import { ProductFilter } from '@/components/product/ProductFilter';
import { ChevronRight, LayoutGrid, SlidersHorizontal, PackageSearch } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Katalog Produk | PT. Anugrah Teknik',
  description: 'Temukan berbagai macam produk karet industri berkualitas dari PT. Anugrah Teknik.',
};

export default async function KatalogProduk() {
  const products = await getAllProducts();
  const categories = await getCategories();

  // Extract all unique materials from products
  const materials = Array.from(new Set(products.flatMap((p) => p.material))).sort();

  return (
    <div className="bg-gray-50/50 min-h-screen pb-20">
      {/* 1. Sleek Top Banner Style */}
      <section className="bg-white border-b border-gray-200 pt-8 pb-10 shadow-sm relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center text-sm text-text-secondary mb-6 font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
            <span className="text-accent">Katalog Produk</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 mb-4 px-3 py-1 border-transparent font-semibold shadow-none">
                <PackageSearch className="w-4 h-4 mr-2" /> Eksplorasi Produk
              </Badge>
              <h1 className="text-3xl md:text-5xl font-black font-heading text-primary tracking-tight mb-4">
                Katalog Produk Resmi
              </h1>
              <p className="text-text-secondary text-lg leading-relaxed">
                Temukan {products.length}+ solusi karet industri berkualitas standar pabrik. Dari seal, gasket, hingga custom order, kami siap menyediakannya.
              </p>
            </div>
            
            {/* Top Search - Marketplace Style */}
            <div className="w-full md:w-[400px] shrink-0 mt-4 md:mt-0">
               <ProductSearch />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid & Sidebar */}
      <div className="container mx-auto px-4 md:px-6 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-[280px] shrink-0 space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100/80 sticky top-24">
              
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                <h3 className="font-heading font-bold text-lg text-primary">Filter Etalase</h3>
              </div>

              {/* Categories Section */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm text-gray-900 mb-4 uppercase tracking-wider">Kategori</h4>
                <ul className="space-y-1">
                  <li>
                    <Link href="/produk" className="flex items-center justify-between py-2 px-3 rounded-lg bg-primary/5 text-primary font-bold transition-colors">
                      <span className="flex items-center gap-2">
                        <LayoutGrid className="w-4 h-4" /> Semua
                      </span>
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-md text-xs">{products.length}</span>
                    </Link>
                  </li>
                  {categories.map((cat) => {
                    const count = products.filter(p => p.kategoriSlug === cat.slug).length;
                    return (
                      <li key={cat.slug}>
                        <Link 
                          href={`/produk/${cat.slug}`} 
                          className="flex items-center justify-between py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors group font-medium"
                        >
                          <span className="truncate">{cat.nama}</span>
                          <span className="bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary px-2 py-0.5 rounded-md text-xs transition-colors">
                            {count}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Materials Filter (Using existing ProductFilter) */}
              <div className="pt-6 border-t border-gray-100">
                <ProductFilter availableMaterials={materials} />
              </div>
              
            </div>
          </aside>

          {/* Main Product Grid */}
          <main className="flex-1">
            {/* Header controls (Sorting simulation) */}
            <div className="bg-white p-4 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100/80 mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-gray-500 font-medium">
                Menampilkan <strong className="text-primary">{products.length}</strong> produk
              </p>
              
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500 font-medium hidden sm:inline">Urutkan:</span>
                <select className="bg-gray-50 border border-gray-200 text-gray-700 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer font-medium">
                  <option>Terbaru</option>
                  <option>Terpopuler</option>
                  <option>Harga Tertinggi</option>
                  <option>Harga Terendah</option>
                </select>
              </div>
            </div>

            <ProductGrid products={products} />
          </main>
        </div>
      </div>
    </div>
  );
}
