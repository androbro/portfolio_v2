// Work experience, most recent first. endDate null means current job. Edit this file to change the site; long text fields are Markdown.
import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
	{
		company: "Movu Robotics",
		role: "Frontend Developer",
		startDate: "2026-01-01",
		endDate: null,
		skills: ["React", "Typescript"],
		// Product names are under NDA: describe the work, not the product names
		description: `Building the frontend of robotic warehouse automation software at **Movu Robotics**, a Belgian company that automates warehouses with autonomous shuttles, lifts and picking robots.

**What I work on:**

- The web interface of the warehouse execution software that operators use to run automated warehouses
- A warehouse control application for monitoring and operating the robots and storage system
- Analytics dashboards that give customers insight into the performance of their warehouse
- A shared React component library used across the company's applications
- Technologies: React, TypeScript
`,
	},
	{
		company: "Certifisc",
		role: "Front-End Developer",
		startDate: "2025-04-17",
		endDate: "2025-12-31",
		skills: [
			"NextJs",
			"React",
			"Typescript",
			"Tailwind",
			"Payload CMS",
			"Resend",
			"Asana",
			"Google Analytics",
			"Figma",
		],
		description: `Developed and designed the complete Certifisc website from concept to production.

**Key Responsibilities:**

- Led the full design process using Figma, iterating with business stakeholders to achieve the final design
- Developed the entire frontend using modern web technologies
- Implemented custom integrations with Asana for automated appointment-to-ticket conversion
- Integrated PayloadCMS for company-wide content management
- Created and produced all website media including videos and photography
- Implemented SEO optimization strategies
- Set up analytics and tracking with Google Analytics and PostHog
`,
	},
	{
		company: "Codesense (Consultancy)",
		role: "Front-End Developer (Consultant)",
		startDate: "2022-07-01",
		endDate: "2025-04-01",
		skills: [],
		description: `Provided frontend expertise as a consultant for **Codesense**, contributing in major digital transformation projects for logistics and public sector clients.

Projects:

**Tabaknatie** (Aug 2023 – Apr 2025):

- Rebuilt three legacy React Native warehouse applications, migrating codebases from JavaScript to TypeScript.
- Developed a comprehensive planning tool in Next.js/.NET for warehouse logistics management.
- Optimized workflows with QR/barcode automation to minimize manual input and streamline processes.
- Technologies: React Native, TypeScript, Next.js, .NET

**Digipolis** (Jul 2022 – May 2023):

- Refactored a city mapping tool from AngularJS to Angular 15, maintaining backend compatibility while modernizing the frontend architecture.
- Enabled dynamic creation of roadwork zones and automated notifications to local residents to ensure timely alerts.
- Technologies: AngularJS, Angular 15, JavaScript, TypeScript
`,
	},
	{
		company: "Digipolis",
		role: "Front-End Developer",
		startDate: "2022-07-01",
		endDate: "2023-05-01",
		skills: [
			"Javascript",
			"React",
			"React Query",
			"VS Code",
			"Cursor",
			"PrimeReact",
			"ViteJs",
			"NextJs",
			"Tailwind",
			"HTML",
			"Git",
			"SQL Server",
			"Typescript",
			"Redux",
			"TeamCity",
		],
		description: `Independently refactored an AngularJS mapping tool to Angular 15, updating the frontend while retaining the backend. Users could draw roadwork zones on the map, triggering notifications to residents in affected areas, ensuring timely localized alerts.
`,
	},
	{
		company: "AG Solution",
		role: "Back-End Developer",
		startDate: "2020-11-01",
		endDate: "2022-07-01",
		skills: [],
		description: `Participated in building a backend planning system for optimizing chocolate factory processes. Utilized drag-and-drop interfaces to streamline scheduling and resource allocation, improving batch efficiency and production management.
`,
	},
];
