
import type { Article } from "./articles";
import type { ArticleTranslation } from "./article-translations-ur";

import perfectBundle from "./article-bundles/perfect-intelligent-media-ai-video-feed";
import quantumBundle from "./article-bundles/ai-encryption-quantum-security";
import chemistryBundle from "./article-bundles/ai-chemistry-lab-discovery";
import instagramBundle from "./article-bundles/instagram-ai-labels-tidal-music";
import agentsBundle from "./article-bundles/ai-agents-privacy-permissions";
import cursorBundle from "./article-bundles/cursor-grok-build-ai-coding";
import irisBundle from "./article-bundles/iris-living-neurons-humanoid-robot";
import stoppingPointBundle from "./article-bundles/ai-stopping-point-openai-anthropic";
import anthropicRiskBundle from "./article-bundles/anthropic-ai-risk-warnings-safety-delay";
import agentPermissionsBundle from "./article-bundles/ai-agents-permissions-who-decides";
import diabeticEyeBundle from "./article-bundles/google-ai-diabetic-eye-screening-million";
import skydiveBundle from "./article-bundles/openai-skydive-ai-controls-your-mac";
import cpcxBundle from "./article-bundles/connected-pakistan-cpcx-2026-islamabad";
import globalAISafetyBundle from "./article-bundles/who-controls-ai-global-safety";
import aiAgentsOffScriptBundle from "./article-bundles/when-ai-agents-go-off-script-human-control";

export type ArticleLanguage =
  | "en"
  | "ur"
  | "ar"
  | "es"
  | "fr"
  | "zh"
  | "hi"
  | "bn";

export type ArticleEdition = {
  en: Article;
} & Partial<Record<Exclude<ArticleLanguage, "en">, ArticleTranslation>>;

export type ArticleBundle = {
  slug: string;
  editions: ArticleEdition;
};

type AdditionalTranslationFile = {
  slug: string;
  editions: Partial<
    Record<Exclude<ArticleLanguage, "en">, ArticleTranslation>
  >;
};

const translationFiles = import.meta.glob(
  "./article-translations/*.json",
  { eager: true, import: "default" }
) as Record<string, AdditionalTranslationFile>;

const translationsBySlug = Object.values(translationFiles).reduce<
  Record<string, AdditionalTranslationFile["editions"]>
>((result, file) => {
  result[file.slug] = {
    ...(result[file.slug] ?? {}),
    ...file.editions
  };

  return result;
}, {});

const originalBundles: ArticleBundle[] = [
  perfectBundle,
  quantumBundle,
  chemistryBundle,
  instagramBundle,
  agentsBundle,
  cursorBundle,
  irisBundle,
  stoppingPointBundle,
  anthropicRiskBundle,
  agentPermissionsBundle,
  diabeticEyeBundle,
  skydiveBundle,
  cpcxBundle,
  globalAISafetyBundle,
  aiAgentsOffScriptBundle
];

export const articleBundles: ArticleBundle[] = originalBundles.map(
  (bundle) => ({
    ...bundle,
    editions: {
      ...bundle.editions,
      ...(translationsBySlug[bundle.slug] ?? {})
    }
  })
);

export function getArticleBundle(slug: string) {
  return articleBundles.find((bundle) => bundle.slug === slug);
}

export function getArticleEdition(
  bundle: ArticleBundle,
  lang: string
) {
  if (lang === "en") return bundle.editions.en;

  if (
    ["ur", "ar", "es", "fr", "zh", "hi", "bn"].includes(lang)
  ) {
    return bundle.editions[
      lang as Exclude<ArticleLanguage, "en">
    ];
  }

  return undefined;
}

export function getAvailableArticleLanguages(slug: string) {
  const bundle = getArticleBundle(slug);
  return bundle ? Object.keys(bundle.editions) : [];
}
