import { experience } from "@/app/content/experience";
import { projects } from "@/app/content/projects";
import { HeroClient } from "./HeroClient";

const YEAR_MS = 1000 * 60 * 60 * 24 * 365.25;

export function Hero() {
	// Years of experience: from the first job until now
	const starts = experience.map((job) => new Date(job.startDate).getTime());
	const yearsExperience =
		starts.length > 0 ? Math.floor((Date.now() - Math.min(...starts)) / YEAR_MS) : 0;

	// "Currently at …": the job without an end date
	const currentCompany = experience.find((job) => job.endDate === null)?.company;

	return (
		<HeroClient
			projectsCount={projects.length}
			yearsExperience={yearsExperience}
			currentCompany={currentCompany}
		/>
	);
}
