export function TechIcon({ tech }: { tech: { name: string; iconUrl: string } }) {
	if (!tech.iconUrl) return <div className="h-9 w-9 shrink-0" aria-hidden="true" />;
	return (
		<img
			src={tech.iconUrl}
			alt=""
			className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-110"
		/>
	);
}
