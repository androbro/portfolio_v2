export function Footer() {
	return (
		<footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 py-8 text-sm text-white/50 sm:flex-row">
			<p>© {new Date().getFullYear()} Koen De Vulder</p>
			<a href="#hero" className="transition-colors hover:text-accent">
				Back to top ↑
			</a>
		</footer>
	);
}
