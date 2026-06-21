'use client';

import { useProductFilterStore } from '@/store/useProductFilterStore';
import { Badge } from '@/components/ui/badge';

interface ProductFilterProps {
  availableMaterials: string[];
}

export function ProductFilter({ availableMaterials }: ProductFilterProps) {
  const { selectedMaterials, toggleMaterial, sortBy, setSortBy } = useProductFilterStore();

  return (
    <div className="space-y-8">
      {/* Sort Options */}
      <div>
        <h3 className="font-heading font-semibold text-lg text-primary mb-3">Urutkan</h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="w-full md:w-auto p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
        >
          <option value="terbaru">Terbaru</option>
          <option value="a-z">Nama A-Z</option>
          <option value="populer">Paling Populer</option>
        </select>
      </div>

      {/* Material Filters */}
      {availableMaterials.length > 0 && (
        <div>
          <h3 className="font-heading font-semibold text-lg text-primary mb-3">Material</h3>
          <div className="flex flex-wrap gap-2">
            {availableMaterials.map((material) => {
              const isSelected = selectedMaterials.includes(material);
              return (
                <button
                  key={material}
                  onClick={() => toggleMaterial(material)}
                  className="focus:outline-none"
                >
                  <Badge 
                    variant={isSelected ? "default" : "outline"} 
                    className={`text-sm px-3 py-1 cursor-pointer transition-colors ${
                      isSelected 
                        ? "bg-accent hover:bg-accent/90 text-white border-transparent" 
                        : "bg-white text-gray-600 hover:bg-gray-100 border-gray-300"
                    }`}
                  >
                    {material}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
