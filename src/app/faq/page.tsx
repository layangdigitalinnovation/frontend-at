import { Metadata } from 'next';
import Link from 'next/link';
import { getFaqData } from '@/lib/data-source';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle, MessageSquare, PhoneCall } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'FAQ - Pertanyaan Umum | PT. Anugrah Teknik',
  description: 'Temukan jawaban untuk pertanyaan umum seputar produk, pemesanan, dan layanan PT. Anugrah Teknik.',
};

export default async function FaqPage() {
  const faqData = await getFaqData();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 1. Hero Header Section */}
      <section className="relative bg-[#0B1120] text-white pt-24 pb-40 overflow-hidden isolate">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-accent/20 to-transparent blur-[100px] opacity-40 mix-blend-screen pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-6 leading-tight">
            Pertanyaan Umum <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">
              (FAQ)
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Temukan jawaban cepat atas pertanyaan yang sering diajukan seputar produk, layanan custom, pemesanan, dan pengiriman kami.
          </p>
        </div>
      </section>

      {/* 2. FAQ Content Section */}
      <section className="container mx-auto px-4 md:px-6 relative z-20 -mt-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqData.map((category, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 md:p-10 shadow-[0_10px_40px_rgb(0,0,0,0.06)] border border-gray-100">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                  <HelpCircle className="w-7 h-7" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary">
                  {category.kategori}
                </h2>
              </div>
              
              <Accordion className="w-full space-y-4">
                {category.items.map((item, itemIndex) => (
                  <AccordionItem 
                    key={itemIndex} 
                    value={`item-${index}-${itemIndex}`} 
                    className="border border-gray-100 rounded-2xl px-6 bg-gray-50/50 hover:border-accent/30 hover:bg-white transition-all duration-300"
                  >
                    <AccordionTrigger className="text-left font-bold text-text-primary hover:text-accent transition-colors py-5 hover:no-underline">
                      {item.pertanyaan}
                    </AccordionTrigger>
                    <AccordionContent className="text-text-secondary leading-relaxed pb-6 text-base">
                      {item.jawaban}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* 3. Modern CTA Section */}
          <div className="mt-16 bg-gradient-to-br from-[#0f2452] to-primary rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden isolate border border-primary/20">
            {/* CTA Decorative */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-accent/40 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-64 h-64 bg-orange-500/30 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-white/10 shadow-inner">
                <MessageSquare className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black font-heading text-white mb-6">
                Tidak Menemukan Jawaban?
              </h3>
              <p className="text-gray-300 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
                Tim spesialis kami selalu siap membantu Anda mendiskusikan kebutuhan teknis, pembuatan barang custom, maupun konsultasi material yang paling tepat.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  href="/kontak" 
                  className={cn(buttonVariants({ size: "lg" }), "bg-accent hover:bg-orange-600 text-white rounded-full px-8 shadow-[0_0_20px_rgba(234,88,12,0.3)] gap-3 font-bold text-base h-14")}
                >
                  <PhoneCall className="w-5 h-5" />
                  Hubungi Tim Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
