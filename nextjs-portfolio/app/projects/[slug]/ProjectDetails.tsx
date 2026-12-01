"use client";

import { Markdown } from "@/app/components/ui/Markdown";
import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import {
	Challenges,
	Features,
	MetaStrip,
	ProjectHero,
	ProjectNav,
	ScreenshotGallery,
	SectionHeading,
} from "./components";

interface ProjectDetailsProps {
	project: ProjectItem;
	previous: ProjectItem;
	next: ProjectItem;
}

export default function ProjectDetails({ project, previous, next }: ProjectDetailsProps) {
	return (
		<main>
			<ProjectHero project={project} />
			<MetaStrip project={project} />

			{/* The story: one calm reading column */}
			<motion.article className="mx-auto max-w-3xl px-6" {...fadeInUp()}>
				<SectionHeading kicker="The project" title="The story" />
				<Markdown variant="project">{project.fullDescription || project.description}</Markdown>
			</motion.article>

			<ScreenshotGallery screenshots={project.screenshots} title={project.title} />
			<Features features={project.features} />
			<Challenges challenges={project.challenges} />
			<ProjectNav previous={previous} next={next} />
		</main>
	);
}
