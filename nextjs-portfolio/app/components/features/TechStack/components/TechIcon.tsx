export function TechIcon({ tech }: { tech: { name: string; iconUrl: string } }) {
	if (!tech.iconUrl) return <div className="w-16 h-16 shrink-0" aria-hidden="true" />;
	return (
		<img
			src={tech.iconUrl}
			alt={`${tech.name} logo`}
			className="w-16 h-16 object-contain shrink-0"
		/>
	);
}
