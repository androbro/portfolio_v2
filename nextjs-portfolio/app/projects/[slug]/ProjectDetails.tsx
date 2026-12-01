"use client";

import { Markdown } from "@/app/components/ui/Markdown";
import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import {
	BackLink,
	Challenges,
	Features,
	ProjectFacts,
	ProjectHeader,
	ProjectNav,
	ScreenshotGallery,
} from "./components";

interface ProjectDetailsProps {
	project: ProjectItem;
	previous: ProjectItem;
	next: ProjectItem;
}

export default function ProjectDetails({ project, previous, next }: ProjectDetailsProps) {
	return (
		<main className="mx-auto w-full max-w-6xl px-6 md:px-10 pt-28 pb-24">
			<BackLink />
			<ProjectHeader project={project} />

			{/* Story + facts. On mobile the facts come first, on desktop they sit in a sticky sidebar */}
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
				<motion.article {...fadeInUp()}>
					<Markdown variant="project">{project.fullDescription || project.description}</Markdown>
				</motion.article>
				<ProjectFacts project={project} />
			</div>

			<Features features={project.features} />
			<Challenges challenges={project.challenges} />
			<ScreenshotGallery screenshots={project.screenshots} title={project.title} />
			<ProjectNav previous={previous} next={next} />
		</main>
	);
}
