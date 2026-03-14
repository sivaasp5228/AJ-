import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="royal-gradient section-padding pb-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
              AJ <span className="text-gold-gradient">TRADERS</span>
            </h3>
            <p className="font-body text-primary-foreground/70 text-sm leading-relaxed">
              Wholesale garment manufacturer based in Tiruppur, Tamil Nadu. Supplying premium quality T-shirts, kids wear, polo shirts to businesses across India since 2023.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold transition-colors group"
                >
                  <Icon size={18} className="text-primary-foreground group-hover:text-accent-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold text-primary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Products", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => { e.preventDefault(); scrollTo(`#${link.toLowerCase()}`); }}
                    className="font-body text-sm text-primary-foreground/70 hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-bold text-primary-foreground mb-4">Reach Us</h4>
            <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
              <li>📞 +91 9962435633</li>
              <li>✉️ info.ajtraders39@gmail.com</li>
              <li>📍 No. 18, Cotton Mill Road 2nd Street, PN Road, Tiruppur 641602</li>
              <li>🕐 Mon–Sat: 9 AM – 9 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} AJ TRADERS, Tiruppur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
