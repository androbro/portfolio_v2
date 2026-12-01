import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const appear = (delay: number) =>
	({
		initial: { opacity: 0, y: 20 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.6, ease: "easeOut", delay },
	}) as const;

export function ProjectHero({ project }: { project: ProjectItem }) {
	return (
		<div className="relative isolate overflow-hidden">
			{/* Backdrop: the project image itself, blurred into a colour wash */}
			<div className="absolute inset-0 -z-10" aria-hidden="true">
				{project.image ? (
					<Image
						src={project.image}
						alt=""
						fill
						priority
						quality={30}
						sizes="50vw"
						className="scale-125 object-cover opacity-50 blur-3xl saturate-150"
					/>
				) : (
					<div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
				)}
				{/* Fade into the page background at the bottom */}
				<div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
			</div>

			<div className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-16 text-center md:pt-28 md:pb-24">
				<motion.div className="mb-10 self-start" {...appear(0)}>
					<Link
						href="/#projects"
						className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-accent"
					>
						<span className="transition-transform group-hover:-translate-x-1">←</span>
						All projects
					</Link>
				</motion.div>

				{project.image && (
					<motion.div
						className="relative mb-12 h-64 w-full max-w-3xl md:h-[26rem]"
						{...appear(0.05)}
					>
						{/* contain: project images range from phone screenshots to wide banners */}
						<Image
							src={project.image}
							alt={`${project.title} preview`}
							fill
							priority
							sizes="(min-width: 768px) 768px, 100vw"
							className="object-contain drop-shadow-2xl"
						/>
					</motion.div>
				)}

				<motion.p
					className="mb-4 text-sm font-medium uppercase tracking-widest text-accent"
					{...appear(0.1)}
				>
					{project.year}
					{project.duration && <span className="text-white/60"> · {project.duration}</span>}
				</motion.p>
				<motion.h1 className="mb-6 text-5xl font-light md:text-7xl" {...appear(0.15)}>
					{project.title}
				</motion.h1>
				<motion.p
					className="mb-10 max-w-2xl text-lg font-light leading-relaxed text-white/75 md:text-xl"
					{...appear(0.2)}
				>
					{project.description}
				</motion.p>

				{(project.url || project.repositoryUrl) && (
					<motion.div className="flex flex-wrap justify-center gap-3" {...appear(0.25)}>
						{project.url && (
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-medium text-black transition-colors hover:bg-white"
							>
								Visit website <span aria-hidden="true">↗</span>
							</a>
						)}
						{project.repositoryUrl && (
							<a
								href={project.repositoryUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-white transition-colors hover:border-accent hover:text-accent"
							>
								Source code <span aria-hidden="true">↗</span>
							</a>
						)}
					</motion.div>
				)}
			</div>
		</div>
	);
}
