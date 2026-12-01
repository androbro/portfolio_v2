import { motion } from "motion/react";

export function Bio({ company }: { company?: string }) {
	return (
		<motion.p
			className="mb-10 max-w-2xl text-xl font-light leading-relaxed text-white/75 md:text-2xl"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.5 }}
		>
			I build clear, fast interfaces with React and TypeScript
			{company ? `, currently for the software behind robotic warehouses at ${company}.` : "."}
		</motion.p>
	);
}
