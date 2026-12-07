import type { BlogArticle } from './types'
import post0Pl from './lakierowanie-tworzyw-sztucznych'
import post0En from './lakierowanie-tworzyw-sztucznych-en'
import post0De from './lakierowanie-tworzyw-sztucznych-de'
import post1Pl from './powloka-pvd-sputtering-roznice'
import post1En from './powloka-pvd-sputtering-roznice-en'
import post1De from './powloka-pvd-sputtering-roznice-de'
import post2Pl from './chrom-szesciowartosciowy-metalizacja-prozniowa-alternatywa'
import post2En from './chrom-szesciowartosciowy-en'
import post2De from './chrom-szesciowartosciowy-de'

/** Wszystkie artykuły eksperckie (PL / EN / DE), posortowane od najnowszego. */
export const BLOG_POSTS: BlogArticle[] = [
  post0Pl,
  post0En,
  post0De,
  post1Pl,
  post1En,
  post1De,
  post2Pl,
  post2En,
  post2De,
].sort((a, b) => b.datePublished.localeCompare(a.datePublished))

export function getBlogPost(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function getBlogPostsByLang(lang: 'pl' | 'en' | 'de'): BlogArticle[] {
  return BLOG_POSTS.filter((p) => p.lang === lang)
}

export type { BlogArticle, ArticleBlock, BlogImageKey } from './types'
