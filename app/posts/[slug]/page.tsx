// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllPosts } from '@/lib/cosmic';
import MarkdownContent from '@/components/MarkdownContent';
import CategoryBadge from '@/components/CategoryBadge';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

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
    <article className="container-blog py-12">
      {/* Header */}
      <header className="mb-12">
        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <CategoryBadge key={category.id} category={category} />
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          {author && (
            <Link
              href={`/authors/${author.slug}`}
              className="flex items-center gap-3 hover:text-foreground transition-colors"
            >
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={author.metadata.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              )}
              <span className="font-medium">{author.metadata?.name || author.title}</span>
            </Link>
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
      </header>

      {/* Featured Image */}
      {post.metadata?.featured_image && (
        <figure className="mb-12 -mx-4 sm:mx-0">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={400}
            className="w-full rounded-lg sm:rounded-xl"
          />
        </figure>
      )}

      {/* Content */}
      <div className="prose-blog">
        <MarkdownContent content={post.metadata?.content || ''} />
      </div>

      {/* Author Bio */}
      {author && (
        <footer className="mt-16 pt-8 border-t border-border">
          <Link
            href={`/authors/${author.slug}`}
            className="flex items-start gap-4 group"
          >
            {author.metadata?.avatar && (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                alt={author.metadata.name}
                width={64}
                height={64}
                className="rounded-full"
              />
            )}
            <div>
              <p className="font-semibold group-hover:text-accent transition-colors">
                {author.metadata?.name || author.title}
              </p>
              {author.metadata?.bio && (
                <p className="text-muted-foreground mt-1 line-clamp-2">
                  {author.metadata.bio}
                </p>
              )}
            </div>
          </Link>
        </footer>
      )}
    </article>
  );
}