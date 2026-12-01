import Link from "next/link";

export function BackLink() {
	return (
		<Link
			href="/#projects"
			className="group mb-10 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-accent"
		>
			<span className="transition-transform group-hover:-translate-x-1">←</span>
			All projects
		</Link>
	);
}
