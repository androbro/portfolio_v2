export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
	return (
		<div className="mb-10">
			<p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">{kicker}</p>
			<h2 className="text-3xl font-light md:text-5xl">{title}</h2>
		</div>
	);
}
