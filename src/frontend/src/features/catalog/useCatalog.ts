import { useQuery } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import type { Product } from '../../backend';

export function useCatalog() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductCatalog();
    },
    enabled: !!actor && !isFetching,
  });
}
