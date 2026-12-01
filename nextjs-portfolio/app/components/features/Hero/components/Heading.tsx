import { motion } from "motion/react";

// One <h1> for the page (SEO and screen readers); the two lines animate separately
export function Heading() {
	return (
		<h1 className="text-5xl md:text-7xl font-bold mb-6">
			<motion.span
				className="block text-accent"
				initial={{ opacity: 0, y: 50 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 1 }}
			>
				FRONTEND
			</motion.span>
			<motion.span
				className="block ml-4"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 1, delay: 0.5 }}
			>
				DEVELOPER
			</motion.span>
		</h1>
	);
}
