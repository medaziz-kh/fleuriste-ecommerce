import { categories } from '@/data/products';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'premium' : 'outline'}
          size="lg"
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            "gap-2 transition-smooth",
            selectedCategory === category.id && "shadow-rose"
          )}
        >
          <span className="text-xl">{category.icon}</span>
          {category.name}
        </Button>
      ))}
    </div>
  );
}

