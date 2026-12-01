"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";

export function Bio() {
	return (
		<div className="md:w-2/3 space-y-6">
			<motion.p className="font-light" {...fadeInUp(0.1)}>
				I've been building web and mobile applications since 2020, mostly with React, React Native,
				Angular and TypeScript. I care about interfaces that feel simple, even when the system
				behind them isn't.
			</motion.p>

			<motion.p className="font-light" {...fadeInUp(0.2)}>
				Today I'm a frontend developer at Movu Robotics, working on the software that runs automated
				warehouses: operator interfaces, dashboards and a shared component library. Before that I
				designed and built the Certifisc website from scratch, and worked as a consultant on
				logistics and public sector projects.
			</motion.p>

			<motion.p className="font-light" {...fadeInUp(0.3)}>
				Outside of work I play piano, cook, tinker with electronics and 3D printing, and travel by
				camper. And I'm usually building an app that fixes something in my own life.
			</motion.p>
		</div>
	);
}
