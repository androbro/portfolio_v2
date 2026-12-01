import { experience } from "@/app/content/experience";
import { ExperienceClient } from "./ExperienceClient";

export function Experience() {
	return <ExperienceClient experiences={experience} />;
}
