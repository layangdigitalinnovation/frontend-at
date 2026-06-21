import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, ArrowLeft, MessageCircle, FileText, Settings, Layers } from 'lucide-react';
import { getProductBySlug, getAllProducts, getCategories } from '@/lib/data-source';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductSpecTable } from '@/components/product/ProductSpecTable';
import { ProductCard } from '@/components/product/ProductCard';
import { QuotationForm } from '@/components/forms/QuotationForm';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface ProductDetailPageProps {
  params: Promise<{
    kategori: string;
    slug: string;
  }>;
}

export async function generateMetadata(props: ProductDetailPageProps): Promise<Metadata> {
  const params = await props.params;
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return { title: 'Produk Tidak Ditemukan' };
  }

  return {
    title: `${product.nama} | PT. Anugrah Teknik`,
    description: product.deskripsiSingkat,
  };
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    kategori: product.kategoriSlug,
    slug: product.slug,
  }));
}

export default async function ProductDetailPage(props: ProductDetailPageProps) {
  const params = await props.params;
  const product = await getProductBySlug(params.slug);
  
  // Verify product and category match
  if (!product || product.kategoriSlug !== params.kategori) {
    notFound();
  }

  const categories = await getCategories();
  const category = categories.find((c) => c.slug === product.kategoriSlug);
  
  const allProducts = await getAllProducts();
  
  // Get related products based on productTerkait IDs or just same category
  let relatedProducts = allProducts.filter(p => product.produkTerkait.includes(p.id));
  if (relatedProducts.length === 0) {
    relatedProducts = allProducts
      .filter(p => p.kategoriSlug === product.kategoriSlug && p.id !== product.id)
      .slice(0, 4);
  }

  const waLink = buildWhatsAppLink(product.nama, product.sku);

  return (
    <div className="bg-background-alt min-h-screen py-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb & Back Button */}
        <div className="mb-8 space-y-4">
          <Link 
            href={`/produk/${product.kategoriSlug}`}
            className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Katalog
          </Link>
          
          <nav className="flex flex-wrap items-center text-sm text-text-secondary gap-y-2">
            <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/produk" className="hover:text-primary transition-colors">Katalog Produk</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href={`/produk/${product.kategoriSlug}`} className="hover:text-primary transition-colors">{category?.nama || 'Kategori'}</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-text-primary font-medium truncate max-w-[200px] md:max-w-none">{product.nama}</span>
          </nav>
        </div>

        {/* Product Top Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-border p-6 md:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="w-full">
              <ProductGallery images={product.foto} productName={product.nama} />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200 font-medium px-3 py-1 text-xs uppercase tracking-wider shadow-sm">
                  SKU: {product.sku}
                </Badge>
                {product.status === 'tersedia' ? (
                  <Badge className="bg-emerald-500/90 text-white hover:bg-emerald-600 border-transparent font-medium px-3 py-1 shadow-sm">Tersedia</Badge>
                ) : (
                  <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 font-medium px-3 py-1 shadow-sm">Hubungi Kami</Badge>
                )}
                {product.unggulan && (
                  <Badge className="bg-orange-500/90 text-white hover:bg-orange-600 font-medium px-3 py-1 shadow-sm border-none">Unggulan</Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold font-heading text-primary leading-tight mb-4">
                {product.nama}
              </h1>

              <div className="flex flex-wrap gap-2 mb-6">
                {product.material.map((mat) => (
                  <Badge key={mat} variant="outline" className="font-mono text-xs border-gray-300 text-gray-600 bg-gray-50">
                    Material: {mat}
                  </Badge>
                ))}
              </div>

              <div className="prose prose-sm md:prose-base text-text-secondary max-w-none mb-8">
                <p>{product.deskripsiLengkap}</p>
              </div>

              {/* CTAs */}
              <div className="mt-auto space-y-4 pt-6 border-t border-gray-100">
                <Link 
                  href={waLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "w-full h-14 bg-whatsapp hover:bg-whatsapp-hover text-white text-[15px] shadow-md transition-all gap-2")}
                >
                  <MessageCircle className="w-5 h-5" />
                  Pesan via WhatsApp
                </Link>
                
                <p className="text-center text-sm text-gray-500">
                  Respon cepat selama jam kerja operasional.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info Tabs/Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2 space-y-10">
            {/* Spesifikasi */}
            <section>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Settings className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-primary">Spesifikasi Teknis</h2>
              </div>
              <ProductSpecTable spesifikasi={product.spesifikasi} />
            </section>

            {/* Aplikasi */}
            <section>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Layers className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-primary">Industri & Aplikasi</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.aplikasi.map((app, index) => (
                  <div key={index} className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-700 shadow-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    {app}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Quotation Form Sidebar */}
          <aside className="lg:col-span-1">
            <Card className="sticky top-24 border-border shadow-md bg-white overflow-hidden">
              <div className="bg-primary px-6 py-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Minta Penawaran Harga
                </h3>
              </div>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-6">
                  Isi form di bawah ini untuk mendapatkan penawaran harga resmi (Quotation) untuk produk ini.
                </p>
                <QuotationForm productName={product.nama} productSku={product.sku} />
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-12 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold font-heading text-primary">Produk Terkait</h2>
              <Link href={`/produk/${product.kategoriSlug}`} className="text-accent hover:text-accent/80 font-medium text-sm flex items-center transition-colors">
                Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
