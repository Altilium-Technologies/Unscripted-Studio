import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { StudioImage } from '../components/common/StudioImage';
import { articles } from '../data/blogs';
import { useSEO } from '../hooks/useSEO';
import { NotFound } from './NotFound';

export function BlogDetails() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  useSEO({
    title: article ? article.title : 'Page Not Found',
    description: article
      ? article.summary
      : 'The requested page could not be found.',
  });

  if (!article) {
    return <NotFound />;
  }

  return (
    <article className="article wrap">
      <Link to="/blog" className="textlink">
        Back to all articles
      </Link>
      <div className="meta">
        <span>{article.category}</span>
        <time>{article.date}</time>
        <span>Sample article</span>
      </div>
      <h1>{article.title}</h1>
      <p className="lead">{article.summary}</p>
      <StudioImage
        name={article.image}
        alt={`${article.title} editorial image`}
        eager
      />
      <div className="article-body">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        <Button>Book Your Session</Button>
      </div>
    </article>
  );
}
