import { create } from 'zustand';

interface ProductFilterState {
  searchQuery: string;
  selectedMaterials: string[];
  sortBy: 'terbaru' | 'a-z' | 'populer';
  
  setSearchQuery: (query: string) => void;
  toggleMaterial: (material: string) => void;
  setSortBy: (sort: 'terbaru' | 'a-z' | 'populer') => void;
  resetFilters: () => void;
}

export const useProductFilterStore = create<ProductFilterState>((set) => ({
  searchQuery: '',
  selectedMaterials: [],
  sortBy: 'terbaru',
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleMaterial: (material) => set((state) => ({
    selectedMaterials: state.selectedMaterials.includes(material)
      ? state.selectedMaterials.filter(m => m !== material)
      : [...state.selectedMaterials, material]
  })),
  
  setSortBy: (sort) => set({ sortBy: sort }),
  
  resetFilters: () => set({ searchQuery: '', selectedMaterials: [], sortBy: 'terbaru' })
}));
