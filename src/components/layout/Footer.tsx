import { ArrowUpRight } from "lucide-react";
import Instagram from "@/components/site/InstagramIcon";
import Brand from "@/components/brand/Brand";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { siteConfig } from "@/config/site";
import { navigation, whatsappUrl } from "@/config/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
          <a href="/#overview" aria-label="SS Exterior, back to top">
              <Brand />
            </a>
            <p>
              Considered materials.
              <br />
              Distinctive spaces. Lasting impressions.
            </p>
            <div className="footer-socials">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit SS Exterior on Instagram"
              >
                <Instagram width={20} height={20} />
              </a>
              <a
                href={whatsappUrl(
                  "Hello SS Exterior, I would like to discuss my project.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with SS Exterior on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>
          <div className="footer-navigation">
            <p className="footer-label">Explore</p>
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
          <div className="footer-contact">
            <p className="footer-label">Visit the studio</p>
            <a
              href={siteConfig.contact.address.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
            >
              U289, Vashnav Enclave
              <br />
              Near Indian Gas, Sector 67
              <br />
              Gurugram, Haryana 122101 <ArrowUpRight size={15} />
            </a>
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            <a href="tel:+917905080922">+91 79050 80922</a>
          </div>
          <div className="footer-statement">
            <span>Have a project in mind?</span>
          <a href="/#enquiry">
              Let’s make
              <br />
              it <em>distinctive.</em>
              <ArrowUpRight size={30} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SS Exterior. All rights reserved.</p>
          <span>GSTIN {siteConfig.contact.gst}</span>
        <a href="/#overview">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
