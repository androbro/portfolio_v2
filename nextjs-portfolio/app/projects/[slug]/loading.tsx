// Shown while a project page loads (pages are pre-built, so this is rare)
export default function Loading() {
	return (
		<main className="mx-auto w-full max-w-6xl px-6 md:px-10 pt-28 pb-24">
			<div className="grid gap-10 lg:grid-cols-2 lg:items-center">
				<div className="space-y-5">
					<div className="h-4 w-32 rounded bg-white/10 animate-pulse" />
					<div className="h-14 w-3/4 rounded bg-white/10 animate-pulse" />
					<div className="h-5 w-full rounded bg-white/10 animate-pulse" />
					<div className="h-5 w-5/6 rounded bg-white/10 animate-pulse" />
				</div>
				<div className="h-72 md:h-96 rounded-2xl bg-white/10 animate-pulse" />
			</div>
		</main>
	);
}
