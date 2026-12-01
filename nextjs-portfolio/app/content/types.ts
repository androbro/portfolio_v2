export interface ProjectItem {
	/** URL of the project page: /projects/<slug> */
	slug: string;
	title: string;
	year: string;
	duration?: string;
	/** Short text for cards */
	description: string;
	url?: string;
	repositoryUrl?: string;
	/** Header image on the project page (path in /public) */
	image?: string;
	/** Image on the project cards (path in /public) */
	cardImage?: string;
	tags: string[];
	features: string[];
	challenges: { challenge: string; solution: string }[];
	screenshots: { url: string; alt?: string; caption?: string }[];
	/** Markdown */
	fullDescription: string;
}

export interface ExperienceItem {
	company: string;
	role: string;
	/** YYYY-MM-DD */
	startDate: string;
	/** YYYY-MM-DD, or null for the current job */
	endDate: string | null;
	skills: string[];
	/** Markdown */
	description: string;
}

export interface TechItem {
	name: string;
	/** frontend, backend, database, devops-tools, mobile, other */
	category: string;
	/** Path in /public */
	icon?: string;
}
