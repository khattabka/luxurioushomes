'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface CabinGalleryProps {
  images: string[];
  cabinName: string;
}

export default function CabinGallery({ images, cabinName }: CabinGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[480px] md:h-[560px]">
        {/* Main Image */}
        <div
          className="col-span-4 md:col-span-2 row-span-2 relative overflow-hidden rounded-l-xl cursor-pointer group"
          onClick={() => { setActiveIndex(0); setLightboxOpen(true); }}
        >
          <Image
            src={images[0]}
            alt={`${cabinName} main view`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <ZoomIn size={32} className="text-stone-900 dark:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* Secondary Images */}
        {images.slice(1, 4).map((img, idx) => (
          <div
            key={idx}
            className={`relative overflow-hidden cursor-pointer group ${
              idx === 2 ? 'rounded-br-xl' : idx === 0 ? 'rounded-tr-xl' : ''
            }`}
            onClick={() => { setActiveIndex(idx + 1); setLightboxOpen(true); }}
          >
            <Image
              src={img}
              alt={`${cabinName} view ${idx + 2}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
              <ZoomIn size={20} className="text-stone-900 dark:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {/* Show All button on last image */}
            {idx === 2 && images.length > 4 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-stone-900 dark:text-white text-sm font-semibold">+{images.length - 4} more</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-stone-900 dark:text-white hover:text-amber-300 transition-colors z-10"
          >
            <X size={28} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-10 text-stone-900 dark:text-white hover:text-amber-300 transition-colors z-10 p-2"
          >
            <ChevronLeft size={40} />
          </button>

          <div
            className="relative w-full max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${cabinName} image ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-10 text-stone-900 dark:text-white hover:text-amber-300 transition-colors z-10 p-2"
          >
            <ChevronRight size={40} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setActiveIndex(idx); }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === activeIndex ? 'bg-amber-400' : 'bg-stone-600'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
