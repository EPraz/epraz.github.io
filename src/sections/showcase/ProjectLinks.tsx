import type { SupportingProjectData } from "../../contants/selectedProjects";

const ProjectLinks = ({ project }: { project: SupportingProjectData }) => (
  <div className="section-actions">
    {project.status === "live" && <a className="site-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel} <span aria-hidden="true">↗</span></a>}
    {project.status === "in-development" && <span className="section-kicker">In development</span>}
    {project.repoUrl && <a className="site-link" href={project.repoUrl} target="_blank" rel="noreferrer">View code</a>}
    {project.walkthroughUrl && <a className="site-link" href={project.walkthroughUrl} target="_blank" rel="noreferrer">{project.walkthroughLabel ?? "Watch walkthrough"}</a>}
  </div>
);

export default ProjectLinks;
