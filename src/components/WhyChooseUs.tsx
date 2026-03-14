import { Gem, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: Gem,
    title: "Premium Cotton Fabric",
    description: "We use 100% combed cotton and bio-washed fabric. No compromise on feel, durability, or colour fastness.",
  },
  {
    icon: PackageCheck,
    title: "Bulk Order Ready",
    description: "Our company handles 3000+ pieces per month. From 30 pcs to 3000+ pcs — we scale with your demand.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Quality Checks",
    description: "Every batch goes through fabric inspection, stitching QC, measurement audit, and final packing check before dispatch.",
  },
  {
    icon: Truck,
    title: "All-India Dispatch",
    description: "We ship via transport, courier, and logistics partners to every state. Most orders dispatched within 7–15 working days.",
  },
];

const WhyChooseUs = () => {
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
    <section className="section-padding royal-gradient" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-semibold tracking-widest uppercase text-gold">Why AJ TRADERS</span>
          <h2 className="section-title text-primary-foreground mt-2">Why Wholesalers Choose Us</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/70">
            Competitive pricing, consistent quality, and reliable delivery — that's what keeps 100+ buyers coming back.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`text-center p-8 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm hover-lift ${
                visible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 gold-gradient rounded-full flex items-center justify-center">
                <f.icon className="text-accent-foreground" size={28} />
              </div>
              <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">{f.title}</h3>
              <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
