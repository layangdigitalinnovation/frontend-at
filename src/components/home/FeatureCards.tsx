import { ShieldCheck, Truck, BadgeDollarSign, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const FEATURES = [
  {
    title: 'Kualitas Terjamin',
    description: 'Material karet pilihan dengan standar mutu internasional yang teruji durabilitasnya untuk kondisi ekstrem.',
    icon: ShieldCheck,
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Dukungan logistik handal untuk memastikan produk sampai tepat waktu di lokasi proyek Anda.',
    icon: Truck,
  },
  {
    title: 'Harga Kompetitif',
    description: 'Menawarkan harga langsung dari pabrik terbaik tanpa kompromi pada spesifikasi produk.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Layanan Custom',
    description: 'Manufaktur karet cetak khusus sesuai dengan spesifikasi, ukuran, dan gambar teknis mesin Anda.',
    icon: Wrench,
  },
];

export function FeatureCards() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-gray-50 border-y border-gray-200">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-[url('/pattern-grid.svg')] opacity-[0.03] invert" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-black font-heading text-primary mb-6 tracking-tight">
            Mengapa <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">Memilih Kami?</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Komitmen kami adalah memberikan nilai tambah terbaik, efisiensi waktu, dan jaminan keamanan bagi operasional mesin dan industri Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group relative border border-gray-200 shadow-sm hover:shadow-[0_10px_40px_rgba(234,88,12,0.1)] hover:-translate-y-2 transition-all duration-500 bg-white overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50/50 group-hover:from-accent/5 group-hover:to-transparent transition-all duration-500" />
                
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-accent shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 group-hover:bg-accent group-hover:text-white group-hover:border-accent">
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-6xl font-black text-gray-100 select-none transition-all duration-500 group-hover:text-accent/10 group-hover:-translate-x-2 group-hover:translate-y-2">
                      0{index + 1}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-bold font-heading text-primary group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <p className="text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors duration-300">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
