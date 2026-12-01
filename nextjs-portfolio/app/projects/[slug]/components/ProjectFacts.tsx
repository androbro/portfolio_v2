import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";

export function ProjectFacts({ project }: { project: ProjectItem }) {
	return (
		<motion.aside className="order-first lg:order-none" {...fadeInUp(0.1)}>
			<div className="rounded-xl border border-white/10 bg-white/5 p-6 lg:sticky lg:top-28">
				<h2 className="mb-5 text-sm font-medium uppercase tracking-widest text-white/50">
					At a glance
				</h2>
				<dl className="space-y-4 text-sm">
					<div className="flex justify-between gap-4">
						<dt className="text-white/50">Year</dt>
						<dd className="text-white">{project.year}</dd>
					</div>
					{project.duration && (
						<div className="flex justify-between gap-4">
							<dt className="text-white/50">Duration</dt>
							<dd className="text-white">{project.duration}</dd>
						</div>
					)}
					{project.tags.length > 0 && (
						<div>
							<dt className="mb-3 text-white/50">Tech stack</dt>
							<dd className="flex flex-wrap gap-1.5">
								{project.tags.map((tag) => (
									<span
										key={tag}
										className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-xs text-white/80"
									>
										{tag}
									</span>
								))}
							</dd>
						</div>
					)}
				</dl>
			</div>
		</motion.aside>
	);
}
