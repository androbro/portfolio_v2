"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";
import { TechIcon } from "./TechIcon";

export type Tech = {
	name: string;
	iconUrl: string;
};

export function CategorySection({ label, techs }: { label: string; techs: Tech[] }) {
	return (
		<motion.div className="grid gap-6 py-8 md:grid-cols-[14rem_1fr] md:gap-10" {...fadeInUp()}>
			<h3 className="text-sm font-medium uppercase tracking-widest text-white/50 md:pt-2">
				{label}
			</h3>
			<ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
				{techs.map((tech) => (
					<li key={tech.name} className="group flex min-w-0 items-center gap-3">
						<TechIcon tech={tech} />
						<span className="min-w-0 break-words text-white/80 transition-colors group-hover:text-white">
							{tech.name}
						</span>
					</li>
				))}
			</ul>
		</motion.div>
	);
}
