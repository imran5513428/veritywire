
import type { Article } from "./articles";
import type { ArticleTranslation } from "./article-translations-ur";

import quantumBundle from "./article-bundles/ai-encryption-quantum-security";
import chemistryBundle from "./article-bundles/ai-chemistry-lab-discovery";
import instagramBundle from "./article-bundles/instagram-ai-labels-tidal-music";
import agentsBundle from "./article-bundles/ai-agents-privacy-permissions";
import cursorBundle from "./article-bundles/cursor-grok-build-ai-coding";

export type ArticleEdition = {
  en: Article;
  ur?: ArticleTranslation;
};

export type ArticleBundle = {
  slug: string;
  editions: ArticleEdition;
};

export const articleBundles: ArticleBundle[] = [
  quantumBundle,
  chemistryBundle,
  instagramBundle,
  agentsBundle,
  cursorBundle,
];

export function getArticleBundle(slug: string) {
  return articleBundles.find((bundle) => bundle.slug === slug);
}

export function getAvailableArticleLanguages(slug: string) {
  const bundle = getArticleBundle(slug);
  return bundle ? Object.keys(bundle.editions) : [];
}
