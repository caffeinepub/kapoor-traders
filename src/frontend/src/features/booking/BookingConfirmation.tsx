import { CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { buildWhatsAppLink } from '../whatsapp/buildWhatsAppLink';
import { WHATSAPP_CONFIG } from '../../config/whatsapp';
import type { Booking, Product } from '../../backend';

interface BookingConfirmationProps {
  booking: Booking;
  product: Product;
  note?: string;
  onClose: () => void;
}

export function BookingConfirmation({ booking, product, note, onClose }: BookingConfirmationProps) {
  const formatPrice = (price: bigint) => {
    return `₹${price.toString()}`;
  };

  const handleWhatsAppClick = () => {
    let message = `Hello! I've made a booking:\n\n`;
    message += `Booking ID: ${booking.id}\n`;
    message += `Product: ${product.name}\n`;
    message += `Quantity: ${booking.quantity}\n`;
    message += `Total Price: ${formatPrice(booking.totalPrice)}\n`;
    message += `Name: ${booking.customerName}\n`;
    message += `Phone: ${booking.customerPhone}`;
    
    if (note?.trim()) {
      message += `\n\nNote: ${note.trim()}`;
    }

    const url = buildWhatsAppLink(WHATSAPP_CONFIG.phoneNumber, message);
    window.open(url, '_blank');
  };

  return (
    <>
      <DialogHeader>
        <div className="flex items-center justify-center mb-4">
          <div className="rounded-full bg-primary/10 p-3">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
        </div>
        <DialogTitle className="text-center">Booking Confirmed!</DialogTitle>
        <DialogDescription className="text-center">
          Your booking has been successfully created. Click below to complete your order on WhatsApp.
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4 py-4">
        <div className="rounded-lg bg-muted p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Booking ID:</span>
            <span className="font-medium">#{booking.id.toString()}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Product:</span>
            <span className="font-medium text-right">{product.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Quantity:</span>
            <span className="font-medium">{booking.quantity.toString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Price:</span>
            <span className="font-bold text-primary">{formatPrice(booking.totalPrice)}</span>
          </div>
        </div>

        <Button onClick={handleWhatsAppClick} className="w-full gap-2" size="lg">
          <MessageCircle className="h-5 w-5" />
          Complete Order on WhatsApp
        </Button>

        <Button onClick={onClose} variant="outline" className="w-full">
          Close
        </Button>
      </div>
    </>
  );
}
