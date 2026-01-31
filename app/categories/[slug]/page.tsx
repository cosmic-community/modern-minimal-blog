// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getPostsByCategory, getAllCategories } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';
import CategoryBadge from '@/components/CategoryBadge';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(category.id);

  return (
    <div className="container-blog py-12">
      {/* Header */}
      <header className="mb-12">
        <CategoryBadge category={category} size="large" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-4 mb-4">
          {category.metadata?.name || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="text-xl text-muted-foreground max-w-2xl">
            {category.metadata.description}
          </p>
        )}
      </header>

      {/* Posts */}
      <section>
        <p className="text-sm text-muted-foreground mb-6">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'}
        </p>
        {posts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No articles in this category yet.</p>
        )}
      </section>
    </div>
  );
}