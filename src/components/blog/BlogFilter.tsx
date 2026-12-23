import { Search } from 'lucide-react';
import { blogCategories } from '../../data/blogs';
import type { BlogCategory } from '../../types/blog';

interface BlogFilterProps {
  selectedCategory: BlogCategory;
  onCategoryChange: (category: BlogCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function BlogFilter({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: BlogFilterProps) {
  return (
    <div className="filters">
      <div>
        {blogCategories.map((category) => (
          <button
            type="button"
            key={category}
            className={category === selectedCategory ? 'selected' : ''}
            aria-pressed={category === selectedCategory}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <label>
        <Search size={19} />
        <input
          placeholder="Search articles"
          aria-label="Search articles"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
    </div>
  );
}
