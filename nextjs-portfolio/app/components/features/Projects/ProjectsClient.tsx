import type { ProjectItem } from "@/app/content/types";
import { SectionTitle } from "../common/SectionTitle";
import { ProjectCard } from "./components";

interface ProjectsClientProps {
	projects: ProjectItem[];
}

export function ProjectsClient({ projects }: ProjectsClientProps) {
	return (
		<div id="projects" className="flex items-center justify-center py-10 sm:py-20">
			<div className="content-container w-full md:w-4xl lg:w-6xl xl:w-7xl px-4 sm:px-6 md:px-8">
				<SectionTitle title="My Projects" />
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
					{projects.map((project, index) => (
						<ProjectCard key={project.slug} project={project} index={index} />
					))}
				</div>
			</div>
		</div>
	);
}
