import { MetadataRoute } from 'next';
import { getAllProducts, getCategories, getAllArticles } from '@/lib/data-source';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.anugrah-teknik.co.id';

  // Static routes
  const staticRoutes = [
    '',
    '/tentang-kami',
    '/produk',
    '/artikel',
    '/faq',
    '/kontak',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Categories
  const categories = await getCategories();
  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/produk/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Products
  const products = await getAllProducts();
  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/produk/${product.kategoriSlug}/${product.slug}`,
    lastModified: new Date(product.createdAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Articles
  const articles = await getAllArticles();
  const articleRoutes = articles.map((article) => ({
    url: `${baseUrl}/artikel/${article.slug}`,
    lastModified: new Date(article.tanggal),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...articleRoutes];
}
