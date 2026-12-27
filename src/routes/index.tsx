import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/lib/useReveal";
import { Intro } from "@/components/Intro";
import { Cursor } from "@/components/Cursor";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Resume } from "@/components/Resume";
import { Timeline } from "@/components/Timeline";
import { Contact, Footer } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anjali Raj — Data Analyst" },
      {
        name: "description",
        content:
          "Anjali Raj — Data Analyst. B.Tech CSE (9.1 CGPA), Google Data Analytics certified. SQL, Python, Excel & Power BI for data visualization and business insights.",
      },
      { property: "og:title", content: "Anjali Raj — Data Analyst" },
      {
        property: "og:description",
        content:
          "Anjali Raj — Data Analyst. B.Tech CSE (9.1 CGPA), Google Data Analytics certified. SQL, Python, Excel & Power BI for data visualization and business insights.",
      },
      { name: "twitter:title", content: "Anjali Raj — Data Analyst" },
      {
        name: "twitter:description",
        content:
          "Anjali Raj — Data Analyst. B.Tech CSE (9.1 CGPA), Google Data Analytics certified. SQL, Python, Excel & Power BI for data visualization and business insights.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  useReveal();
  return (
    <main className="relative bg-background text-foreground">
      <Intro />
      <Cursor />
      <Nav />
      <Hero />
      <Skills />
      <Projects />
      <Resume />
      <Timeline />
      <Contact />
      <Footer />
    </main>
  );
}
