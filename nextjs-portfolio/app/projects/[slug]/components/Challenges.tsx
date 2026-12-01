import { SectionTitle } from "@/app/components/features/common/SectionTitle";
import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";

export function Challenges({ challenges }: { challenges: ProjectItem["challenges"] }) {
	if (challenges.length === 0) return null;

	return (
		<div className="mt-24">
			<SectionTitle title="Challenges" />
			<ol className="space-y-4">
				{challenges.map((item, index) => (
					<motion.li
						key={item.challenge}
						className="grid gap-4 rounded-xl border border-white/10 bg-white/5 p-6 md:grid-cols-[3rem_1fr]"
						{...fadeInUp()}
					>
						<span className="font-mono text-2xl text-accent">
							{String(index + 1).padStart(2, "0")}
						</span>
						<div>
							<h3 className="mb-4 text-lg font-medium text-white md:text-xl">{item.challenge}</h3>
							<p className="mb-1 text-xs font-medium uppercase tracking-widest text-white/40">
								Solution
							</p>
							<p className="leading-relaxed text-white/70">{item.solution}</p>
						</div>
					</motion.li>
				))}
			</ol>
		</div>
	);
}
