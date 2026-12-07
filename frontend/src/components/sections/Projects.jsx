import { useState } from "react";
import { projectsData } from "../../data/projects/projectsData";
import { ProjectCard } from "../ui/ProjectCard";
import { RevealOnScroll } from "../ui/RevealOnScroll";

const featuredIds = [15, 13, 5];
const featured = {
  name: "Featured",
  projects: featuredIds.map((id) => projectsData.find((project) => project.id === id)).filter(Boolean),
};
const categoryOrder = ["AI", "Data Engineering", "Notes", "Coming Soon"];
const categories = categoryOrder.map((name) => ({
  name,
  projects: projectsData.filter((project) => project.category === name),
})).filter(({ projects }) => projects.length > 0);
const filters = [featured, { name: "All", projects: projectsData }, ...categories];

export const Projects = () => {
  const [active, setActive] = useState(featured);

  return (
    <section id="projects" className="landing-section section-frame" aria-labelledby="projects-title" tabIndex={-1}>
      <RevealOnScroll>
        <div className="section-heading">
          <h2 id="projects-title">Projects<span>.</span></h2>
          <p>Data pipelines, AI applications, and technical notes.</p>
        </div>
      </RevealOnScroll>
      <div className="gallery-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter.name}
            type="button"
            aria-pressed={active === filter}
            aria-controls="project-gallery"
            onClick={() => setActive(filter)}
          >
            {filter.name} <span>{filter.projects.length}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">Showing {active.projects.length} {active.name === "All" ? "projects" : `results for ${active.name}`}</p>
      <div id="project-gallery">
        <div className={`gallery-results${active === featured ? " gallery-featured" : ""}`} key={active.name}>
          {active.projects.map((project, index) => (
            <RevealOnScroll key={project.id} delay={Math.min(index, 4) * 55}>
              <ProjectCard project={project} loading={index < 2 ? "eager" : "lazy"} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
