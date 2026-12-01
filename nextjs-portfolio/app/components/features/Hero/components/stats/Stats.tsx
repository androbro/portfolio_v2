import { StatItem } from "./StatItem";

export interface StatsProps {
	yearsExperience: number;
	projectsCount: number;
	workHours: number;
}

export function Stats({ yearsExperience, projectsCount, workHours }: StatsProps) {
	return (
		<div className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
			<StatItem value={yearsExperience} label="Years of experience" delay={1.0} />
			<StatItem value={projectsCount} label="Projects shipped" delay={1.1} />
			<StatItem
				value={`${(workHours / 1000).toLocaleString("en-US")}K`}
				label="Hours coded"
				delay={1.2}
			/>
		</div>
	);
}
