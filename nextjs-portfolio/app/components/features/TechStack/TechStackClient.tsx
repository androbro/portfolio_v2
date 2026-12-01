import { SectionTitle } from "../common/SectionTitle";
import { CategorySection, type Tech } from "./components/CategorySection";

interface TechStackClientProps {
	groups: { key: string; label: string; techs: Tech[] }[];
}

export function TechStackClient({ groups }: TechStackClientProps) {
	return (
		<div id="tech-stack" className="flex w-full flex-col items-center justify-center py-20">
			<div className="content-container w-full md:w-4xl lg:w-6xl xl:w-7xl">
				<SectionTitle title="My Stack" />
				<div className="divide-y divide-white/10 border-t border-white/10">
					{groups.map((group) => (
						<CategorySection key={group.key} label={group.label} techs={group.techs} />
					))}
				</div>
			</div>
		</div>
	);
}
