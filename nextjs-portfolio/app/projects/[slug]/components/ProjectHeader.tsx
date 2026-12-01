import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import Image from "next/image";

const appear = (delay: number) =>
	({
		initial: { opacity: 0, y: 20 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.5, ease: "easeOut", delay },
	}) as const;

export function ProjectHeader({ project }: { project: ProjectItem }) {
	return (
		<header className="mb-16 grid gap-10 lg:mb-24 lg:grid-cols-2 lg:items-center lg:gap-16">
			<div>
				<motion.p
					className="mb-4 text-sm font-medium uppercase tracking-widest text-accent"
					{...appear(0)}
				>
					{project.year}
					{project.duration && <span className="text-white/50"> · {project.duration}</span>}
				</motion.p>
				<motion.h1 className="mb-6 text-4xl font-light md:text-6xl" {...appear(0.05)}>
					{project.title}
				</motion.h1>
				<motion.p
					className="mb-8 max-w-xl text-lg font-light leading-relaxed text-white/70 md:text-xl"
					{...appear(0.1)}
				>
					{project.description}
				</motion.p>

				{(project.url || project.repositoryUrl) && (
					<motion.div className="flex flex-wrap gap-3" {...appear(0.15)}>
						{project.url && (
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-medium text-black transition-colors hover:bg-white"
							>
								Visit website <span aria-hidden="true">↗</span>
							</a>
						)}
						{project.repositoryUrl && (
							<a
								href={project.repositoryUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-white transition-colors hover:border-accent hover:text-accent"
							>
								Source code <span aria-hidden="true">↗</span>
							</a>
						)}
					</motion.div>
				)}
			</div>

			{project.image && (
				<motion.div
					className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-black/30 md:h-96 lg:h-[28rem]"
					{...appear(0.1)}
				>
					{/* contain: project images range from phone screenshots to wide banners */}
					<Image
						src={project.image}
						alt={`${project.title} preview`}
						fill
						priority
						sizes="(min-width: 1024px) 560px, 100vw"
						className="object-contain p-6"
					/>
				</motion.div>
			)}
		</header>
	);
}
