import type { Film, Material, Project } from "@/types/site";

export const projects: Project[] = [
  {
    id: "curved-residence",
    title: "The Curved Residence",
    category: "exterior",
    discipline: "Curved profiles & architectural lighting",
    image: "/images/refined/curved-residence-original.webp",
    alt: "Curved residential balconies with timber soffits, patterned glass and warm linear lighting",
    materials: [
      "Timber-look cladding",
      "Glass balustrades",
      "Integrated lighting",
    ],
    description:
      "Soft curves meet the warmth of timber. Layered balconies, textured surfaces and fine lines of light give this residence its distinctive expression.",
  },
  {
    id: "timber-villa",
    title: "Timber & Stone Villa",
    category: "exterior",
    discipline: "Residential facade & timber soffits",
    image: "/images/refined/timber-villa.webp",
    alt: "Three-storey villa with dark stone, timber ceilings, glass balconies and a roof pergola",
    materials: ["Timber soffits", "Textured stone", "Glass railings"],
    description:
      "Deep timber-lined overhangs and a sculptural roof pergola balance the solid character of dark stone with the openness of glass.",
  },
  {
    id: "woodland-bungalow",
    title: "The Timber House",
    category: "exterior",
    discipline: "Wood-look cladding & elevation",
    image: "/images/refined/woodland-bungalow.webp",
    alt: "Modern bungalow with tall timber-look cladding, cantilevered roofs and glass balcony railings",
    materials: ["Wood-look panels", "Vertical cladding", "Glass & aluminium"],
    description:
      "A vertical timber feature brings warmth and rhythm to a clean contemporary elevation, complemented by generous soffits and quiet stone tones.",
  },
  {
    id: "linear-residence",
    title: "Light, Line & Texture",
    category: "exterior",
    discipline: "Three-storey residential elevation",
    image: "/images/refined/linear-residence.webp",
    alt: "Ivory three-storey home with charcoal balcony frames, vertical wood accents and recessed lighting",
    materials: ["Accent cladding", "Charcoal framing", "Linear lighting"],
    description:
      "Crisp frames and a tall timber accent draw the eye upward. Recessed lighting reveals the depth of the facade as daylight fades.",
  },
  {
    id: "fluted-interior",
    title: "A Warmer Interior",
    category: "interior",
    discipline: "Fluted feature wall & cove lighting",
    image: "/images/refined/fluted-interior.webp",
    alt: "Warm wood fluted feature wall illuminated by concealed cove lighting beside a stone wall",
    materials: ["Fluted wall panels", "Stone textures", "Concealed lighting"],
    description:
      "Natural-looking wood tones and a continuous line of warm light turn an everyday wall into a tactile, carefully composed feature.",
  },
  {
    id: "dualtone-interior",
    title: "The Art of Balance",
    category: "interior",
    discipline: "Dual-tone decorative wall panels",
    image: "/images/refined/dualtone-interior.webp",
    alt: "Symmetrical feature wall with ivory fluted panels, walnut side panels and brass wall lights",
    materials: ["Ivory fluted panels", "Walnut tones", "Brass accents"],
    description:
      "Ivory and walnut meet in a balanced composition. Vertical flutes and paired brass lights create a refined backdrop for a private room.",
  },
  {
    id: "charcoal-residence",
    title: "A Study in Charcoal",
    category: "exterior",
    discipline: "Charcoal cladding & vertical louvers",
    image: "/images/refined/charcoal-residence.webp",
    alt: "Charcoal residential elevation with vertical louvers, glass balconies and a geometric roof pergola",
    materials: ["Charcoal cladding", "Vertical louvers", "Glass balconies"],
    description:
      "A strong monochrome palette lets the geometry speak. Vertical fins, deep balcony frames and a roof pergola create a confident architectural outline.",
  },
];

export const materials: Material[] = [
  {
    id: "acp",
    number: "01",
    title: "ACP cladding",
    subtitle: "A clean, contemporary expression.",
    description:
      "Aluminium composite panels create precise lines and expansive, consistent surfaces for residential and commercial facades. Choose colours, finishes and suitable core specifications with our team.",
    image: "/images/refined/charcoal-residence.webp",
    applications: "Facades, shopfronts & canopies",
    finishes: "Solid, metallic & textured",
  },
  {
    id: "hpl",
    number: "02",
    title: "HPL panels",
    subtitle: "The warmth of wood. Made for exteriors.",
    description:
      "Exterior-grade high-pressure laminates bring rich timber and stone-inspired finishes to elevations. We help select the right panel, thickness and fixing system for your project.",
    image: "/images/refined/woodland-bungalow.webp",
    applications: "Exterior walls & feature elevations",
    finishes: "Woodgrain & stone-inspired",
  },
  {
    id: "wpc",
    number: "03",
    title: "Louvers & decking",
    subtitle: "Texture, rhythm and a little shade.",
    description:
      "WPC and aluminium louvers add depth, privacy and a distinctive play of light. Pair vertical fins with decking or soffit details for a cohesive architectural finish.",
    image: "/images/refined/curved-residence-original.webp",
    applications: "Feature walls, screens & outdoor spaces",
    finishes: "Timber tones & powder-coated metal",
  },
  {
    id: "interiors",
    number: "04",
    title: "Interior finishes",
    subtitle: "Details that make a space your own.",
    description:
      "Fluted wall panels, decorative wallpapers and wooden flooring add warmth and character to living and working spaces. We coordinate textures and finishing details around your vision.",
    image: "/images/refined/fluted-interior.webp",
    applications: "Feature walls, lounges & bedrooms",
    finishes: "Fluted, timber & decorative surfaces",
  },
  {
    id: "structural",
    number: "05",
    title: "Structural & aluminium",
    subtitle: "A considered foundation for every finish.",
    description:
      "MS fabrication, C-channel framing and aluminium systems support the finished architectural expression. Scope, sections and installation details are confirmed against your site requirements.",
    image: "/images/refined/timber-villa.webp",
    applications: "Subframes, pergolas & glazing systems",
    finishes: "Fabricated steel & aluminium",
  },
  {
    id: "turnkey",
    number: "06",
    title: "Complete elevations",
    subtitle: "One vision, brought together.",
    description:
      "From the first site discussion to coordinated material supply and final installation, our turnkey approach brings facade details together through one connected team.",
    image: "/images/refined/linear-residence.webp",
    applications: "Homes, villas, showrooms & workplaces",
    finishes: "A palette tailored to your project",
  },
];

export const films: Film[] = [
  {
    id: "brand-film",
    title: "Built around the details.",
    subtitle: "The SS Exterior film",
    duration: "00:58",
    src: "/media/brand-film.mp4",
    poster: "/media/brand-film-poster.jpg",
    cover: "/images/refined/curved-residence-editorial.webp",
  },
  {
    id: "project-film",
    title: "A closer look at our craft.",
    subtitle: "Materials. Spaces. Possibilities.",
    duration: "00:40",
    src: "/media/project-film.mp4",
    poster: "/media/project-film-poster.jpg",
    cover: "/images/refined/timber-villa.webp",
  },
];

export function whatsappUrl(message: string, phone: string = "7905080922") {
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Projects", href: "/#portfolio" },
  { label: "Expertise", href: "/#materials" },
  { label: "The studio", href: "/#studio" },
  { label: "Films", href: "/#films" },
  { label: "Contact", href: "/#credentials" },
] as const;
