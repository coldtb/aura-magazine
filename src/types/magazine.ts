export type Language = "mn" | "en";

export type EpistemicKind = "science" | "philosophy" | "spiritual" | "practice";

export type CategorySlug =
  | "yoga"
  | "meditation"
  | "subconscious-mind"
  | "energy-consciousness"
  | "breathwork"
  | "spiritual-philosophy"
  | "holistic-living"
  | "mind-neuroscience";

export type IssueSectionSlug =
  | "section-01-yoga"
  | "section-02-meditation"
  | "section-03-subconscious"
  | "section-04-energy-consciousness"
  | "section-05-holistic-living";

export interface CategoryInfo {
  slug: CategorySlug;
  number: string;
  titleMn: string;
  titleEn: string;
  descriptionMn: string;
  descriptionEn: string;
  image: string;
}

export interface ArticleSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface ArticleReference {
  title: string;
  source: string;
  url: string;
}

export interface ReflectionExercise {
  title: string;
  duration: string;
  steps: string[];
  note: string;
}

export interface Article {
  slug: string;
  issueNumber: string;
  issueSection: IssueSectionSlug;
  issueSectionLabel: string;
  orderInIssue: number;
  category: CategorySlug;
  epistemic: EpistemicKind;
  epistemicLabel: string;
  title: string;
  titleEn: string;
  subtitle: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  readingTimeMinutes: number;
  heroImage: string;
  heroAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  pullQuote: string;
  featured?: boolean;
  sections: ArticleSectionBlock[];
  reflection?: ReflectionExercise;
  references: ArticleReference[];
  relatedSlugs: string[];
  tags: string[];
}

export interface DailyQuote {
  id: string;
  textMn: string;
  textEn: string;
  author: string;
  context: string;
}
