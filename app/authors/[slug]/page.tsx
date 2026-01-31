// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const authors = await getAllAuthors();
  return authors.map((author) => ({
    slug: author.slug,
  }));
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const posts = await getPostsByAuthor(author.id);

  return (
    <div className="container-blog py-12">
      {/* Author Header */}
      <header className="mb-12">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {author.metadata?.avatar && (
            <img
              src={`${author.metadata.avatar.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
              alt={author.metadata.name}
              width={128}
              height={128}
              className="rounded-full"
            />
          )}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              {author.metadata?.name || author.title}
            </h1>
            {author.metadata?.bio && (
              <p className="text-xl text-muted-foreground max-w-2xl mb-4">
                {author.metadata.bio}
              </p>
            )}
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {author.metadata?.twitter && (
                <a
                  href={`https://twitter.com/${author.metadata.twitter.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
              {author.metadata?.email && (
                <a
                  href={`mailto:${author.metadata.email}`}
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Author's Posts */}
      <section>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
          Articles by {author.metadata?.name || author.title}
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'}
        </p>
        {posts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} showAuthor={false} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No articles by this author yet.</p>
        )}
      </section>
    </div>
  );
}