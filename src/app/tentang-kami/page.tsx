import { Metadata } from 'next';
import NextImage from 'next/image';
import { Target, Lightbulb, Shield, ThumbsUp, Users, Truck, ArrowRight, Award, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Tentang Kami | PT. Anugrah Teknik',
  description: 'Profil perusahaan PT. Anugrah Teknik, penyedia produk karet industri terkemuka di Indonesia.',
};

export default function TentangKamiPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section - Modern Dark Gradient */}
      <section className="relative bg-[#0B1120] text-white pt-24 pb-32 overflow-hidden isolate">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] opacity-60 mix-blend-screen" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-primary/40 rounded-full blur-[100px] opacity-50 mix-blend-screen" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-6 leading-tight">
            Pelopor Solusi Karet Industri <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">
              Terbaik di Indonesia
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Sejak 2010, PT. Anugrah Teknik telah menjadi tulang punggung dari berbagai sektor industri dengan menyediakan produk karet berkualitas, presisi, dan tahan lama.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/produk" className={cn(buttonVariants({ size: "lg" }), "bg-accent hover:bg-orange-600 text-white shadow-lg shadow-accent/20 rounded-full px-8")}>
              Lihat Katalog Produk
            </Link>
            <Link href="/kontak" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm")}>
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Sejarah & Profil - Split Layout overlapping image */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            {/* Left: Images */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative aspect-[4/5] sm:aspect-square md:aspect-[4/3] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <NextImage
                  src="/images/products/product-5.jpeg"
                  alt="Pabrik PT Anugrah Teknik"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -right-8 md:-right-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px] hidden sm:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <Award className="w-6 h-6" />
                  </div>
                </div>
                <h4 className="text-3xl font-black text-primary">15+</h4>
                <p className="text-sm text-text-secondary font-medium">Tahun Pengalaman</p>
              </div>
            </div>

            {/* Right: Content */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-sm font-bold text-accent uppercase tracking-wider mb-2">Sejarah Kami</h2>
                <h3 className="text-3xl md:text-5xl font-bold font-heading text-primary leading-tight">
                  Berinovasi dari Masa ke Masa
                </h3>
              </div>
              <div className="prose prose-lg text-text-secondary">
                <p className="text-gray-600 leading-relaxed text-lg">
                  Didirikan pada tahun 2010 berawal dari workshop sederhana di Jakarta. Dedikasi kami terhadap <strong className="text-primary font-bold">kualitas tanpa kompromi</strong> telah membawa PT. Anugrah Teknik menjadi salah satu produsen dan supplier produk karet industri nomor satu di Indonesia.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Kami memahami bahwa komponen karet mungkin berukuran kecil, namun perannya sangat krusial dalam menjaga operasional mesin bernilai miliaran rupiah. Oleh karena itu, kami memastikan setiap produk yang keluar dari fasilitas kami telah melewati uji kontrol kualitas yang ketat.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                <div>
                  <h4 className="text-4xl font-black text-primary mb-1">500+</h4>
                  <p className="text-gray-500 font-medium">Klien Aktif</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-primary mb-1">10k+</h4>
                  <p className="text-gray-500 font-medium">Produk Terjual</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Visi Misi - Sleek Dark Cards Section */}
      <section className="py-20 md:py-32 bg-[#080d1a] relative isolate">
        {/* Background Accents */}
        <div className="absolute inset-0 bg-primary/95 mix-blend-multiply" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">Visi & Misi</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Tujuan mulia yang menjadi kompas bagi setiap langkah dan keputusan bisnis kami.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Visi */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors duration-500">
              <CardContent className="p-10 md:p-14 text-center space-y-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center rotate-3 shadow-inner">
                  <Lightbulb className="w-12 h-12 -rotate-3" />
                </div>
                <h3 className="text-3xl font-bold font-heading text-white">Visi Kami</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Menjadi penyedia solusi karet industri terkemuka di Asia Tenggara yang dikenal karena kualitas, inovasi, dan integritas tanpa kompromi.
                </p>
              </CardContent>
            </Card>
            
            {/* Misi */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors duration-500">
              <CardContent className="p-10 md:p-14 text-center space-y-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-500/20 to-orange-600/20 text-orange-400 rounded-2xl flex items-center justify-center -rotate-3 shadow-inner">
                  <Target className="w-12 h-12 rotate-3" />
                </div>
                <h3 className="text-3xl font-bold font-heading text-white">Misi Kami</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Menghasilkan produk berkualitas tinggi dengan efisiensi maksimal, memberikan pelayanan prima, dan terus berinovasi mengikuti perkembangan teknologi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Keunggulan - Hoverable Grid */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-accent uppercase tracking-wider mb-2">Nilai Lebih Kami</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-heading text-primary leading-tight">
                Mengapa Memilih Anugrah Teknik?
              </h3>
            </div>
            <p className="text-text-secondary max-w-md text-lg">
              Keunggulan kompetitif yang membedakan kami dari yang lain dan membuat ratusan perusahaan setia menjadi mitra kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Shield, title: "Kualitas Material", desc: "Menggunakan bahan baku grade tertinggi yang tahan aus, cuaca, dan bahan kimia keras." },
              { icon: Users, title: "Tenaga Ahli", desc: "Didukung oleh teknisi berpengalaman puluhan tahun dalam formulasi dan molding karet." },
              { icon: Truck, title: "Distribusi Cepat", desc: "Jaringan logistik solid yang menjamin pengiriman tepat waktu ke seluruh pelosok Nusantara." },
              { icon: ThumbsUp, title: "Presisi Tinggi", desc: "Toleransi ukuran yang sangat ketat untuk kebutuhan presisi industri tingkat tinggi." },
              { icon: Clock, title: "Respon Cepat", desc: "Dukungan pelanggan responsif untuk menanggapi kebutuhan mendesak operasional Anda." },
              { icon: Target, title: "Custom Order", desc: "Kemampuan memproduksi desain custom yang rumit dan spesifik sesuai gambar kerja Anda." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="group flex gap-6 p-8 rounded-2xl bg-white border border-gray-200 hover:border-accent/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-14 h-14 shrink-0 bg-gray-50 group-hover:bg-accent/10 text-primary group-hover:text-accent rounded-xl flex items-center justify-center transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-heading text-primary mb-3 group-hover:text-accent transition-colors">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
