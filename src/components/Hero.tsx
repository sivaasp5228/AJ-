import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Garment manufacturing facility in Tiruppur" className="w-full h-full object-cover" />
        <div className="absolute inset-0 royal-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-blue-dark/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-4">
        <div className="inline-block mb-6">
          <span className="gold-gradient px-4 py-1.5 rounded-full text-sm font-body font-semibold tracking-widest uppercase text-accent-foreground">
            Wholesale Manufacturer • Tiruppur
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
          AJ
          <br />
          <span className="text-gold-gradient">TRADERS</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
          We manufacture and supply T-shirts, polo shirts, kids wear, and set items in bulk — minimum order 30 pieces. Direct from our Tiruppur Company to your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollTo("#products")}
            className="gold-gradient px-8 py-4 rounded-md font-body font-bold text-accent-foreground uppercase tracking-wider hover:opacity-90 transition-all hover:shadow-xl hover:shadow-gold/20"
          >
            View Product Range
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="border-2 border-primary-foreground/30 px-8 py-4 rounded-md font-body font-bold text-primary-foreground uppercase tracking-wider hover:bg-primary-foreground/10 transition-all"
          >
            For Orders
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap justify-center gap-6 md:gap-10 text-primary-foreground/60 font-body text-sm">
          <span>✓ MOQ 30 Pieces</span>
          <span>✓ Company Direct</span>
          <span>✓ Customized Packing</span>
          <span>✓ All over India Delivery</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
