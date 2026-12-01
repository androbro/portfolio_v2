import { projects } from "@/app/content/projects";
import { ProjectsClient } from "./ProjectsClient";

export function Projects() {
	return <ProjectsClient projects={projects} />;
}
