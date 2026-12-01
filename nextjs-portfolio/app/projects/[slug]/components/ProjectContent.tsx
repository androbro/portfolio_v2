import { Markdown } from "@/app/components/ui/Markdown";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import { Challenges } from "./Challenges";
import { Features } from "./Features";
import { ScreenshotGallery } from "./ScreenshotGallery";

export function ProjectContent({ project }: { project: ProjectItem }) {
	return (
		<motion.div
			className="max-w-none"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, delay: 0.3 }}
		>
			<Markdown variant="project">{project.fullDescription || project.description}</Markdown>
			<Features features={project.features} />
			<Challenges challenges={project.challenges} />
			<ScreenshotGallery screenshots={project.screenshots} />
		</motion.div>
	);
}
