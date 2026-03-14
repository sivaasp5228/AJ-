import { useEffect, useRef, useState } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Stitching unit with industrial machines" },
  { src: gallery2, alt: "Fabric storage warehouse with colour range" },
  { src: gallery3, alt: "Quality inspection table" },
  { src: gallery4, alt: "Packing and dispatch section" },
  { src: gallery5, alt: "In-house dyeing unit" },
  { src: gallery6, alt: "Finished garments ready for wholesale" },
];

const Gallery = () => {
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
    <section id="gallery" className="section-padding bg-muted" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-semibold tracking-widest uppercase text-gold">Factory Gallery</span>
          <h2 className="section-title text-primary mt-2">Our Manufacturing Facility</h2>
          <p className="section-subtitle">
            Take a look inside our Tiruppur factory — from fabric storage and cutting to stitching, finishing, and dispatch.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`gallery-zoom rounded-xl overflow-hidden shadow-sm ${
                visible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-64 object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
