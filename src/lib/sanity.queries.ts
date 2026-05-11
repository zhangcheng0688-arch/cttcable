import { defineQuery } from 'groq';
import { client } from './sanity';
import { products as fallbackProducts, categories as fallbackCategories } from './products';
import { company as fallbackCompany } from './company';

// GROQ Queries
export const productsQuery = defineQuery(`*[_type == "product"] | order(order asc) {
  _id,
  name,
  slug,
  "categorySlug": category->slug.current,
  "categoryName": category->name,
  description,
  features,
  applications,
  specifications,
  image,
  order
}`);

export const productBySlugQuery = defineQuery(`*[_type == "product" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  "categorySlug": category->slug.current,
  "categoryName": category->name,
  description,
  features,
  applications,
  specifications,
  image,
  order
}`);

export const categoriesQuery = defineQuery(`*[_type == "category"] | order(order asc) {
  _id,
  name,
  slug,
  order
}`);

export const companyInfoQuery = defineQuery(`*[_type == "companyInfo"][0]`);

// Helper to get localized value
export function localized(obj: Record<string, string> | null | undefined, lang: string = 'en'): string {
  if (!obj) return '';
  return obj[lang] || obj['en'] || '';
}

// Fetch with fallback
export async function getProducts(lang: string = 'en') {
  try {
    const sanityProducts = await client.fetch(productsQuery);
    if (sanityProducts && sanityProducts.length > 0) {
      return sanityProducts.map((p: Record<string, any>) => ({
        ...fallbackProducts.find(fp => fp.slug === p.slug.current) || fallbackProducts[0],
        name: localized(p.name, lang),
        description: localized(p.description, lang),
        features: p.features?.map((f: Record<string, string>) => localized(f, lang)) || [],
        applications: p.applications?.map((a: Record<string, string>) => localized(a, lang)) || [],
        specifications: p.specifications?.map((s: Record<string, any>) => ({
          label: localized(s.label, lang),
          value: localized(s.value, lang),
        })) || [],
      }));
    }
  } catch (e) {
    console.warn('Sanity fetch failed, using fallback data:', e);
  }
  return fallbackProducts;
}

export async function getProductBySlug(slug: string, lang: string = 'en') {
  try {
    const p: Record<string, any> | null = await client.fetch(productBySlugQuery, { slug });
    if (p) {
      return {
        ...p,
        name: localized(p.name, lang),
        description: localized(p.description, lang),
        features: p.features?.map((f: Record<string, string>) => localized(f, lang)) || [],
        applications: p.applications?.map((a: Record<string, string>) => localized(a, lang)) || [],
        specifications: p.specifications?.map((s: Record<string, any>) => ({
          label: localized(s.label, lang),
          value: localized(s.value, lang),
        })) || [],
      };
    }
  } catch (e) {
    console.warn('Sanity fetch failed, using fallback data:', e);
  }
  return fallbackProducts.find(p => p.slug === slug);
}

export async function getCategories(lang: string = 'en') {
  try {
    const sanityCats: Record<string, any>[] | null = await client.fetch(categoriesQuery);
    if (sanityCats && sanityCats.length > 0) {
      return sanityCats.map((c: Record<string, any>) => ({
        name: localized(c.name, lang),
        slug: c.slug?.current || '',
      }));
    }
  } catch (e) {
    console.warn('Sanity fetch failed, using fallback categories:', e);
  }
  return fallbackCategories;
}

export async function getCompanyInfo() {
  try {
    const info: Record<string, any> | null = await client.fetch(companyInfoQuery);
    if (info) {
      return {
        ...fallbackCompany,
        ...info,
      };
    }
  } catch (e) {
    console.warn('Sanity fetch failed, using fallback company info:', e);
  }
  return fallbackCompany;
}
