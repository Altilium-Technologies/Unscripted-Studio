import { useState } from 'react';
import { articles } from '../../data/blogs';
import type { BlogCategory } from '../../types/blog';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';
import { BlogCard } from './BlogCard';
import { BlogFilter } from './BlogFilter';

interface BlogSectionProps {
  preview?: boolean;
}

export function BlogSection({ preview = false }: BlogSectionProps) {
  const [category, setCategory] = useState<BlogCategory>('All');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.toLowerCase();
  const visibleArticles = preview
    ? articles.slice(0, 3)
    : articles.filter(
      (article) =>
        (category === 'All' || article.category === category) &&
        `${article.title} ${article.summary}`
          .toLowerCase()
          .includes(normalizedQuery),
    );

  return (
    <section className="wrap section">
      <SectionHeading
        title={preview ? 'Stories, Ideas & Insights' : 'Explore the blog'}
        description="Ideas to help your next production stand out."
      >
        {preview && (
          <Button secondary to="/blog">
            View All Articles
          </Button>
        )}
      </SectionHeading>

      {!preview && (
        <BlogFilter
          selectedCategory={category}
          onCategoryChange={setCategory}
          searchQuery={query}
          onSearchChange={setQuery}
        />
      )}

      <div className="blog-grid">
        {visibleArticles.map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>

      {visibleArticles.length === 0 && <p>No matching articles.</p>}
    </section>
  );
}
