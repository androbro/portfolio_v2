import Lenis from "lenis";

export const initSmoothScroll = () =>
	new Lenis({
		duration: 1.2,
		easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
		wheelMultiplier: 1,
		touchMultiplier: 2,
		smoothWheel: true,
		gestureOrientation: "vertical",
		// Lenis runs its own requestAnimationFrame loop and stops it on destroy()
		autoRaf: true,
		// Smooth-scroll same-page anchor links (#contact, /#projects)
		anchors: true,
	});
