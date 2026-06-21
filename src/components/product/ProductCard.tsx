import Link from 'next/link';
import NextImage from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Product } from '@/types/product';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const waLink = buildWhatsAppLink(product.nama, product.sku);
  const detailUrl = `/produk/${product.kategoriSlug}/${product.slug}`;

  return (
    <Card className="p-0 flex flex-col h-full overflow-hidden border-border/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group bg-white">
      <Link href={detailUrl} className="relative aspect-square sm:aspect-4/3 overflow-hidden block w-full bg-gray-50">
        {product.foto && product.foto.length > 0 ? (
          <NextImage 
            src={product.foto[0]} 
            alt={product.nama} 
            fill 
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-110" 
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <span className="font-mono text-sm">{product.sku}</span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-10">
          {product.status === 'tersedia' && (
            <Badge className="bg-emerald-500/90 text-white hover:bg-emerald-600 font-medium shadow-sm backdrop-blur-sm border-none">Tersedia</Badge>
          )}
          {product.unggulan && (
            <Badge className="bg-orange-500/90 text-white hover:bg-orange-600 font-medium shadow-sm backdrop-blur-sm border-none">Unggulan</Badge>
          )}
        </div>
      </Link>
      
      <CardContent className="flex-1 p-5 flex flex-col">
        <div className="mb-2">
          <span className="text-xs font-mono text-text-secondary uppercase tracking-wider">{product.sku}</span>
        </div>
        <Link href={detailUrl} className="hover:text-accent transition-colors">
          <h3 className="font-heading font-bold text-lg text-text-primary line-clamp-2 leading-tight mb-3">
            {product.nama}
          </h3>
        </Link>
        <p className="text-sm text-text-secondary line-clamp-3 mb-4">
          {product.deskripsiSingkat}
        </p>
        
        {/* Material Tags */}
        <div className="flex flex-wrap gap-1 mt-auto">
          {product.material.map((mat) => (
            <Badge key={mat} variant="outline" className="text-[10px] font-mono border-gray-200 text-gray-500">
              {mat}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="p-5 flex gap-2 border-t border-gray-100/50 mt-auto">
        <Link 
          href={detailUrl}
          className={cn(
            buttonVariants({ variant: "secondary" }), 
            "flex-1 bg-primary text-white hover:bg-orange-500 hover:text-white transition-colors font-medium border border-transparent shadow-sm"
          )}
        >
          Detail
        </Link>
        <Link 
          href={waLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "default" }), 
            "flex-[1.5] bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md hover:shadow-lg transition-all gap-2"
          )}
        >
          <MessageCircle className="w-4 h-4" />
          Tanya Harga
        </Link>
      </CardFooter>
    </Card>
  );
}
