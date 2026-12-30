import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Instagram from "@/components/site/InstagramIcon";
import Portfolio from "@/components/site/Portfolio";
import Materials from "@/components/site/Materials";
import Studio from "@/components/site/Studio";
import Films, { HeroFilmButton } from "@/components/site/Films";
import Enquiry from "@/components/site/Enquiry";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/config/portfolio";

const steps = [
  {
    number: "01",
    title: "Let’s understand your space.",
    description:
      "Tell us about your site, your ideas and the way you want the finished space to feel. We start with a conversation and a site discussion.",
  },
  {
    number: "02",
    title: "Find your material palette.",
    description:
      "Explore textures, colours and suitable specifications. We bring your facade or interior vision into focus with a coordinated scope.",
  },
  {
    number: "03",
    title: "Bring the details together.",
    description:
      "Our team coordinates material supply, framing and installation, with attention to joints, alignment and the finishing touches.",
  },
  {
    number: "04",
    title: "A finish you can appreciate.",
    description:
      "We review the finished work together and share product-specific care guidance, so your space is ready for the next chapter.",
  },
];

const faqs = [
  [
    "Which areas do you work in?",
    "We are based in Gurugram and work across Delhi NCR. For projects outside the region, share your location and scope with our team so we can discuss feasibility.",
  ],
  [
    "Can you help with both design and installation?",
    "Yes. We can discuss a complete elevation or interior finishing scope, including material selection, supply, structural framing and installation. The exact deliverables are agreed for your project.",
  ],
  [
    "How do I get a project estimate?",
    "Use the project enquiry below or contact either partner directly. Share your location, approximate area, photographs or drawings, and the finish you have in mind. Our team will confirm details before preparing a quotation.",
  ],
  [
    "Can I see materials before deciding?",
    "Ask our team about available colours, textures and samples for the materials you are considering. Specifications, availability, warranties and installation requirements vary by product.",
  ],
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="overview" aria-labelledby="hero-title">
        <div className="hero-grid container">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" /> Facades. Interiors.
              Possibilities.
            </p>
            <h1 id="hero-title">
              Modern facades.
              <br />
              <em>Timeless</em>
              <br />
              landmarks<span className="hero-period">.</span>
            </h1>
            <p className="hero-description">
              Distinctive exteriors and thoughtful interiors.
              <br className="desktop-break" /> From the first idea to the final
              detail, we bring
              <br className="desktop-break" /> your space to life.
            </p>
            <div className="hero-buttons">
              <a className="button button-gold" href="#portfolio">
                Explore our work <ArrowUpRight size={19} />
              </a>
              <a className="hero-consult" href="#enquiry">
                Let’s discuss your project <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="hero-location">
              <MapPin size={15} />
              <span>Rooted in Gurugram. Creating across Delhi NCR.</span>
            </div>
            <div className="hero-bottom">
              <a href="#portfolio">
                <ArrowDown size={16} /> Scroll to discover
              </a>
              <span>Design · Materials · Execution</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <Image
                src="/images/refined/curved-residence-editorial.webp"
                alt="Refined architectural visual of the Curved Residence with timber soffits, textured stone and warm evening lighting"
                fill
                priority
                sizes="(max-width: 780px) 100vw, 56vw"
                className="hero-photo-image"
              />
              <div className="hero-photo-overlay" />
              <div className="hero-image-top">
                <span>A study in curves</span>
                <span>SS / 01</span>
              </div>
              <div className="hero-image-bottom">
                <div>
                  <span className="hero-project-eyebrow">
                    The Curved Residence
                  </span>
                  <p>
                    Where warmth
                    <br />
                    meets structure.
                  </p>
                </div>
                <HeroFilmButton />
              </div>
            </div>
            <div className="hero-image-credit">
              <span>Architectural expression, thoughtfully composed.</span>
              <span>Refined editorial visual</span>
            </div>
          </div>
        </div>
      </section>
      <div className="discipline-strip" aria-label="Our specialisations">
        <div className="container">
          <span>ACP cladding</span>
          <i>✳</i>
          <span>HPL panels</span>
          <i>✳</i>
          <span>Louvers & decking</span>
          <i>✳</i>
          <span>Structural framing</span>
          <i>✳</i>
          <span>Elevations & interiors</span>
        </div>
      </div>
      <Portfolio />
      <section className="about-strip">
        <div className="container about-layout">
          <p className="eyebrow">The SS Exterior approach</p>
          <div>
            <h2>
              Good architecture is felt
              <br />
              in the <em>finishing.</em>
            </h2>
            <p>
              We bring together architectural materials and careful installation
              to create spaces with character. From the warmth of a timber
              soffit to the precision of a facade joint, our work is about the
              details you notice, and the ones you simply feel.
            </p>
          </div>
          <div className="about-signature">
            <span className="signature-line" />
            <span>
              Design with intention.
              <br />
              Build with care.
            </span>
            <ArrowDownRight size={34} strokeWidth={1} />
          </div>
        </div>
      </section>
      <Materials />
      <Studio />
      <Films />
      <section
        className="section process-section"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="section-number">05</span> A considered process
              </p>
              <h2 id="process-title">
                From your first idea
                <br />
                to <em>the final detail.</em>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                A connected team, a clear scope and a shared vision for your
                space.
              </p>
            </div>
          </div>
          <div className="process-grid">
            {steps.map((step) => (
              <article className="process-step" key={step.number}>
                <div className="step-top">
                  <span>{step.number}</span>
                  <ArrowUpRight size={21} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="faq-section">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">Before we begin</p>
            <h2>
              A few things
              <br />
              <em>you might ask.</em>
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question} className="faq-item">
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section
        className="section contact-section"
        id="credentials"
        aria-labelledby="contact-title"
      >
        <div className="container">
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">
                <span className="section-number">06</span> Let’s create
                something distinctive
              </p>
              <h2 id="contact-title">
                Your next
                <br />
                landmark
                <br />
                <em>starts here.</em>
              </h2>
              <p className="contact-intro">
                A new home. A renewed facade. A detail you can’t stop thinking
                about. We’d love to hear what you have in mind.
              </p>
              <div className="contact-partners">
                {siteConfig.contact.partners.map((person) => (
                  <div className="contact-person" key={person.phone}>
                    <div>
                      <h3>{person.name}</h3>
                      <p>{person.role}</p>
                    </div>
                    <a
                      href={`tel:+91${person.phone}`}
                      aria-label={`Call ${person.name}`}
                    >
                      <Phone size={16} />
                      <span>
                        +91 {person.phone.slice(0, 5)} {person.phone.slice(5)}
                      </span>
                    </a>
                    <a
                      href={whatsappUrl(
                        `Hello ${person.name}, I would like to discuss my building project with SS Exterior.`,
                        person.phone,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${person.name}`}
                      className="partner-whatsapp"
                    >
                      <WhatsAppIcon width={18} height={18} />
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                ))}
              </div>
              <div className="contact-links">
                <a
                  href={siteConfig.contact.address.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={18} />
                  <span>
                    Sector 67, Gurugram, Haryana
                    <small>Visit our studio · Get directions</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>
                <a href={`mailto:${siteConfig.contact.email}`}>
                  <Mail size={18} />
                  <span>{siteConfig.contact.email}</span>
                  <ArrowUpRight size={17} />
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram width={18} height={18} />
                  <span>
                    @ssexteri_or
                    <small>Follow the details, behind the scenes.</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="gst-note">
                <Check size={14} /> GST registered · {siteConfig.contact.gst}
              </div>
            </div>
            <Enquiry />
          </div>
        </div>
      </section>
      <div className="mobile-contact-bar">
        <a href="tel:+917905080922">
          <Phone size={17} /> Call the studio
        </a>
        <a
          href={whatsappUrl(
            "Hello SS Exterior, I would like to discuss my project and a site visit.",
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon width={18} height={18} /> Chat on WhatsApp{" "}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </>
  );
}
