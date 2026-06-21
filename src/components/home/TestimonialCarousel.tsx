'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  nama: string;
  perusahaan: string;
  foto: string;
  isi: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-primary-medium/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Apa Kata Mereka?</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Kepercayaan klien adalah kebanggaan kami. Berikut adalah pengalaman mereka bekerja sama dengan Anugrah Teknik.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((testi, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
                      <CardContent className="p-6 md:p-8 flex flex-col h-full relative">
                        <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                        
                        <div className="flex gap-1 mb-4 text-accent">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        
                        <p className="text-text-secondary italic mb-8 flex-1 relative z-10 leading-relaxed">
                          "{testi.isi}"
                        </p>
                        
                        <div className="flex items-center gap-4 mt-auto">
                          <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0">
                            {/* Replace with next/image in real implementation */}
                            <div className="w-full h-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                              {testi.nama.charAt(0)}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-bold font-heading text-primary text-sm">{testi.nama}</h4>
                            <p className="text-xs text-text-secondary">{testi.perusahaan}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="static transform-none" />
              <CarouselNext className="static transform-none" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
