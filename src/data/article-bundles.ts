import { articles } from "./articles";
import {
  urArticleTranslations,
  type ArticleTranslation,
} from "./article-translations-ur";
import instagramBundle from "./article-bundles/instagram-ai-labels-tidal-music";
import agentsBundle from "./article-bundles/ai-agents-privacy-permissions";
import cursorBundle from "./article-bundles/cursor-grok-build-ai-coding";

export type ArticleEdition = {
  en: (typeof articles)[number];
  ur?: ArticleTranslation;
};

export type ArticleBundle = {
  slug: string;
  editions: ArticleEdition;
};

const existingBundles: ArticleBundle[] = articles
  .filter(
    (article) =>
      article.slug !== "instagram-ai-labels-tidal-music" &&
      article.slug !== "ai-agents-privacy-permissions" &&
      article.slug !== "cursor-grok-build-ai-coding"
  )
  .map((article) => ({
    slug: article.slug,
    editions: {
      en: article,
      ...(urArticleTranslations[article.slug]
        ? { ur: urArticleTranslations[article.slug] }
        : {}),
    },
  }));

export const articleBundles: ArticleBundle[] = [
  ...existingBundles,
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