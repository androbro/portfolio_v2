import { TECH_CATEGORIES } from "@/app/content/techCategories";
import { techStack } from "@/app/content/techStack";
import { TechStackClient } from "./TechStackClient";

// Categories in display order, each with its technologies
const groups = TECH_CATEGORIES.map(({ key, label }) => ({
	key,
	label,
	techs: techStack
		.filter((tech) => tech.category === key)
		.map((tech) => ({ name: tech.name, iconUrl: tech.icon ?? "" })),
})).filter((group) => group.techs.length > 0);

export function TechStack() {
	return <TechStackClient groups={groups} />;
}
