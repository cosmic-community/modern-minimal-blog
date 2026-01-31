import Link from 'next/link';
import { Category } from '@/types';

interface CategoryListProps {
  categories: Category[];
}

export default function CategoryList({ categories }: CategoryListProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const color = category.metadata?.color || '#3B82F6';
        
        return (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background hover:bg-muted transition-colors"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="font-medium">{category.metadata?.name || category.title}</span>
          </Link>
        );
      })}
    </div>
  );
}