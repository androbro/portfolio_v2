import { motion } from "motion/react";

interface StatItemProps {
	value: string | number;
	label: string;
	delay?: number;
}

export function StatItem({ value, label, delay = 1.0 }: StatItemProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay }}
		>
			<span className="block text-3xl font-bold text-accent md:text-5xl">{value}+</span>
			<span className="text-sm text-white/60">{label}</span>
		</motion.div>
	);
}
