import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "./components/ui/buttonStyles";

export default function NotFound() {
	return (
		<main className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-start justify-center px-6 pt-24">
			<p className="mb-4 font-mono text-sm text-accent">404</p>
			<h1 className="mb-6 text-5xl font-light md:text-7xl">This page doesn't exist.</h1>
			<p className="mb-10 text-lg font-light text-white/60">
				The link may be old, or the page has moved. Let's get you back on track.
			</p>
			<div className="flex flex-wrap gap-4">
				<Link href="/" className={buttonPrimary}>
					Back to home
				</Link>
				<Link href="/#projects" className={buttonSecondary}>
					See my projects
				</Link>
			</div>
		</main>
	);
}
