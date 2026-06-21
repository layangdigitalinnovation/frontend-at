import Link from 'next/link';
import NextImage from 'next/image';
import { Calendar, ArrowRight } from 'lucide-react';
import { Article } from '@/types/article';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
}

export function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const date = new Date(article.tanggal);
  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);

  return (
    <Card className="p-0 overflow-hidden border-border/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full bg-white">
      <Link href={`/artikel/${article.slug}`} className="relative aspect-video overflow-hidden bg-gray-100 block w-full">
        <NextImage
          src={article.thumbnail}
          alt={article.judul}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        <div className="absolute top-4 left-4 z-10">
          <Badge className="bg-accent hover:bg-orange-600 text-white shadow-md border-transparent px-3 py-1 backdrop-blur-md">
            {article.kategori}
          </Badge>
        </div>
      </Link>
      
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex items-center text-sm text-gray-500 mb-4 gap-2 font-medium">
          <Calendar className="w-4 h-4 text-accent" />
          <time dateTime={article.tanggal}>{formattedDate}</time>
        </div>
        
        <Link href={`/artikel/${article.slug}`} className="group-hover:text-accent transition-colors">
          <h3 className="text-xl font-bold font-heading text-primary leading-tight mb-3 line-clamp-2">
            {article.judul}
          </h3>
        </Link>
        
        <p className="text-text-secondary line-clamp-3 mb-6 flex-1 leading-relaxed">
          {article.ringkasan}
        </p>
        
        <Link 
          href={`/artikel/${article.slug}`}
          className="inline-flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors mt-auto w-fit"
        >
          Baca Selengkapnya
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
        </Link>
      </CardContent>
    </Card>
  );
}
