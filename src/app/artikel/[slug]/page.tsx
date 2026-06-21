import { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Calendar, User, Share2, ArrowLeft } from 'lucide-react';
import { getArticleBySlug, getAllArticles } from '@/lib/data-source';
import { ArticleCard } from '@/components/article/ArticleCard';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ArticleDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(props: ArticleDetailPageProps): Promise<Metadata> {
  const params = await props.params;
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    return { title: 'Artikel Tidak Ditemukan' };
  }

  return {
    title: `${article.judul} | PT. Anugrah Teknik`,
    description: article.ringkasan,
  };
}

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage(props: ArticleDetailPageProps) {
  const params = await props.params;
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const allArticles = await getAllArticles();
  const relatedArticles = allArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(article.tanggal));

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Hero Section */}
      <div className="bg-primary-medium/5 py-12 md:py-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-6 space-y-4">
              <Link 
                href="/artikel"
                className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Kembali ke Daftar Artikel
              </Link>
              
              <nav className="flex flex-wrap items-center text-sm text-text-secondary gap-y-2">
                <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
                <ChevronRight className="w-4 h-4 mx-2" />
                <Link href="/artikel" className="hover:text-primary transition-colors">Artikel</Link>
                <ChevronRight className="w-4 h-4 mx-2" />
                <span className="text-text-primary font-medium truncate max-w-[200px] md:max-w-none">
                  {article.judul}
                </span>
              </nav>
            </div>

            <div className="space-y-6">
              <Badge className="bg-accent text-white hover:bg-accent border-transparent">
                {article.kategori}
              </Badge>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-primary leading-tight">
                {article.judul}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary pt-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{article.penulis}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={article.tanggal}>{formattedDate}</time>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-10 md:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Main Content */}
          <article className="lg:col-span-8 max-w-4xl">
            {/* Thumbnail */}
            <div className="aspect-[21/9] md:aspect-video w-full rounded-3xl overflow-hidden bg-gray-100 mb-12 shadow-xl border border-gray-100 relative group">
               <NextImage
                 src={article.thumbnail}
                 alt={article.judul}
                 fill
                 priority
                 className="object-cover transition-transform duration-700 group-hover:scale-105"
                 sizes="(max-width: 768px) 100vw, 800px"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>

            {/* Article Body */}
            <div className="prose prose-lg md:prose-xl text-text-secondary max-w-none mb-12">
              <p className="lead text-xl text-text-primary font-medium mb-8">
                {article.ringkasan}
              </p>
              
              <p>{article.konten}</p>
              
              {/* Dummy additional content to make it look like a real article */}
              <h2>Pentingnya Memilih Material yang Tepat</h2>
              <p>
                Dalam aplikasi industri, kesalahan dalam pemilihan material karet dapat berakibat fatal.
                Mulai dari kebocoran pada sistem hidrolik hingga kerusakan mesin yang membutuhkan biaya
                perbaikan yang sangat tinggi. Oleh karena itu, konsultasi dengan ahlinya sangat disarankan.
              </p>
              
              <ul>
                <li>Memahami tekanan dan suhu operasional alat.</li>
                <li>Mengetahui bahan kimia yang berinteraksi dengan material.</li>
                <li>Menyesuaikan dengan budget tanpa mengorbankan keamanan.</li>
              </ul>
              
              <p>
                Hubungi tim Anugrah Teknik untuk mendapatkan rekomendasi material yang paling tepat
                untuk kebutuhan spesifik Anda.
              </p>
            </div>

            {/* Share & CTA inside article */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-border">
              <div className="flex items-center gap-4">
                <span className="font-medium text-primary">Bagikan artikel:</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-gray-300 text-gray-600 hover:text-primary hover:border-primary">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <Link 
                href="/kontak"
                className={cn(buttonVariants(), "bg-primary hover:bg-primary-medium text-white")}
              >
                Konsultasi dengan Ahli Kami
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-10">
            <div className="bg-background-alt rounded-2xl p-8 border border-border sticky top-24">
              <h3 className="text-xl font-bold font-heading text-primary mb-6 pb-4 border-b border-gray-200">
                Artikel Terbaru
              </h3>
              
              <div className="space-y-6">
                {relatedArticles.map((rel) => (
                  <Link key={rel.id} href={`/artikel/${rel.slug}`} className="group block">
                    <h4 className="font-bold text-text-primary group-hover:text-accent transition-colors line-clamp-2 mb-2">
                      {rel.judul}
                    </h4>
                    <div className="flex items-center text-xs text-text-secondary gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(rel.tanggal))}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <Link 
                  href="/artikel" 
                  className="text-accent font-medium hover:underline flex items-center text-sm"
                >
                  Lihat Semua Artikel <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
