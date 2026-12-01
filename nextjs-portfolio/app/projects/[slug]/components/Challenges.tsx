import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

export function Challenges({ challenges }: { challenges: ProjectItem["challenges"] }) {
	if (challenges.length === 0) return null;

	return (
		<div className="mx-auto mt-28 max-w-3xl px-6">
			<SectionHeading kicker="Behind the scenes" title="Challenges" />
			<div className="space-y-14">
				{challenges.map((item) => (
					<motion.blockquote
						key={item.challenge}
						className="border-l-2 border-accent pl-6"
						{...fadeInUp()}
					>
						<p className="mb-5 text-2xl font-light leading-snug text-white md:text-3xl">
							{item.challenge}
						</p>
						<p className="mb-2 text-xs font-medium uppercase tracking-widest text-white/40">
							How I solved it
						</p>
						<p className="text-lg font-light leading-relaxed text-white/70">{item.solution}</p>
					</motion.blockquote>
				))}
			</div>
		</div>
	);
}
