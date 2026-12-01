"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";
import { Bio } from "./Bio";

export function Content() {
	return (
		<div className="grid grid-cols-1 gap-8 text-lg text-white/80">
			<motion.p className="pb-3 border-b text-white/60" {...fadeInUp()}>
				This is me
			</motion.p>

			<div className="flex flex-col md:flex-row gap-8">
				<div className="md:w-1/3">
					<motion.h4
						className="text-5xl md:text-2xl font-normal md:font-light mb-4"
						{...fadeInUp(0.1)}
					>
						Hi, I'm Koen.
					</motion.h4>
				</div>

				<Bio />
			</div>
		</div>
	);
}
