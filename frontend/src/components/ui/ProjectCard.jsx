import { ArrowUpRight } from "lucide-react";

export const ProjectCard = ({ project, loading = "lazy" }) => {
  const hasLink = project.link && project.link !== "#";
  const action = project.category === "Notes" ? "Open the notes" : "View project";
  const title = project.title.replace(/\.$/, "");

  return (
    <article className="project-card">
      <div className="project-image">
        <img src={project.image} alt="" loading={loading} decoding="async" />
      </div>
      <div className="project-caption">
        <div>
          <p className="project-category">{project.category}</p>
          <h3>{title}</h3>
        </div>
        {hasLink && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`${action} – ${title} (opens in a new tab)`}
          >
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        )}
      </div>
      <p className="project-description">{project.description}</p>
      <ul className="project-skills" aria-label="Technologies">
        {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </article>
  );
};
