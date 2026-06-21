'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildGeneralWhatsAppLink } from '@/lib/whatsapp';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const images = [
  '/images/products/product-1.jpeg',
  '/images/products/product-5.jpeg',
  '/images/products/product-7.jpeg',
];

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0B1120]">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <NextImage
              src={images[currentImageIndex]}
              alt="Produk Karet Industri"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/80 to-[#0B1120]/40" />
        <div className="absolute inset-0 bg-[url('/pattern-grid.svg')] opacity-10 mix-blend-overlay" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 -mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-white drop-shadow-2xl">
              Solusi <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Produk Karet</span><br className="hidden md:block"/> Industri Terpercaya
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Menyediakan berbagai macam kebutuhan karet industri berkualitas tinggi dengan layanan custom manufaktur presisi tinggi.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8">
              <Link 
                href="/produk"
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto h-14 px-10 bg-accent hover:bg-orange-600 text-white font-bold text-[16px] tracking-wide shadow-[0_0_30px_rgba(234,88,12,0.4)] hover:shadow-[0_0_40px_rgba(234,88,12,0.6)] hover:-translate-y-1 transition-all rounded-full")}
              >
                Eksplorasi Produk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                href={buildGeneralWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto h-14 px-10 bg-primary hover:bg-orange-600 border-none text-white font-bold text-[16px] tracking-wide shadow-[0_0_30px_rgba(15,36,82,0.4)] hover:shadow-[0_0_40px_rgba(234,88,12,0.6)] hover:-translate-y-1 transition-all rounded-full")}
              >
                Konsultasi Gratis
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 cursor-pointer hover:text-accent transition-colors"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <div className="w-7 h-12 border-2 border-gray-400 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-3 bg-accent rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
