import { Product } from '@/types';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onBuyNow }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Card
      className="group overflow-hidden transition-smooth hover:shadow-elegant hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "h-64 w-full object-cover transition-smooth",
            isHovered && "scale-110"
          )}
          loading="lazy"
        />
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart
              className={cn(
                "h-5 w-5 transition-smooth",
                isLiked ? "fill-primary text-primary" : "text-foreground"
              )}
            />
          </Button>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <span className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
              Épuisé
            </span>
          </div>
        )}
      </div>

      <CardHeader 
        className="cursor-pointer"
        onClick={() => product.inStock && onBuyNow(product)}
      >
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
      </CardHeader>

      <CardFooter className="flex items-center justify-between">
        <div>
          <span className="font-serif text-2xl font-bold text-primary">
            {product.price.toFixed(2)} €
          </span>
        </div>
        <Button
          variant="premium"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            if (product.inStock) {
              onBuyNow(product);
            }
          }}
          disabled={!product.inStock}
        >
          <ShoppingCart className="h-4 w-4" />
          Acheter maintenant
        </Button>
      </CardFooter>
    </Card>
  );
}

