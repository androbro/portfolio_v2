"use client";

import { motion } from "motion/react";
import { fadeInUp } from "../../../ui/fadeIn";

export function Bio() {
	return (
		<div className="md:w-2/3 space-y-6">
			<motion.p className="font-light" {...fadeInUp(0.1)}>
				I'm a frontend developer with experience in building web and mobile applications using
				React, React Native, and Angular. My work focuses on creating responsive and user-friendly
				interfaces.
			</motion.p>

			<motion.p className="font-light" {...fadeInUp(0.2)}>
				I prioritize delivering optimal user experiences by considering the audience's needs and
				project requirements. Currently, I'm expanding my expertise in React and JavaScript to
				become a full-stack React developer and mentor others in the tech community.
			</motion.p>

			<motion.p className="font-light" {...fadeInUp(0.3)}>
				Beyond coding, I enjoy playing the piano, baking, cooking, and gaming. I also stay updated
				with the latest tech developments by watching YouTube and following tech news.
			</motion.p>
		</div>
	);
}
