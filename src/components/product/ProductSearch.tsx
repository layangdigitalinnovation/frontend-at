'use client';

import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useProductFilterStore } from '@/store/useProductFilterStore';

export function ProductSearch() {
  const { searchQuery, setSearchQuery } = useProductFilterStore();

  return (
    <div className="relative mb-8 max-w-md">
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Cari nama atau kode produk..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10 py-6 text-base border-gray-300 focus-visible:ring-primary shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
