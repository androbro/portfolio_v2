/**
 * One-time fade-in when an element scrolls into view. Spread it on any motion element:
 *   <motion.p {...fadeInUp(0.1)}>…</motion.p>
 * Prefer this over scroll-linked opacity (useScroll + useTransform): scroll-linked fades
 * leave content half-transparent while it is on screen.
 */
export const fadeInUp = (delay = 0) =>
	({
		initial: { opacity: 0, y: 24 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.15 },
		transition: { duration: 0.6, ease: "easeOut", delay },
	}) as const;
