import { ImageResponse } from "next/og";

// Preview image for links shared on LinkedIn, Slack, WhatsApp, etc.
export const alt = "Koen De Vulder, Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				padding: "80px",
				background: "#212121",
				color: "#ededed",
				fontFamily: "sans-serif",
			}}
		>
			<div style={{ fontSize: 120, fontWeight: 700, color: "#00f050", lineHeight: 1 }}>
				FRONTEND
			</div>
			<div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1.1, marginLeft: 20 }}>
				DEVELOPER
			</div>
			<div style={{ fontSize: 40, marginTop: 48, color: "rgba(237, 237, 237, 0.7)" }}>
				Koen De Vulder · React, Next.js, React Native, Angular
			</div>
			<div style={{ fontSize: 32, marginTop: 16, color: "#00f050" }}>devulderk.com</div>
		</div>,
		size,
	);
}
