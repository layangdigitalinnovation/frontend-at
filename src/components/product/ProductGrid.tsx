'use client';

import { useMemo } from 'react';
import { Product } from '@/types/product';
import { ProductCard } from '@/components/product/ProductCard';
import { useProductFilterStore } from '@/store/useProductFilterStore';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const { searchQuery, selectedMaterials, sortBy } = useProductFilterStore();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.nama.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query)
      );
    }

    // Filter by materials
    if (selectedMaterials.length > 0) {
      result = result.filter((p) =>
        p.material.some((m) => selectedMaterials.includes(m))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'a-z') {
        return a.nama.localeCompare(b.nama);
      } else if (sortBy === 'terbaru') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'populer') {
        // Just mocking populer by placing unggulan first
        if (a.unggulan && !b.unggulan) return -1;
        if (!a.unggulan && b.unggulan) return 1;
        return 0;
      }
      return 0;
    });

    return result;
  }, [products, searchQuery, selectedMaterials, sortBy]);

  if (filteredProducts.length === 0) {
    return (
      <div className="py-12 text-center bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada produk yang ditemukan</h3>
        <p className="text-gray-500">Silakan ubah kata kunci pencarian atau filter yang digunakan.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProducts.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} />
      ))}
    </div>
  );
}
