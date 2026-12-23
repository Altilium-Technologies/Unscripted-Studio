import type { StudioPhotoKey } from './service';

export type BlogCategory =
  | 'All'
  | 'Podcasting'
  | 'Production'
  | 'Content Creation';

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  image: StudioPhotoKey;
  summary: string;
  sections: readonly BlogSection[];
}
