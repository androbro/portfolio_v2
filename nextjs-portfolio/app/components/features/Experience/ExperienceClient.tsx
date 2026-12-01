"use client";

import type { ExperienceItem } from "@/app/content/types";
import { motion } from "motion/react";
import { Markdown } from "../../ui/Markdown";
import { fadeInUp } from "../../ui/fadeIn";
import { SectionTitle } from "../common/SectionTitle";

interface ExperienceClientProps {
	experiences: ExperienceItem[];
}

const MONTH_NAMES = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

// "2022-07-01" -> "July 2022". Read from the string: new Date("YYYY-MM-DD") is UTC,
// which shows the previous month for visitors west of UTC.
function formatMonth(date: string): string {
	const [year, month] = date.split("-").map(Number);
	return `${MONTH_NAMES[month - 1]} ${year}`;
}

function ExperienceRow({ exp }: { exp: ExperienceItem }) {
	const isCurrent = exp.endDate === null;

	return (
		<motion.li className="relative pb-16 pl-8 last:pb-0 md:pl-12" {...fadeInUp()}>
			{/* Timeline dot: filled for the current job */}
			<span
				className={`absolute top-1.5 -left-[7px] h-3.5 w-3.5 rounded-full border-2 ${
					isCurrent ? "border-accent bg-accent" : "border-white/40 bg-background"
				}`}
				aria-hidden="true"
			/>
			<p className="mb-3 flex flex-wrap items-center gap-3 text-sm uppercase tracking-widest text-white/50">
				{formatMonth(exp.startDate)} - {exp.endDate ? formatMonth(exp.endDate) : "Present"}
				{isCurrent && (
					<span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs normal-case tracking-normal text-accent">
						Current
					</span>
				)}
			</p>
			<h3 className="text-3xl font-light md:text-4xl">{exp.role}</h3>
			<p className="mt-1 mb-6 text-lg text-accent">{exp.company}</p>
			<div className="max-w-3xl">
				<Markdown variant="experience">{exp.description}</Markdown>
			</div>
		</motion.li>
	);
}

export function ExperienceClient({ experiences }: ExperienceClientProps) {
	return (
		<div id="experience" className="flex items-center justify-center py-20">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<SectionTitle title="Work Experience" />
				<ol className="ml-2 border-l border-white/15 md:ml-3">
					{experiences.map((exp) => (
						<ExperienceRow key={`${exp.company}-${exp.startDate}`} exp={exp} />
					))}
				</ol>
			</div>
		</div>
	);
}
