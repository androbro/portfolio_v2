import { techStack } from "@/app/content/techStack";
import { TechStackClient, type TechStackDataType } from "./TechStackClient";

// Group the tech stack by category: { frontend: [...], backend: [...] }
const techStackByCategory = techStack.reduce<TechStackDataType>((groups, tech) => {
	groups[tech.category] ??= [];
	groups[tech.category].push({ name: tech.name, iconUrl: tech.icon ?? "" });
	return groups;
}, {});

export function TechStack() {
	return <TechStackClient techStackData={techStackByCategory} />;
}
