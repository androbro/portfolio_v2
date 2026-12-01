"use client";

import { motion } from "motion/react";
import { DownloadResumeButton } from "../../ui/DownloadResumeButton";
import { ScrollArrow } from "../../ui/ScrollArrow";
import { Bio } from "./components/Bio";
import { ContactButton } from "./components/ContactButton";
import { Heading } from "./components/Heading";
import { Stats } from "./components/stats/Stats";
import { useWorkingHours } from "./hooks/useWorkingHours";

interface HeroClientProps {
	projectsCount: number;
	yearsExperience: number;
	currentCompany?: string;
}

export function HeroClient({ projectsCount, yearsExperience, currentCompany }: HeroClientProps) {
	const workHours = useWorkingHours();

	return (
		<div id="hero" className="relative flex min-h-screen items-center justify-center pt-28 pb-24">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<ScrollArrow
					className="absolute bottom-6 left-1/2 hidden h-auto w-36 -translate-x-1/2 md:block"
					strokeColor="rgba(255, 255, 255, 0.25)"
					fillColor="rgba(255, 255, 255, 0.12)"
				/>
				<div className="flex flex-col items-start">
					<motion.p
						className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm uppercase tracking-widest text-white/60"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
					>
						<span className="text-white">Koen De Vulder</span>
						{currentCompany && (
							<span className="flex items-center gap-2">
								<span className="relative flex h-2 w-2">
									<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
									<span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
								</span>
								Currently at {currentCompany}
							</span>
						)}
					</motion.p>
					<Heading />
					<Bio company={currentCompany} />
					<div className="flex flex-wrap gap-4">
						<ContactButton />
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.9 }}
						>
							<DownloadResumeButton variant="secondary" />
						</motion.div>
					</div>
					<Stats
						yearsExperience={yearsExperience}
						projectsCount={projectsCount}
						workHours={workHours}
					/>
				</div>
			</div>
		</div>
	);
}
