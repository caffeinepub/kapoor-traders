export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-accent/30 to-background">
      <div className="container">
        <div className="relative aspect-[16/6] sm:aspect-[16/5] md:aspect-[16/4] lg:aspect-[16/3.5] w-full overflow-hidden rounded-lg my-6">
          <img
            src="/assets/generated/kapoor-traders-hero.dim_1600x600.png"
            alt="Kapoor Traders - Your trusted store"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 md:mb-3">
              Welcome to Kapoor Traders
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl">
              Browse our collection and book your products easily. Contact us on WhatsApp to complete your order.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
