import { useCatalog } from './useCatalog';
import { ProductCard } from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function ProductGrid() {
  const { data: products, isLoading, error } = useCatalog();

  if (isLoading) {
    return (
      <section className="container py-8 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container py-8 md:py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load products. Please try again later.
          </AlertDescription>
        </Alert>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return (
      <section className="container py-8 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Products</h2>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No Products Available</AlertTitle>
          <AlertDescription>
            We're currently updating our catalog. Please check back soon or contact us on WhatsApp for product inquiries.
          </AlertDescription>
        </Alert>
      </section>
    );
  }

  return (
    <section className="container py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Products</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id.toString()} product={product} />
        ))}
      </div>
    </section>
  );
}
