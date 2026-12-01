import { fadeInUp } from "@/app/components/ui/fadeIn";
import type { ProjectItem } from "@/app/content/types";
import { motion } from "motion/react";
import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

export function ScreenshotGallery({
	screenshots,
	title,
}: {
	screenshots: ProjectItem["screenshots"];
	title: string;
}) {
	if (screenshots.length === 0) return null;

	return (
		<div className="mx-auto mt-28 max-w-5xl px-6">
			<SectionHeading kicker="A closer look" title="Screenshots" />
			<div className="space-y-12">
				{screenshots.map((screenshot) => (
					<motion.figure key={screenshot.url} {...fadeInUp()}>
						{/* Click to open the full-size image */}
						<a
							href={screenshot.url}
							target="_blank"
							rel="noopener noreferrer"
							className="relative block h-72 md:h-[34rem]"
						>
							<Image
								src={screenshot.url}
								alt={screenshot.alt || `${title} screenshot`}
								fill
								sizes="(min-width: 1024px) 1024px, 100vw"
								className="object-contain drop-shadow-2xl"
							/>
						</a>
						{screenshot.caption && (
							<figcaption className="mt-4 text-center text-sm text-white/60">
								{screenshot.caption}
							</figcaption>
						)}
					</motion.figure>
				))}
			</div>
		</div>
	);
}
