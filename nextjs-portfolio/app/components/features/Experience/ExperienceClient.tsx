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
	return (
		<motion.div className="group border-b border-white/10 pb-12 last:border-0" {...fadeInUp()}>
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
				<h3 className="text-4xl md:text-5xl font-light group-hover:text-accent transition-colors">
					{exp.role}
				</h3>
				<span className="text-white/60">
					{formatMonth(exp.startDate)} - {exp.endDate ? formatMonth(exp.endDate) : "Present"}
				</span>
			</div>
			<span className="text-xl text-white/80 mb-4 block">{exp.company}</span>
			<div className="text-white/70 max-w-3xl font-light">
				<Markdown variant="experience">{exp.description}</Markdown>
			</div>
		</motion.div>
	);
}

export function ExperienceClient({ experiences }: ExperienceClientProps) {
	return (
		<div id="experience" className="flex items-center justify-center py-20">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<div className="relative">
					<SectionTitle title="Work Experience" />
					<div className="space-y-12">
						{experiences.map((exp) => (
							<ExperienceRow key={`${exp.company}-${exp.startDate}`} exp={exp} />
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
