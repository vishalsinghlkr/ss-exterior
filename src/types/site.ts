export interface Project {
  id: string;
  title: string;
  category: "exterior" | "interior";
  discipline: string;
  image: string;
  alt: string;
  materials: string[];
  description: string;
}

export interface Material {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  applications: string;
  finishes: string;
}

export interface Film {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
  poster: string;
  cover: string;
}
