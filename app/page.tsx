import { getAllPosts, getFeaturedPosts, getAllCategories } from '@/lib/cosmic';
import FeaturedPost from '@/components/FeaturedPost';
import PostCard from '@/components/PostCard';
import CategoryList from '@/components/CategoryList';

export default async function HomePage() {
  const [posts, featuredPosts, categories] = await Promise.all([
    getAllPosts(),
    getFeaturedPosts(),
    getAllCategories(),
  ]);

  const featuredPost = featuredPosts[0];
  const regularPosts = posts.filter(post => !post.metadata?.is_featured);

  return (
    <div className="container-blog py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Welcome to the Blog
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Exploring technology, web development, and design through thoughtful articles and insights.
        </p>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mb-12">
          <CategoryList categories={categories} />
        </section>
      )}

      {/* Featured Post */}
      {featuredPost && (
        <section className="mb-16">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
            Featured Article
          </h2>
          <FeaturedPost post={featuredPost} />
        </section>
      )}

      {/* All Posts */}
      <section>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
          Latest Articles
        </h2>
        {regularPosts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {regularPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No articles found.</p>
        )}
      </section>
    </div>
  );
}