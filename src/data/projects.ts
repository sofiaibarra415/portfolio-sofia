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
    title: "Who gets the CPU?",
    description:
      "An operating system you can watch: characters queue for the CPU, memory and printer, and two schedulers race side by side. Based on a kernel I built in Python with two classmates.",
    img: "/images/simulador.png",
    liveUrl: "https://simulador-so-pied.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/simulador-so",
    role: "Simulation & design",
    stack: ["Python", "TypeScript", "Next.js", "Operating systems"],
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
    title: "Buy me a coffee",
    description:
      "A tip page where the screen fills up like a cup. Payments go through Mercado Pago, with prices and results checked on the server.",
    img: "/images/cafe.png",
    liveUrl: "https://invitame-un-cafe.vercel.app/",
    codeUrl: "https://github.com/sofiaibarra415/invitame-un-cafe",
    role: "Full-stack development",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Mercado Pago API"],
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
