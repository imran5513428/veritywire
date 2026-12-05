
import { articles } from "./articles";
import {
  urArticleTranslations,
  type ArticleTranslation,
} from "./article-translations-ur";

export type ArticleEdition = {
  en: (typeof articles)[number];
  ur?: ArticleTranslation;
};

export type ArticleBundle = {
  slug: string;
  editions: ArticleEdition;
};

export const articleBundles: ArticleBundle[] = articles.map((article) => ({
  slug: article.slug,
  editions: {
    en: article,
    ...(urArticleTranslations[article.slug]
      ? { ur: urArticleTranslations[article.slug] }
      : {}),
  },
}));

export function getArticleBundle(slug: string) {
  return articleBundles.find((bundle) => bundle.slug === slug);
}

export function getAvailableArticleLanguages(slug: string) {
  const bundle = getArticleBundle(slug);
  return bundle ? Object.keys(bundle.editions) : [];
}
