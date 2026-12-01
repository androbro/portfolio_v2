"use client";

import type { ExperienceItem } from "@/app/content/types";
import { type MotionValue, motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Markdown } from "../../ui/Markdown";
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

// One component per entry, so the hooks below aren't called inside a loop
function ExperienceRow({
	exp,
	index,
	scrollYProgress,
}: {
	exp: ExperienceItem;
	index: number;
	scrollYProgress: MotionValue<number>;
}) {
	const itemOpacity = useTransform(
		scrollYProgress,
		[0.1 + index * 0.05, 0.2 + index * 0.05, 1],
		[0, 1, 1],
	);
	const itemY = useTransform(
		scrollYProgress,
		[0.1 + index * 0.05, 0.2 + index * 0.05, 1],
		[50, 0, 0],
	);

	return (
		<motion.div
			className="group border-b border-white/10 pb-12 last:border-0"
			style={{
				opacity: itemOpacity,
				y: itemY,
			}}
		>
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
	const sectionRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});

	return (
		<div id="experience" ref={sectionRef} className="flex items-center justify-center py-20">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<div className="relative">
					<SectionTitle title="Work Experience" />
					<div className="space-y-12">
						{experiences.map((exp, index) => (
							<ExperienceRow
								key={`${exp.company}-${exp.startDate}`}
								exp={exp}
								index={index}
								scrollYProgress={scrollYProgress}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
