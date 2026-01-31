import Link from 'next/link';
import { Category } from '@/types';

interface CategoryBadgeProps {
  category: Category;
  size?: 'small' | 'default' | 'large';
}

export default function CategoryBadge({ category, size = 'default' }: CategoryBadgeProps) {
  const color = category.metadata?.color || '#3B82F6';
  
  const sizeClasses = {
    small: 'text-xs px-2 py-0.5',
    default: 'text-sm px-3 py-1',
    large: 'text-base px-4 py-1.5',
  };

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`inline-flex items-center rounded-full font-medium transition-opacity hover:opacity-80 ${sizeClasses[size]}`}
      style={{
        backgroundColor: `${color}20`,
        color: color,
      }}
    >
      {category.metadata?.name || category.title}
    </Link>
  );
}