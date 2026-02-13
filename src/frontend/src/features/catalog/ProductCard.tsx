import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { BookingDialog } from '../booking/BookingDialog';
import type { Product } from '../../backend';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price: bigint) => {
    return `₹${price.toString()}`;
  };

  const imageSrc = imageError 
    ? '/assets/generated/product-placeholder.dim_800x800.png'
    : '/assets/generated/product-placeholder.dim_800x800.png';

  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <CardHeader className="p-0">
          <div className="aspect-square overflow-hidden bg-muted">
            <img
              src={imageSrc}
              alt={product.name}
              className="h-full w-full object-cover transition-transform hover:scale-105"
              onError={() => setImageError(true)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg mb-2 line-clamp-2">{product.name}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {product.description}
          </p>
          <p className="text-xl font-bold text-primary">
            {formatPrice(product.price)}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button 
            className="w-full gap-2" 
            onClick={() => setIsBookingOpen(true)}
          >
            <ShoppingCart className="h-4 w-4" />
            Book Now
          </Button>
        </CardFooter>
      </Card>

      <BookingDialog
        product={product}
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
      />
    </>
  );
}
