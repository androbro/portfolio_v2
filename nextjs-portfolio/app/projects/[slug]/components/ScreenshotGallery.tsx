import { SectionTitle } from "@/app/components/features/common/SectionTitle";
import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import Image from "next/image";

export function ScreenshotGallery({
	screenshots,
	title,
}: {
	screenshots: ProjectItem["screenshots"];
	title: string;
}) {
	if (screenshots.length === 0) return null;

	return (
		<div className="mt-24">
			<SectionTitle title="Screenshots" />
			<div className="grid gap-6 md:grid-cols-2">
				{screenshots.map((screenshot, index) => (
					<motion.figure key={screenshot.url} {...fadeInUp((index % 2) * 0.1)}>
						{/* Click to open the full-size image */}
						<a
							href={screenshot.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group relative block aspect-video overflow-hidden rounded-xl border border-white/10 bg-black/30 transition-colors hover:border-accent/60"
						>
							<Image
								src={screenshot.url}
								alt={screenshot.alt || `${title} screenshot`}
								fill
								sizes="(min-width: 768px) 50vw, 100vw"
								className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
							/>
						</a>
						{screenshot.caption && (
							<figcaption className="mt-2 text-sm text-white/60">{screenshot.caption}</figcaption>
						)}
					</motion.figure>
				))}
			</div>
		</div>
	);
}
