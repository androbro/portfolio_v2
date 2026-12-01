// Shown while a project page loads (pages are pre-built, so this is rare)
export default function Loading() {
	return (
		<main className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-28">
			<div className="mb-12 h-64 w-full max-w-3xl rounded-2xl bg-white/10 animate-pulse md:h-[26rem]" />
			<div className="mb-4 h-4 w-32 rounded bg-white/10 animate-pulse" />
			<div className="mb-6 h-14 w-2/3 rounded bg-white/10 animate-pulse" />
			<div className="h-5 w-1/2 rounded bg-white/10 animate-pulse" />
		</main>
	);
}
