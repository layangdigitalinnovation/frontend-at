import productsData from '@/data/products.json';
import categoriesData from '@/data/categories.json';
import articlesData from '@/data/articles.json';
import faqData from '@/data/faq.json';
import testimonialsData from '@/data/testimonials.json';

import { Product } from '@/types/product';
import { Category } from '@/types/category';
import { Article } from '@/types/article';
import { FAQCategory } from '@/types/faq';

export async function getAllProducts(): Promise<Product[]> {
  return productsData as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (productsData as Product[]).find((p) => p.slug === slug);
}

export async function getProductsByCategory(kategoriSlug: string): Promise<Product[]> {
  return (productsData as Product[]).filter((p) => p.kategoriSlug === kategoriSlug);
}

export async function getCategories(): Promise<Category[]> {
  return categoriesData as Category[];
}

export async function getAllArticles(): Promise<Article[]> {
  return articlesData as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return (articlesData as Article[]).find((a) => a.slug === slug);
}

export async function getFaqData(): Promise<FAQCategory[]> {
  return faqData as FAQCategory[];
}

export async function getTestimonialsData() {
  return testimonialsData;
}
