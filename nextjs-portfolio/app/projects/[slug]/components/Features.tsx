import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

export function Features({ features }: { features: ProjectItem["features"] }) {
	if (features.length === 0) return null;

	return (
		<div className="mx-auto mt-28 max-w-3xl px-6">
			<SectionHeading kicker="What it does" title="Key features" />
			<ol className="border-t border-white/10">
				{features.map((feature, index) => (
					<motion.li
						key={feature}
						className="flex gap-6 border-b border-white/10 py-5 text-lg font-light text-white/80"
						{...fadeInUp()}
					>
						<span className="w-8 shrink-0 font-mono text-sm leading-7 text-accent">
							{String(index + 1).padStart(2, "0")}
						</span>
						<span>{feature}</span>
					</motion.li>
				))}
			</ol>
		</div>
	);
}
