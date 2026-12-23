import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface SEOOptions {
  title: string;
  description: string;
}

export function useSEO({ title, description }: SEOOptions): void {
  useEffect(() => {
    const fullTitle = `${title} | ${siteConfig.name}`;
    document.title = fullTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', fullTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
  }, [title, description]);
}
