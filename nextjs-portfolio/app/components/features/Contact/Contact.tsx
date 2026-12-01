"use client";

import { motion } from "motion/react";
import { DownloadResumeButton } from "../../ui/DownloadResumeButton";
import { buttonSecondary } from "../../ui/buttonStyles";
import { fadeInUp } from "../../ui/fadeIn";
import { SectionTitle } from "../common/SectionTitle";

const SOCIALS = [
	{ label: "GitHub", href: "https://github.com/androbro" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/koendevulder" },
];

export function Contact() {
	return (
		<div id="contact" className="flex items-center justify-center py-20 md:py-32">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<SectionTitle title="Get In Touch" />
				<motion.div className="mb-10" {...fadeInUp()}>
					<h3 className="mb-4 text-4xl font-light md:text-6xl">
						Interested in working together?
						<br />
						Let's connect.
					</h3>
					<p className="max-w-2xl text-lg font-light text-white/60">
						I'm always open to new projects, creative ideas or opportunities to be part of your
						vision. The quickest way to reach me is by email.
					</p>
				</motion.div>

				{/* The email is the main call to action */}
				<motion.a
					href="mailto:devulderk@gmail.com"
					className="group mb-12 inline-flex items-center gap-3 break-all text-3xl font-light text-white transition-colors hover:text-accent md:text-5xl"
					{...fadeInUp(0.1)}
				>
					<span className="border-b-2 border-accent/60 pb-1 transition-colors group-hover:border-accent">
						devulderk@gmail.com
					</span>
					<span
						className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
						aria-hidden="true"
					>
						↗
					</span>
				</motion.a>

				<motion.div className="flex flex-wrap gap-4" {...fadeInUp(0.2)}>
					<DownloadResumeButton variant="secondary" />
					{SOCIALS.map((social) => (
						<a
							key={social.label}
							href={social.href}
							target="_blank"
							rel="noopener noreferrer"
							className={buttonSecondary}
						>
							{social.label} <span aria-hidden="true">↗</span>
						</a>
					))}
				</motion.div>
			</div>
		</div>
	);
}
