import { SectionTitle } from "@/app/components/features/common/SectionTitle";
import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";

export function Features({ features }: { features: ProjectItem["features"] }) {
	if (features.length === 0) return null;

	return (
		<div className="mt-24">
			<SectionTitle title="Key Features" />
			<ul className="grid gap-3 sm:grid-cols-2">
				{features.map((feature, index) => (
					<motion.li
						key={feature}
						className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-white/80"
						{...fadeInUp((index % 2) * 0.05)}
					>
						<svg
							className="mt-1 h-4 w-4 shrink-0 text-accent"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="3"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M20 6 9 17l-5-5" />
						</svg>
						<span>{feature}</span>
					</motion.li>
				))}
			</ul>
		</div>
	);
}
