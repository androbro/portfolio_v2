"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";

export function Header() {
	return (
		<motion.h3 className="text-4xl md:text-6xl font-light mb-22" {...fadeInUp()}>
			I create meaningful digital experiences that combine aesthetics with functionality and
			performance.
		</motion.h3>
	);
}
