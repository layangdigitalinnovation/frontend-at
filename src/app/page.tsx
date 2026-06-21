import { HeroSection } from '@/components/home/HeroSection';
import { StatsCounter } from '@/components/home/StatsCounter';
import { FeatureCards } from '@/components/home/FeatureCards';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { TestimonialCarousel } from '@/components/home/TestimonialCarousel';
import { CtaSection } from '@/components/home/CtaSection';
import { PartnerLogos } from '@/components/home/PartnerLogos';
import { getAllProducts, getTestimonialsData } from '@/lib/data-source';

export default async function Home() {
  const products = await getAllProducts();
  const testimonials = await getTestimonialsData();
  
  // Filter only featured products
  const featuredProducts = products.filter(p => p.unggulan);

  return (
    <>
      <HeroSection />
      <StatsCounter />
      <FeatureCards />
      <FeaturedProducts products={featuredProducts} />
      <TestimonialCarousel testimonials={testimonials} />
      <CtaSection />
      <PartnerLogos />
    </>
  );
}
