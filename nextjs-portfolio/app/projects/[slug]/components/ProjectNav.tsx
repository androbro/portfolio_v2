import type { ProjectItem } from "@/app/content/types";
import Image from "next/image";
import Link from "next/link";

export function ProjectNav({ previous, next }: { previous: ProjectItem; next: ProjectItem }) {
	const nextImage = next.cardImage ?? next.image;

	return (
		<nav aria-label="More projects" className="mt-32">
			{/* Big "next project" banner with the next project's image as a blurred backdrop */}
			<Link
				href={`/projects/${next.slug}`}
				className="group relative isolate block overflow-hidden border-y border-white/10"
			>
				{nextImage && (
					<Image
						src={nextImage}
						alt=""
						fill
						quality={30}
						sizes="50vw"
						className="-z-10 scale-125 object-cover opacity-30 blur-2xl saturate-150 transition-opacity duration-500 group-hover:opacity-50"
					/>
				)}
				<div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
					<p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
						Next project
					</p>
					<p className="text-4xl font-light text-white transition-colors group-hover:text-accent md:text-6xl">
						{next.title} <span aria-hidden="true">→</span>
					</p>
				</div>
			</Link>

			<div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm sm:flex-row">
				<Link
					href={`/projects/${previous.slug}`}
					className="text-white/60 transition-colors hover:text-accent"
				>
					← {previous.title}
				</Link>
				<Link href="/#projects" className="text-white/60 transition-colors hover:text-accent">
					All projects
				</Link>
			</div>
		</nav>
	);
}
