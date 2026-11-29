import { existsSync } from "node:fs";
import { join } from "node:path";
import { Hero } from "@/components/hero/Hero";
import { ProjectCarousel } from "@/components/hero/ProjectCarousel";
import { visibleProjects } from "@/data/projects";

export default function Home() {
  // The approved cut-out portrait lives in public/portrait.png (added after the outfit edit).
  const hasPortrait = existsSync(join(process.cwd(), "public", "portrait.png"));

  return (
    <main>
      <Hero portraitSrc={hasPortrait ? "/portrait.png" : null} />
      <ProjectCarousel projects={visibleProjects} />
    </main>
  );
}
