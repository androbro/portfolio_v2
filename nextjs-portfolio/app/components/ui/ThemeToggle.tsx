"use client";

import { useTheme } from "./ThemeContext";

export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();

	return (
		<button
			onClick={toggleTheme}
			className="fixed top-7 left-6 md:top-7 md:left-8 z-50 px-3 py-1.5 text-xs md:text-sm bg-accent text-background font-bold uppercase tracking-wider hover:scale-105 transition-transform border-2 border-transparent hover:border-foreground"
			aria-label="Toggle Theme"
		>
			{theme === "modern" ? "Retro Mode" : "Modern Mode"}
		</button>
	);
}
