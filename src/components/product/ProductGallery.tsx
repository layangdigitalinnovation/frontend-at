'use client';

import { useState } from 'react';
import NextImage from 'next/image';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // If no images provided, use a placeholder
  const displayImages = images && images.length > 0 ? images : ['/placeholder.jpg'];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-4/3 md:aspect-square overflow-hidden rounded-xl bg-gray-50 border border-border w-full block">
        {displayImages[0] !== '/placeholder.jpg' ? (
          <NextImage
            src={displayImages[activeIndex]}
            alt={productName}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-400">
            <span className="text-sm font-mono">{displayImages[activeIndex]}</span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all ${
                activeIndex === idx ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100 bg-gray-50'
              }`}
            >
              <div className="relative w-full h-full bg-gray-100 flex items-center justify-center text-[10px] font-mono text-gray-400">
                {displayImages[0] !== '/placeholder.jpg' ? (
                  <NextImage
                    src={img}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                ) : (
                  <span className="z-10 relative">Thumb {idx + 1}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
