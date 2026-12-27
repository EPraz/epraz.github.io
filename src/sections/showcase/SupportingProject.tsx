import { useState } from "react";
import type { SupportingProjectData } from "../../contants/selectedProjects";
import ProjectLinks from "./ProjectLinks";
import "./supporting-project.css";

const SupportingProject = ({ project }: { project: SupportingProjectData }) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const titleId = `${project.id}-title`;

  return (
    <article className="supporting-project" aria-labelledby={titleId}>
      <div className="supporting-project-media">
        {imageUnavailable ? (
          <p role="status">{project.status === "live" ? "Preview unavailable. You can still open the live project below." : "Preview unavailable. You can still view the code below."}</p>
        ) : (
          <img src={project.cover} alt={project.coverAlt} width={project.width} height={project.height} loading="lazy" decoding="async" onError={() => setImageUnavailable(true)} />
        )}
      </div>
      <div className="supporting-project-body">
        <p className="section-kicker">{project.category}</p>
        <h3 id={titleId}>{project.title}</h3>
        <p className="supporting-project-summary">{project.summary}</p>
        <ul className="project-technologies" aria-label={`${project.title} technologies`}>
          {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <ProjectLinks project={project} />
        <p className="supporting-project-note">{project.note}</p>
      </div>
    </article>
  );
};

export default SupportingProject;
