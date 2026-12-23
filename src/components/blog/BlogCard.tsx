import { Link } from 'react-router-dom';
import type { BlogArticle } from '../../types/blog';
import { StudioImage } from '../common/StudioImage';

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  const articlePath = `/blog/${article.slug}`;

  return (
    <article className="blog-card">
      <Link to={articlePath} className="media">
        <StudioImage
          name={article.image}
          alt={`${article.title} editorial image`}
        />
      </Link>
      <div className="card-content">
        <div className="meta">
          <span>{article.category}</span>
          <time>{article.date}</time>
        </div>
        <h3>
          <Link to={articlePath}>{article.title}</Link>
        </h3>
        <p>{article.summary}</p>
        <Link className="textlink" to={articlePath}>
          Read More
        </Link>
      </div>
    </article>
  );
}
