"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../ui/ThemeContext";

const MENU_LINKS = [
	{ href: "/#hero", label: "Home" },
	{ href: "/#about", label: "About" },
	{ href: "/#tech-stack", label: "Stack" },
	{ href: "/#experience", label: "Experience" },
	{ href: "/#projects", label: "Projects" },
	{ href: "/#contact", label: "Contact" },
];

export function Navbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const menuRef = useRef<HTMLElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);

	const toggleMobileMenu = () => {
		setMobileMenuOpen(!mobileMenuOpen);
	};

	const closeMenu = () => setMobileMenuOpen(false);
	const { theme, toggleTheme } = useTheme();

	// Close on Escape and on clicks outside the menu (the toggle button handles itself)
	useEffect(() => {
		if (!mobileMenuOpen) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setMobileMenuOpen(false);
		};
		const handlePointerDown = (e: PointerEvent) => {
			const target = e.target as Node;
			if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
			setMobileMenuOpen(false);
		};

		document.addEventListener("keydown", handleKeyDown);
		document.addEventListener("pointerdown", handlePointerDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("pointerdown", handlePointerDown);
		};
	}, [mobileMenuOpen]);

	return (
		<>
			{/* Hamburger Menu Button */}
			<button
				ref={buttonRef}
				type="button"
				className="fixed top-8 right-8 text-white z-50"
				onClick={toggleMobileMenu}
				aria-label="Toggle menu"
			>
				<motion.div
					animate={mobileMenuOpen ? "open" : "closed"}
					variants={{
						open: { rotate: 180 },
						closed: { rotate: 0 },
					}}
					transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
				>
					{mobileMenuOpen ? (
						<motion.svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2 }}
						>
							<motion.line
								x1="18"
								y1="6"
								x2="6"
								y2="18"
								initial={{ pathLength: 0 }}
								animate={{ pathLength: 1 }}
								transition={{ duration: 0.5, delay: 0.1 }}
							/>
							<motion.line
								x1="6"
								y1="6"
								x2="18"
								y2="18"
								initial={{ pathLength: 0 }}
								animate={{ pathLength: 1 }}
								transition={{ duration: 0.5, delay: 0.2 }}
							/>
						</motion.svg>
					) : (
						<motion.svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2 }}
						>
							<motion.line
								x1="3"
								y1="12"
								x2="21"
								y2="12"
								initial={{ x2: "3" }}
								animate={{ x2: "21" }}
								transition={{ duration: 0.4, delay: 0.1 }}
							/>
							<motion.line
								x1="3"
								y1="6"
								x2="21"
								y2="6"
								initial={{ x2: "3" }}
								animate={{ x2: "21" }}
								transition={{ duration: 0.4 }}
							/>
							<motion.line
								x1="3"
								y1="18"
								x2="21"
								y2="18"
								initial={{ x2: "3" }}
								animate={{ x2: "21" }}
								transition={{ duration: 0.4, delay: 0.2 }}
							/>
						</motion.svg>
					)}
				</motion.div>
			</button>

			{/* Side Navigation */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.nav
						ref={menuRef}
						aria-label="Main menu"
						className="fixed right-0 top-0 z-40 flex h-full w-full flex-col overflow-y-auto border-l border-white/10 bg-black/95 p-8 pt-28 backdrop-blur-md sm:w-[380px]"
						initial={{ x: "100%" }}
						animate={{ x: 0 }}
						exit={{ x: "100%" }}
						transition={{ type: "spring", damping: 25, stiffness: 200 }}
					>
						<p className="mb-6 text-xs uppercase tracking-widest text-white/40">Menu</p>
						<ul className="space-y-4">
							{MENU_LINKS.map((link, index) => (
								<li key={link.href}>
									<Link
										onClick={closeMenu}
										href={link.href}
										className="group flex items-baseline gap-4 text-3xl font-light text-white transition-colors hover:text-accent"
									>
										<span className="font-mono text-xs text-accent">
											{String(index + 1).padStart(2, "0")}
										</span>
										{link.label}
									</Link>
								</li>
							))}
						</ul>

						{/* Theme toggle: on mobile it lives here instead of the fixed button (ThemeToggle) */}
						<div className="mt-10 md:hidden">
							<p className="mb-3 text-xs uppercase tracking-widest text-white/40">Theme</p>
							<button
								type="button"
								onClick={() => {
									toggleTheme();
									closeMenu();
								}}
								className="bg-accent px-3 py-1.5 text-sm font-bold uppercase tracking-wider text-background"
							>
								{theme === "modern" ? "Retro Mode" : "Modern Mode"}
							</button>
						</div>

						<div className="mt-auto pt-10">
							<p className="mb-3 text-xs uppercase tracking-widest text-white/40">Get in touch</p>
							<a
								onClick={closeMenu}
								href="mailto:devulderk@gmail.com"
								className="mb-4 block text-white transition-colors hover:text-accent"
							>
								devulderk@gmail.com
							</a>
							<div className="flex gap-6 text-sm text-white/60">
								<a
									href="https://github.com/androbro"
									target="_blank"
									rel="noopener noreferrer"
									className="transition-colors hover:text-accent"
								>
									GitHub ↗
								</a>
								<a
									href="https://www.linkedin.com/in/koendevulder"
									target="_blank"
									rel="noopener noreferrer"
									className="transition-colors hover:text-accent"
								>
									LinkedIn ↗
								</a>
							</div>
						</div>
					</motion.nav>
				)}
			</AnimatePresence>
		</>
	);
}
