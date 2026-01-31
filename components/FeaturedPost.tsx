import Link from 'next/link';
import { BlogPost } from '@/types';
import CategoryBadge from './CategoryBadge';

interface FeaturedPostProps {
  post: BlogPost;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const author = post.metadata?.author;
  const categories = post.metadata?.categories || [];
  const publishedDate = post.metadata?.published_date
    ? new Date(post.metadata.published_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          {post.metadata?.featured_image && (
            <div className="relative overflow-hidden rounded-xl aspect-[16/10]">
              <img
                src={`${post.metadata.featured_image.imgix_url}?w=1200&h=750&fit=crop&auto=format,compress`}
                alt={post.title}
                width={600}
                height={375}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )}

          {/* Content */}
          <div>
            {/* Categories */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((category) => (
                  <CategoryBadge key={category.id} category={category} />
                ))}
              </div>
            )}

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 group-hover:text-accent transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            {post.metadata?.excerpt && (
              <p className="text-muted-foreground text-lg mb-6 line-clamp-3">
                {post.metadata.excerpt}
              </p>
            )}

            {/* Meta */}
            <div className="flex items-center gap-4 text-muted-foreground">
              {author && (
                <div className="flex items-center gap-3">
                  {author.metadata?.avatar && (
                    <img
                      src={`${author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                      alt={author.metadata.name || author.title}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  )}
                  <span className="font-medium">{author.metadata?.name || author.title}</span>
                </div>
              )}
              {publishedDate && (
                <>
                  <span className="text-border">•</span>
                  <time>{publishedDate}</time>
                </>
              )}
              {post.metadata?.read_time && (
                <>
                  <span className="text-border">•</span>
                  <span>{post.metadata.read_time} min read</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}