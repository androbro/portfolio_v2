import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";

export function MetaStrip({ project }: { project: ProjectItem }) {
	return (
		<motion.dl
			className="mx-auto mb-20 grid max-w-5xl gap-8 border-y border-white/10 px-6 py-8 text-center md:grid-cols-[auto_auto_1fr] md:gap-12 md:text-left"
			{...fadeInUp()}
		>
			<div>
				<dt className="mb-1 text-xs uppercase tracking-widest text-white/40">Year</dt>
				<dd className="text-lg text-white">{project.year}</dd>
			</div>
			{project.duration && (
				<div>
					<dt className="mb-1 text-xs uppercase tracking-widest text-white/40">Duration</dt>
					<dd className="text-lg text-white">{project.duration}</dd>
				</div>
			)}
			{project.tags.length > 0 && (
				<div>
					<dt className="mb-2 text-xs uppercase tracking-widest text-white/40">Built with</dt>
					<dd className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-white/80 md:justify-start">
						{project.tags.map((tag) => (
							<span key={tag}>{tag}</span>
						))}
					</dd>
				</div>
			)}
		</motion.dl>
	);
}
