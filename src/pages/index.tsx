import Container from "@/components/common/Container";
import Layout from "@/components/common/Layout";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import TechMarquee from "@/components/layout/TechMarquee";
import Hero from "@/components/sections/Hero";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import toast from "react-hot-toast";
import { downloadCv } from "@/utils/downloadFile";

export default function Home() {
  const handleDownload = (fileName: string) => {
    downloadCv(fileName);
    toast.success("Download started");
  };

  return (
    <Layout>
      <Hero />

      <Container id="tech">
        <div className="w-full">
          <SectionHeading
            title="My Stack"
            subtitle="What I use, front to back"
          />
          <TechMarquee />
        </div>
      </Container>

      <Container id="about">
        <div className="w-full flex flex-col items-center">
          <SectionHeading
            title="About Me"
            subtitle="A bit about me"
          />
          <RevealOnScroll delay={0.15} className="mt-10">
            <p className="text-center px-8 max-w-3xl text-ink-muted">
              I&apos;m a full-stack developer and Computer Science student. I
              started out building interfaces and for the last few years I have
              been working across the whole product: designing screens,
              building them with React and Next.js, and writing the APIs,
              databases and integrations behind them with Node.js and
              Firebase. The degree gives me a solid base in algorithms and
              data structures, and I keep learning through courses and real
              projects.
            </p>
          </RevealOnScroll>

          <RevealOnScroll
            delay={0.2}
            className="flex flex-col items-center gap-4 pt-10 sm:flex-row"
          >
            <Button
              label="Download CV in English"
              onClick={() => handleDownload("Sofia Ibarra - Resume (EN).pdf")}
            />
            <Button
              label="Descargar CV en español"
              onClick={() => handleDownload("Sofia Ibarra - CV (ES).pdf")}
            />
          </RevealOnScroll>
        </div>
      </Container>

      <ProjectsShowcase />
    </Layout>
  );
}
