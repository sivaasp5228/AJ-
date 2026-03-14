import { Award, Factory, Globe, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Factory, value: "20+", label: "Years in Business" },
  { icon: Award, value: "3000+", label: "Pieces / Month Capacity" },
  { icon: Users, value: "100+", label: "Wholesale Buyers" },
  { icon: Globe, value: "20+", label: "Districts Supplied" },
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding bg-muted" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-semibold tracking-widest uppercase text-gold">About Our Company</span>
          <h2 className="section-title text-primary mt-2">Tiruppur's Trusted Wholesale Supplier</h2>
          <p className="section-subtitle">
            We are a Tiruppur-based wholesale garment manufacturing company supplying quality knitted and woven garments to wholesalers, distributors, and retailers across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className={`space-y-6 ${visible ? "animate-fade-up" : "opacity-0"}`}>
            <h3 className="font-display text-2xl font-bold text-foreground">
              From Raw Fabric to Finished Garment — All Under One Brand
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              AJ TRADERS operates a fully integrated manufacturing section from various locations in Tiruppur,Near New Bus Stand, Tamil Nadu. This means faster turnaround, better quality control, and lower prices for our wholesale buyers.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              We supply to wholesale shops, e-commerce sellers, and brand owners across India. Whether you need minimun of 30 pcs to 3000+ pcs from various designs and trendy products, we can handle your order with quality and speed.
            </p>
            <div className="flex flex-wrap gap-3">
              {["In-House Dyeing", "Screen & Digital Printing", "Custom Labelling", "Bulk Packaging"].map((tag) => (
                <span
                  key={tag}
                  className="bg-secondary/10 text-secondary px-4 py-2 rounded-full font-body text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-4 ${visible ? "animate-fade-up" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-background rounded-xl p-6 text-center shadow-sm hover-lift border border-border"
              >
                <stat.icon className="mx-auto mb-3 text-gold" size={32} />
                <div className="font-display text-3xl font-bold text-primary">{stat.value}</div>
                <div className="font-body text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
