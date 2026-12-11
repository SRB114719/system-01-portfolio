import { BootSequence } from "@/components/animations/BootSequence";
import { HomeParallaxContent } from "@/components/hero/HomeParallaxContent";
import { projects } from "@/data/projects";

export default function Home() {
  const featuredProjects = projects.filter(
    (project) => project.published && project.featured
  );

  return (
    <>
      <BootSequence />
      <HomeParallaxContent featuredProjects={featuredProjects} />
    </>
  );
}
