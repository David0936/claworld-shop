import Link from 'next/link';
import type { UpdateArticle } from '@/types/update';

const categoryLabel: Record<string, string> = {
  announcement: '📢 Official',
  release: '🆕 New Release',
  tutorial: '📖 Tutorial',
  tool: '🛠 Tools',
  inspiration: '💡 Inspiration',
};

const categoryColor: Record<string, string> = {
  announcement: '#FF385C',
  release: '#3498DB',
  tutorial: '#2ECC71',
  tool: '#9B59B6',
  inspiration: '#F39C12',
};

interface UpdateCardProps {
  article: UpdateArticle;
  variant?: 'default' | 'featured';
}

export default function UpdateCard({ article, variant = 'default' }: UpdateCardProps) {
  const date = new Date(article.publishTime).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  if (variant === 'featured') {
    return (
      <Link href={`/updates/${article.slug}`} className="update-card update-card-featured">
        <div className="update-card-img">
          <img src={article.coverImage} alt={article.title} />
        </div>
        <div className="update-card-body">
          <span
            className="update-card-category"
            style={{ color: categoryColor[article.category] }}
          >
            {categoryLabel[article.category]}
          </span>
          <h3 className="update-card-title">{article.title}</h3>
          <p className="update-card-summary">{article.summary}</p>
          <div className="update-card-footer">
            <span className="update-card-date">{date}</span>
            <span className="update-card-time">{article.readingTime} min read</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/updates/${article.slug}`} className="update-card">
      <div className="update-card-img">
        <img src={article.coverImage} alt={article.title} />
      </div>
      <div className="update-card-body">
        <span
          className="update-card-category"
          style={{ color: categoryColor[article.category] }}
        >
          {categoryLabel[article.category]}
        </span>
        <h3 className="update-card-title">{article.title}</h3>
        <p className="update-card-summary">{article.summary}</p>
        <div className="update-card-footer">
          <span className="update-card-date">{date}</span>
          <span className="update-card-time">{article.readingTime} min</span>
        </div>
      </div>
    </Link>
  );
}
