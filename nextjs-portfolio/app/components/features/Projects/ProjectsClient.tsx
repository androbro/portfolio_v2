"use client";

import type { ProjectItem } from "@/app/sanity/lib/transforms";
import { motion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { SectionTitle } from "../common/SectionTitle";
import { ProjectItemCard, ProjectMobileCard } from "./components";

interface ProjectsClientProps {
	projects: ProjectItem[];
}

export function ProjectsClient({ projects }: ProjectsClientProps) {
	const sectionRef = useRef<HTMLDivElement>(null);
	const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});

	const handleExpand = (index: number) => {
		setExpandedIndex(index === expandedIndex ? null : index);
	};

	return (
		<div id="projects" ref={sectionRef} className="flex items-center justify-center py-10 sm:py-20">
			<div className="content-container w-full md:w-4xl lg:w-6xl xl:w-7xl px-4 sm:px-6 md:px-8">
				<div className="relative">
					<SectionTitle title="My Projects" />

					{/* Mobile and tablet (< 1024px): tap a card to open the project page.
					    The breakpoint is CSS so the server renders the right layout, no flash. */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:hidden">
						{projects.map((project, index) => (
							<ProjectMobileCard
								key={project.title}
								project={project}
								index={index}
								scrollYProgress={scrollYProgress}
							/>
						))}
					</div>

					{/* Desktop (>= 1024px): expandable cards */}
					<motion.div
						className="relative hidden lg:block"
						layout
						transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
					>
						<motion.div
							className="grid grid-cols-2 gap-6 auto-rows-fr"
							layout
							transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
						>
							{projects.map((project, index) => (
								<ProjectItemCard
									key={project.title}
									project={project}
									index={index}
									scrollYProgress={scrollYProgress}
									isExpanded={expandedIndex === index}
									onExpand={() => handleExpand(index)}
									layoutId={`project-${index}`}
								/>
							))}
						</motion.div>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
