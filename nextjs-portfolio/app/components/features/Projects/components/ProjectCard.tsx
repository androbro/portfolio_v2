"use client";

import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { fadeInUp } from "../../../ui/fadeIn";

interface ProjectCardProps {
	project: ProjectItem;
	index: number;
}

// A card is a plain link to the project page: hover effects are CSS only, so the
// grid never changes size and nothing can jump.
export function ProjectCard({ project, index }: ProjectCardProps) {
	const visibleTags = project.tags.slice(0, 3);
	const hiddenTagCount = project.tags.length - visibleTags.length;

	return (
		<motion.div className="h-full" {...fadeInUp((index % 2) * 0.1)}>
			<Link
				href={`/projects/${project.slug}`}
				className="group flex h-full flex-col sm:flex-row overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-accent/60 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			>
				{/* Image tile: most card images are square logos, so show them whole (contain)
				    instead of cropping them to the card's wide shape */}
				<div className="relative h-40 sm:h-auto sm:w-44 lg:w-52 shrink-0 bg-black/30">
					{project.cardImage ? (
						<Image
							src={project.cardImage}
							alt=""
							fill
							sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 100vw"
							className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105"
						/>
					) : (
						<div className="flex h-full items-center justify-center text-sm text-white/40">
							No image
						</div>
					)}
				</div>

				<div className="flex min-w-0 flex-1 flex-col p-5">
					<div className="mb-2 flex items-start justify-between gap-3">
						<h3 className="text-xl lg:text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-accent">
							{project.title}
						</h3>
						<span className="shrink-0 rounded-full bg-black/40 px-2 py-0.5 text-sm font-medium text-white/70">
							{project.year}
						</span>
					</div>

					<p className="mb-4 line-clamp-3 text-sm lg:text-base text-white/70">
						{project.description}
					</p>

					<div className="mt-auto flex items-end justify-between gap-3">
						{project.tags.length > 0 && (
							<div className="flex flex-wrap gap-1.5">
								{visibleTags.map((tag) => (
									<span
										key={tag}
										className="rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-xs font-medium text-white/80"
									>
										{tag}
									</span>
								))}
								{hiddenTagCount > 0 && (
									<span className="rounded-full border border-accent/30 bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
										+{hiddenTagCount}
									</span>
								)}
							</div>
						)}
						<span className="shrink-0 text-sm font-medium text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
							View project →
						</span>
					</div>
				</div>
			</Link>
		</motion.div>
	);
}
