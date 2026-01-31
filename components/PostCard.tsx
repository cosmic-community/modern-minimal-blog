import Link from 'next/link';
import { BlogPost } from '@/types';
import CategoryBadge from './CategoryBadge';

interface PostCardProps {
  post: BlogPost;
  showAuthor?: boolean;
}

export default function PostCard({ post, showAuthor = true }: PostCardProps) {
  const author = post.metadata?.author;
  const categories = post.metadata?.categories || [];
  const publishedDate = post.metadata?.published_date
    ? new Date(post.metadata.published_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`}>
        {/* Image */}
        {post.metadata?.featured_image && (
          <div className="relative overflow-hidden rounded-lg mb-4 aspect-[16/10]">
            <img
              src={`${post.metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {categories.map((category) => (
              <CategoryBadge key={category.id} category={category} size="small" />
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-semibold tracking-tight mb-2 group-hover:text-accent transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.metadata?.excerpt && (
          <p className="text-muted-foreground line-clamp-2 mb-4">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          {showAuthor && author && (
            <>
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=48&h=48&fit=crop&auto=format,compress`}
                  alt={author.metadata.name || author.title}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              )}
              <span>{author.metadata?.name || author.title}</span>
              <span className="text-border">•</span>
            </>
          )}
          {publishedDate && <time>{publishedDate}</time>}
          {post.metadata?.read_time && (
            <>
              <span className="text-border">•</span>
              <span>{post.metadata.read_time} min</span>
            </>
          )}
        </div>
      </Link>
    </article>
  );
}