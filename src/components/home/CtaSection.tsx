import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { buildGeneralWhatsAppLink } from '@/lib/whatsapp';

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-accent relative overflow-hidden text-white">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-black opacity-5 rounded-full translate-y-1/3 -translate-x-1/4" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading">
            Butuh Produk Karet Custom?
          </h2>
          <p className="text-lg md:text-xl text-white/90">
            Tim ahli kami siap membantu Anda dari tahap desain hingga produksi massal. Konsultasikan kebutuhan spesifik industri Anda sekarang.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href={buildGeneralWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto h-14 px-8 bg-whatsapp hover:bg-whatsapp-hover text-white text-[15px] font-bold tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all gap-2")}
            >
              <MessageCircle className="w-5 h-5" />
              Konsultasi via WhatsApp
            </Link>
            <Link 
              href="/kontak"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto h-14 px-8 bg-transparent border-2 border-white text-white hover:bg-white hover:text-accent text-[15px] font-bold tracking-wide transition-all")}
            >
              Hubungi via Email
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
