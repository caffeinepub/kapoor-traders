import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import type { Booking } from '../../backend';

interface CreateBookingParams {
  customerName: string;
  customerPhone: string;
  productId: bigint;
  quantity: bigint;
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<Booking, Error, CreateBookingParams>({
    mutationFn: async ({ customerName, customerPhone, productId, quantity }) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      return actor.createBooking(customerName, customerPhone, productId, quantity);
    },
    onSuccess: () => {
      // Invalidate any booking-related queries if needed in the future
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
