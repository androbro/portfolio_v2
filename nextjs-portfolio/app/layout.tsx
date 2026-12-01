import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Suspense } from "react";
import { PostHogProvider } from "./components/PostHogProvider";
import { Navbar } from "./components/layout/Navbar";
import { BackgroundStars } from "./components/ui/BackgroundStars";
import { Cursor } from "./components/ui/Cursor";
import { CursorContextProvider } from "./components/ui/Cursor/CursorContext";
import { RetroOverlay } from "./components/ui/RetroOverlay";
import { SmoothScroller } from "./components/ui/SmoothScroller";
import { ThemeProvider } from "./components/ui/ThemeContext";
import { ThemeToggle } from "./components/ui/ThemeToggle";
import "./globals.css";
import RootLoading from "./loading";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./siteConfig";

const roboto = Roboto({
	weight: ["100", "300", "400", "500", "700"],
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
	description: SITE_DESCRIPTION,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		url: "/",
		siteName: SITE_NAME,
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		locale: "en_US",
	},
	twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className={`${roboto.className} antialiased`}>
				<PostHogProvider>
					<ThemeProvider>
						<div className="modern-only">
							<BackgroundStars />
							<CursorContextProvider>
								<Cursor />
							</CursorContextProvider>
						</div>
						<SmoothScroller>
							<Navbar />
							<Suspense fallback={<RootLoading />}>{children}</Suspense>
						</SmoothScroller>
						<ThemeToggle />
						<RetroOverlay />
					</ThemeProvider>
				</PostHogProvider>
			</body>
		</html>
	);
}
