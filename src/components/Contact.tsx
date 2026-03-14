import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-semibold tracking-widest uppercase text-gold">Contact Us</span>
          <h2 className="section-title text-primary mt-2">Get Your Wholesale Quote</h2>
          <p className="section-subtitle">
            Call us or send a WhatsApp message with your requirements. We'll share the rate list and sample details within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                <Phone className="text-accent-foreground" size={20} />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">Phone / WhatsApp</h4>
                <a href="tel:+919962435633" className="font-body text-muted-foreground hover:text-gold transition-colors block">
                  +91 9962435633
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                <Mail className="text-accent-foreground" size={20} />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">Email</h4>
                <a href="mailto:info.ajtraders39@gmail.com" className="font-body text-muted-foreground hover:text-gold transition-colors">
                  info.ajtraders39@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                <MapPin className="text-accent-foreground" size={20} />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">Factory & Office Address</h4>
                <p className="font-body text-muted-foreground">
                  No. 18, Cotton Mill Road 2nd Street,<br />
                  Near New Bus Stand,<br />
                  Tiruppur - 641602, Tamil Nadu, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
                <Clock className="text-accent-foreground" size={20} />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">Business Hours</h4>
                <p className="font-body text-muted-foreground">
                  Mon – Sat: 9:00 AM – 7:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919962435633?text=Hi%2C%20I%20am%20interested%20in%20bulk%20garment%20orders.%20Please%20share%20your%20wholesale%20rate%20list."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-deep-green px-6 py-3.5 rounded-lg font-body font-semibold text-secondary-foreground hover:bg-deep-green-light transition-colors"
            >
              <MessageCircle size={22} />
              WhatsApp for Bulk Enquiry
            </a>

            {/* Map link */}
            <div>
              <a
                href="https://www.google.com/maps/dir/Tirupur+new+bus+stand,+48JR%2BVGC,+Postal+Colony,+Tiruppur,+Tamil+Nadu+641602,+India/AJ+TRADERS/@11.1328128,77.3394683,16.8z/data=!4m13!4m12!1m5!1m1!1s0x3ba907006d56dcd1:0x60a1942ece407997!2m2!1d77.3412692!2d11.1321791!1m5!1m1!1s0x3ba907005212ba49:0xaa1c9c23c8e69627!2m2!1d77.3436642!2d11.1327975?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-gold hover:text-gold-dark transition-colors uppercase tracking-wider"
              >
                <MapPin size={16} />
                Get Directions on Google Maps →
              </a>
            </div>
          </div>

          {/* Google Maps */}
          <div className="rounded-xl overflow-hidden shadow-lg border border-border h-[400px] lg:h-full min-h-[350px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d33817.26551088039!2d77.31798967310095!3d11.135471262056994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba907005212ba49%3A0xaa1c9c23c8e69627!2sAJ%20TRADERS!5e0!3m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
