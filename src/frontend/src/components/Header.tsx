import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppLink } from '../features/whatsapp/buildWhatsAppLink';
import { WHATSAPP_CONFIG } from '../config/whatsapp';

export function Header() {
  const handleWhatsAppClick = () => {
    const message = `Hello Kapoor Traders! I would like to inquire about your products.`;
    const url = buildWhatsAppLink(WHATSAPP_CONFIG.phoneNumber, message);
    window.open(url, '_blank');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/kapoor-traders-logo.dim_512x512.png" 
            alt="Kapoor Traders" 
            className="h-10 w-10 object-contain"
          />
          <h1 className="text-xl font-bold tracking-tight">Kapoor Traders</h1>
        </div>
        <Button onClick={handleWhatsAppClick} className="gap-2">
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </Button>
      </div>
    </header>
  );
}
