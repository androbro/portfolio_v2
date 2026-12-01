import { client } from "@/app/sanity/client";
import { allExperienceQuery, allProjectsQuerySimple } from "@/app/sanity/lib/queries"; // Import queries
import type { SanityDocument } from "@sanity/client";
import { HeroClient } from "./HeroClient";

const options = { next: { revalidate: 30 } };

const YEAR_MS = 1000 * 60 * 60 * 24 * 365.25;

// Word-boundary matches, so "ui" doesn't match "build" and "api" doesn't match "rapid"
const FRONTEND_ROLE = /\b(front[- ]?end|ui|react)\b/i;
const BACKEND_ROLE = /\b(back[- ]?end|server|api)\b/i;
const GENERIC_ROLE = /\b(developer|engineer|full[- ]?stack)\b/i;

type Job = { role: string; start: number; end: number };

/** Total time covered by the jobs, counting overlapping periods once. */
function mergedDuration(jobs: Job[]): number {
	const sorted = [...jobs].sort((a, b) => a.start - b.start);
	let total = 0;
	let currentStart = -1;
	let currentEnd = -1;
	for (const job of sorted) {
		if (job.start > currentEnd) {
			if (currentEnd > currentStart) total += currentEnd - currentStart;
			currentStart = job.start;
			currentEnd = job.end;
		} else {
			currentEnd = Math.max(currentEnd, job.end);
		}
	}
	if (currentEnd > currentStart) total += currentEnd - currentStart;
	return total;
}

/** Round to whole months first, so the result never reads "1 year and 12 months". */
function toYearsAndMonths(durationMs: number) {
	const totalMonths = Math.round((durationMs / YEAR_MS) * 12);
	return { years: Math.floor(totalMonths / 12), months: totalMonths % 12 };
}

export async function Hero() {
	// Fetch project data from Sanity
	const projectItems = await client.fetch<SanityDocument[]>(
		allProjectsQuerySimple, // Use imported query
		{},
		options,
	);

	// Count total projects
	const projectsCount = projectItems.length;

	// Fetch experience data from Sanity
	const experienceItems = await client.fetch<SanityDocument[]>(
		allExperienceQuery, // Use imported query
		{},
		options,
	);

	// Calculate years of experience
	const now = Date.now();
	const jobs = experienceItems
		.filter((exp) => exp.startDate)
		.map((exp) => ({
			role: String(exp.role ?? ""),
			start: new Date(exp.startDate).getTime(),
			end: exp.endDate ? new Date(exp.endDate).getTime() : now,
		}));

	// Total: from the first job until now
	const earliestStart = jobs.length > 0 ? Math.min(...jobs.map((job) => job.start)) : now;
	const totalYearsExperience = Math.floor((now - earliestStart) / YEAR_MS);

	// Per area: merge overlapping jobs so parallel roles aren't counted twice.
	// Generic roles (developer, engineer, full stack) count for both areas.
	const isGeneric = (role: string) =>
		!FRONTEND_ROLE.test(role) && !BACKEND_ROLE.test(role) && GENERIC_ROLE.test(role);
	const frontend = toYearsAndMonths(
		mergedDuration(jobs.filter((job) => FRONTEND_ROLE.test(job.role) || isGeneric(job.role))),
	);
	const backend = toYearsAndMonths(
		mergedDuration(jobs.filter((job) => BACKEND_ROLE.test(job.role) || isGeneric(job.role))),
	);

	// Return the client component with the fetched data
	return (
		<HeroClient
			projectsCount={projectsCount}
			yearsExperience={totalYearsExperience}
			frontendYears={frontend.years}
			backendYears={backend.years}
			frontendMonths={frontend.months}
			backendMonths={backend.months}
		/>
	);
}
