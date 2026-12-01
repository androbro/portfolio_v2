"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";
import { TechIcon } from "./TechIcon";

export type Tech = {
	name: string;
	iconUrl: string;
};

interface CategorySectionProps {
	category: string;
	techs: Tech[];
	isAnimated?: boolean;
}

export function CategorySection({ category, techs, isAnimated = false }: CategorySectionProps) {
	// Return the category section with proper animations
	return (
		<motion.div
			className="mb-20"
			// Default categories fade in on scroll; expanded ones are animated by the parent
			{...(isAnimated ? {} : fadeInUp())}
		>
			<div className="flex flex-col md:flex-row">
				{/* Category heading */}
				<div className="md:w-1/3 mb-8 md:mb-0">
					<h3 className="text-5xl font-bold text-gray-400 uppercase sticky top-20">{category}</h3>
				</div>

				{/* Technologies grid */}
				<div className="md:w-2/3">
					<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
						{techs.map((tech, techIndex) => {
							// If category is animated (expanded), stagger the tech items
							const delay = isAnimated ? techIndex * 0.05 + 0.2 : 0;

							return (
								<motion.div
									key={`${category}-${tech.name}`}
									className="flex flex-row items-center gap-4"
									initial={isAnimated ? { opacity: 0, y: 20, scale: 0.9 } : undefined}
									animate={
										isAnimated
											? {
													opacity: 1,
													y: 0,
													scale: 1,
													transition: {
														delay,
														duration: 0.4,
														type: "spring",
														stiffness: 200,
													},
												}
											: undefined
									}
									whileHover={{
										scale: 1.1,
										y: -5,
										transition: { duration: 0.2 },
									}}
								>
									<TechIcon tech={tech} />
									<span className="text-lg font-medium">{tech.name}</span>
								</motion.div>
							);
						})}
					</div>
				</div>
			</div>
		</motion.div>
	);
}
