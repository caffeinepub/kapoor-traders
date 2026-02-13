import { SiWhatsapp } from 'react-icons/si';
import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'kapoor-traders';

  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="container py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-semibold text-lg mb-3">Kapoor Traders</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted store for quality products. Browse, book, and order via WhatsApp.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">Contact</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <SiWhatsapp className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Browse Products</li>
              <li>How to Order</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            © {currentYear} Kapoor Traders. Built with{' '}
            <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
