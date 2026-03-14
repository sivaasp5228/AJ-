import { useEffect, useRef, useState } from "react";
import productTshirts from "@/assets/product-tshirts.jpg";
import productKidswear from "@/assets/product-kidswear.jpg";
import productShirts from "@/assets/product-shirts.jpg";
import productExport from "@/assets/product-export.jpg";

const products = [
  {
    title: "Round Neck T-Shirts",
    description: "Plain and printed round neck T-shirts in 180–220 GSM combed cotton. Available in 15+ colours, sizes S to 5XL. Ideal for wholesale and resale.",
    image: productTshirts,
    moq: "MOQ: 500 pcs",
  },
  {
    title: "Kids Wear",
    description: "Boys & girls T-shirts, shorts, and sets in bio-washed cotton. Age group 2–14 years. Bright prints, skin-friendly fabric, attractive packaging.",
    image: productKidswear,
    moq: "MOQ: 1,000 pcs",
  },
  {
    title: "Polo & Cotton Shirts",
    description: "Collar polo T-shirts and cotton casual shirts. Piqué and single jersey fabrics. Custom embroidery and brand labels available.",
    image: productShirts,
    moq: "MOQ: 500 pcs",
  },
  {
    title: "Export & Private Label",
    description: "We manufacture for private labels and export orders. Your brand, your design, our production. GOTS / Oeko-Tex compliance available on request.",
    image: productExport,
    moq: "MOQ: 3,000 pcs",
  },
];

const Products = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="products" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-semibold tracking-widest uppercase text-gold">Product Range</span>
          <h2 className="section-title text-primary mt-2">What We Manufacture</h2>
          <p className="section-subtitle">
            All garments are manufactured in our Tiruppur factory. We offer competitive wholesale rates with flexible order quantities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <div
              key={product.title}
              className={`group bg-card rounded-xl overflow-hidden shadow-sm border border-border hover-lift ${
                visible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="overflow-hidden h-56 relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 right-3 bg-primary/90 px-3 py-1 rounded-full font-body text-xs font-semibold text-primary-foreground">
                  {product.moq}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{product.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                <button
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="mt-4 font-body text-sm font-semibold text-gold hover:text-gold-dark transition-colors uppercase tracking-wider"
                >
                  Get Wholesale Price →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
