import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types/product';
import { ProductCard } from '@/components/product/ProductCard';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products || products.length === 0) return null;

  // We only show up to 4 featured products on home
  const displayProducts = products.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Produk Unggulan</h2>
            <p className="text-text-secondary">
              Temukan produk karet industri terbaik kami yang telah dipercaya oleh berbagai perusahaan di Indonesia.
            </p>
          </div>
          <Link 
            href="/produk" 
            className="group flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors shrink-0"
          >
            Lihat Semua Produk
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
