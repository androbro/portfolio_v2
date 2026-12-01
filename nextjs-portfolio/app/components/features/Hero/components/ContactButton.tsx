import { motion } from "motion/react";
import { buttonPrimary } from "../../../ui/buttonStyles";

export function ContactButton() {
	return (
		<motion.a
			href="#contact"
			className={buttonPrimary}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.8 }}
		>
			Contact me
		</motion.a>
	);
}
