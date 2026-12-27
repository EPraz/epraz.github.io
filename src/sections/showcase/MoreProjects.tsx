import { moreProjects } from "../../contants/selectedProjects";
import ProjectLinks from "./ProjectLinks";
import "./more-projects.css";

const MoreProjects = () => (
  <div className="more-projects">
    <h3 className="more-projects-title">More projects</h3>
    <ul className="more-projects-list">
      {moreProjects.map((project) => (
        <li key={project.id}>
          <article aria-labelledby={`${project.id}-title`}>
            <h4 id={`${project.id}-title`}>{project.title}</h4>
            <p className="more-projects-category">{project.category}</p>
            <p>{project.summary}</p>
            <p className="more-projects-stack">{project.stack.join(" · ")}</p>
            <ProjectLinks project={project} />
            <p className="more-projects-note">{project.note}</p>
          </article>
        </li>
      ))}
    </ul>
  </div>
);

export default MoreProjects;
