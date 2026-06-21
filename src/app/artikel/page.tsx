import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getAllArticles } from '@/lib/data-source';
import { ArticleCard } from '@/components/article/ArticleCard';

export const metadata: Metadata = {
  title: 'Artikel & Berita | PT. Anugrah Teknik',
  description: 'Berita, panduan, dan tips teknis seputar industri karet dari pakarnya.',
};

export default async function ArtikelPage() {
  const articles = await getAllArticles();
  
  // Sort articles by date descending
  const sortedArticles = [...articles].sort((a, b) => 
    new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 1. Hero Header Section */}
      <section className="relative bg-[#0B1120] text-white pt-24 pb-40 overflow-hidden isolate">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-accent/20 to-transparent blur-[100px] opacity-40 mix-blend-screen pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-6 leading-tight">
            Artikel & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Berita Terkini</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Kumpulan panduan teknis, tips industri, dan informasi terbaru seputar produk karet dari tim ahli PT. Anugrah Teknik.
          </p>
        </div>
      </section>

      {/* 2. Content Grid */}
      <section className="container mx-auto px-4 md:px-6 relative z-20 -mt-24">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-300 mb-8 bg-[#111827]/80 backdrop-blur-md w-fit px-5 py-2.5 rounded-full border border-white/10 shadow-lg">
          <Link href="/" className="hover:text-accent transition-colors">Beranda</Link>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-500" />
          <span className="text-white font-medium">Artikel & Berita</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} priority={index === 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
