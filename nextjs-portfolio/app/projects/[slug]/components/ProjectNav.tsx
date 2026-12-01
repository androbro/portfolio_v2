import type { ProjectItem } from "@/app/content/types";
import Link from "next/link";

export function ProjectNav({ previous, next }: { previous: ProjectItem; next: ProjectItem }) {
	return (
		<nav aria-label="More projects" className="mt-24 border-t border-white/10 pt-10">
			<div className="grid gap-4 sm:grid-cols-2">
				<Link
					href={`/projects/${previous.slug}`}
					className="group rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-accent/60"
				>
					<span className="text-sm text-white/50">← Previous project</span>
					<span className="mt-2 block text-xl text-white transition-colors group-hover:text-accent">
						{previous.title}
					</span>
				</Link>
				<Link
					href={`/projects/${next.slug}`}
					className="group rounded-xl border border-white/10 bg-white/5 p-6 text-right transition-colors hover:border-accent/60"
				>
					<span className="text-sm text-white/50">Next project →</span>
					<span className="mt-2 block text-xl text-white transition-colors group-hover:text-accent">
						{next.title}
					</span>
				</Link>
			</div>
			<div className="mt-8 text-center">
				<Link
					href="/#projects"
					className="text-sm text-white/60 transition-colors hover:text-accent"
				>
					View all projects
				</Link>
			</div>
		</nav>
	);
}
