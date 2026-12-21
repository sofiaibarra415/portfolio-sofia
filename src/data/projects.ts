export type Project = {
  title: string;
  /** Short text shown next to the screenshot. Keep it to 1–2 sentences. */
  description: string;
  img: string;
  /** Leave it out while the project is not published yet. */
  liveUrl?: string;
  codeUrl?: string;
  /** What you did in the project, e.g. "Full-stack", "Design & build". */
  role: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "UnqShop",
    description:
      "A full e-commerce: catalog with combinable search filters, cart, card payments, express or branch-pickup shipping and step-by-step order tracking, backed by a Java REST API.",
    img: "/images/unqshop.jpg",
    liveUrl: "https://unqshop.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/unqshop",
    role: "Full-stack development",
    stack: ["Java", "Javalin", "Next.js", "TypeScript", "JUnit", "Docker"],
  },
  {
    title: "Box Turnos",
    description:
      "Class booking for a crossfit box: members book and cancel spots with live capacity, coaches build the schedule. JWT auth with roles, and bookings that never go over capacity.",
    img: "/images/box-turnos.jpg",
    liveUrl: "https://box-turnos.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/box-turnos",
    role: "Full-stack development",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Next.js", "TypeScript", "JUnit"],
  },
  {
    title: "Crossfit Essentials",
    description:
      "An e-commerce for crossfit gear: browse by category, check stock, build a cart and place orders stored in Firebase.",
    img: "/images/crossfit.jpg",
    liveUrl: "https://crossfit-essentials.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/crossfit-essentials",
    role: "Design & development",
    stack: ["React", "Vite", "Firebase"],
  },
  {
    title: "Sakura Sushi House",
    description:
      "A sushi delivery site: the menu loads from JSON, and the order is built and saved in the browser before checkout.",
    img: "/images/sushi.jpg",
    liveUrl: "https://sakura-sushi-orcin.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/sakura-sushi-house",
    role: "Design & development",
    stack: ["JavaScript", "HTML", "CSS"],
  },
  {
    title: "Checkout Pro Integration",
    description:
      "A small store integrated with Mercado Pago Checkout Pro, so users pay the selected amount safely on Mercado Pago's pages.",
    img: "/images/mercado.png",
    liveUrl: "https://coffee-mp-app.vercel.app/",
    codeUrl: "https://github.com/luespana/mp-app",
    role: "Payments integration",
    stack: ["Next.js", "TypeScript", "Mercado Pago API"],
  },
  {
    title: "Técnica",
    description:
      "The start of an e-commerce for goggles, with an eye-catching landing that I designed and built.",
    img: "/images/tecnica.svg",
    liveUrl: "https://sofias-fresh-site-fc0c9f.webflow.io/",
    role: "Design & build",
    stack: ["Webflow"],
  },
  {
    title: "An old Portfolio",
    description:
      "My first portfolio, built from scratch: my background, my projects and a way to get in touch.",
    img: "/images/old-portfolio.svg",
    liveUrl: "https://sofiaibarra.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/PORTFOLIO",
    role: "Design & development",
    stack: ["HTML", "CSS", "JavaScript"],
  },
];
