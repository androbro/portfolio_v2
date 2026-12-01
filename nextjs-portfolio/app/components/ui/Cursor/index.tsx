"use client";

import { type Variants, motion, useMotionValue } from "motion/react";
import { useEffect } from "react";
import { useCursorContext } from "./CursorContext";
import "./cursor.css";

export function Cursor() {
	const { initialCursorVariant, animateCursorVariant, animateCursor } = useCursorContext();
	const cursorX = useMotionValue(-100);
	const cursorY = useMotionValue(-100);

	// A small ring that never fills, so it doesn't cover text or buttons
	const variants: Variants = {
		cursorEnter: { scale: 1, opacity: 1, transition: { duration: 0.2 } },
		cursorLeave: { scale: 0, opacity: 0, transition: { duration: 0.2 } },
		buttonHover: {
			scale: 2.2,
			opacity: 1,
			transition: { type: "spring", mass: 0.5, stiffness: 200, damping: 15 },
		},
		textHover: { scale: 0.5, opacity: 0.8, transition: { duration: 0.15 } },
	};

	useEffect(() => {
		// Track mouse movement
		const mouseMoveHandler = (e: MouseEvent) => {
			cursorX.set(e.clientX - 8);
			cursorY.set(e.clientY - 8);
		};

		// Handle cursor entering the page
		const mouseEnterHandler = () => {
			animateCursor("cursorEnter");
		};

		// Handle cursor leaving the page
		const mouseLeaveHandler = () => {
			animateCursor("cursorLeave");
		};

		// One delegated listener instead of listeners on every element: it also covers
		// elements rendered later (expanded project cards, project pages).
		const hoverHandler = (e: MouseEvent) => {
			const target = e.target as Element | null;
			if (target?.closest('a, button, [role="button"], input[type="submit"]')) {
				animateCursor("buttonHover");
			} else if (target?.closest("p, h1, h2, h3, h4, h5, h6, span")) {
				animateCursor("textHover");
			} else {
				animateCursor("cursorEnter");
			}
		};

		// Add event listeners
		window.addEventListener("mousemove", mouseMoveHandler);
		document.addEventListener("mouseover", hoverHandler);
		document.body.addEventListener("mouseenter", mouseEnterHandler);
		document.body.addEventListener("mouseleave", mouseLeaveHandler);

		// Cleanup event listeners on unmount
		return () => {
			window.removeEventListener("mousemove", mouseMoveHandler);
			document.removeEventListener("mouseover", hoverHandler);
			document.body.removeEventListener("mouseenter", mouseEnterHandler);
			document.body.removeEventListener("mouseleave", mouseLeaveHandler);
		};
	}, [animateCursor, cursorX, cursorY]);

	return (
		<motion.div
			className="cursor"
			variants={variants}
			initial={initialCursorVariant}
			animate={animateCursorVariant}
			style={{
				translateX: cursorX,
				translateY: cursorY,
			}}
		/>
	);
}
