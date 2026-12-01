"use client";

import { AsterixIcon } from "@/app/assets/icons";
import { motion } from "motion/react";
import { fadeInUp } from "../../ui/fadeIn";

export function SectionTitle({ title }: { title: string }) {
	return (
		<div className="flex items-center gap-4 mb-12">
			<motion.div
				className="text-accent"
				animate={{ rotate: 360 }}
				transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
			>
				<AsterixIcon className="w-8 h-8" />
			</motion.div>
			<motion.h2 className="text-2xl uppercase" {...fadeInUp()}>
				{title}
			</motion.h2>
		</div>
	);
}
