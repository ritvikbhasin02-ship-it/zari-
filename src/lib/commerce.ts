import { collections, type Collection } from "@/data/collections";
import { products, type FullProduct as Product } from "@/data/products";

/**
 * Commerce data layer. Reads local data today.
 * TODO_REAL_DATA: swap these functions for a Shopify Storefront API adapter
 * once the real catalogue exists. Keep the signatures stable.
 */

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export async function getCollection(slug: string): Promise<Collection | undefined> {
  return collections.find((c) => c.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCollection(collectionSlug: string): Promise<Product[]> {
  return products.filter((p) => p.collection === collectionSlug);
}

export async function getRelatedProducts(slug: string, limit = 4): Promise<Product[]> {
  const current = products.find((p) => p.slug === slug);
  if (!current) return [];
  const same = products.filter((p) => p.slug !== slug && p.collection === current.collection);
  const others = products.filter((p) => p.slug !== slug && p.collection !== current.collection);
  return [...same, ...others].slice(0, limit);
}
