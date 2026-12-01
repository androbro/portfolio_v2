// Projects, newest first. Edit this file to change the site; long text fields are Markdown.
import type { ProjectItem } from "./types";

export const projects: ProjectItem[] = [
	{
		slug: "unwindr-event-planner",
		title: "Unwindr Event Planner",
		year: "2025",
		description:
			"A collaborative team event planning platform that simplifies organizing social gatherings. Features democratic voting for dates and restaurants, real-time chat, RSVP management, and smart notifications to make team hangouts effortless.",
		url: "https://unwindr.app/",
		image: "/images/projects/unwindr-event-planner.webp",
		cardImage: "/images/projects/unwindr-event-planner.webp",
		tags: ["Typescript", "PostHog", "Javascript", "HTML", "Vitest", "ViteJs", "Git"],
		features: [
			"Democratic voting system for dates and restaurant selection",
			"Real-time event-specific chat with emoji reactions",
			"Comprehensive RSVP management with attendance tracking",
			"Smart email notifications for events, votes, and updates",
			"Guest invitation system for external participants",
			"Dietary preferences management for restaurant planning",
		],
		challenges: [
			{
				challenge: "Real-time Synchronization",
				solution:
					"Implemented Supabase real-time subscriptions to ensure all participants see voting updates, chat messages, and RSVP changes instantly across devices without page refreshes.",
			},
			{
				challenge: "Email Notification Management",
				solution:
					"Created a smart notification system with user-configurable preferences to prevent email fatigue while keeping participants informed. Implemented batching and intelligent filtering to group related updates and allow users to opt-out of specific notification types.",
			},
		],
		screenshots: [
			{
				url: "/images/projects/unwindr-event-planner-screenshot-1.webp",
			},
		],
		fullDescription: `Team Event Planning Platform for Modern Organizations

I developed Unwindr as a comprehensive solution to simplify the often-complex process of organizing team social events. The platform addresses the common pain points of scheduling, venue selection, and participation tracking by providing a democratic, user-friendly system that ensures everyone's voice is heard.

**Core Features**

The application provides a robust suite of features designed to streamline event organization:

Democratic Voting System: Participants can vote on multiple date options and restaurant choices, with the system automatically identifying the most popular selections that work for the majority.

Real-Time Communication: Built-in event-specific chat allows teams to discuss details, coordinate logistics, and maintain engagement throughout the planning process.

RSVP Management: Comprehensive tracking system that monitors attendance status, provides instant headcount updates, and ensures accurate planning.

Smart Notifications: Automated email notifications keep everyone informed about new events, voting deadlines, date changes, and chat activity.

**Technical Implementation**

The platform is built with modern web technologies to ensure performance, scalability, and an excellent user experience. The architecture leverages Next.js for server-side rendering and optimal performance, Supabase for the backend infrastructure providing real-time capabilities and authentication, and a responsive design system that works seamlessly across desktop and mobile devices. The notification system integrates with email services to ensure users stay informed about event updates without being overwhelmed.

**User Experience Focus**

Special attention was given to creating an intuitive, frictionless experience. The interface guides users through the event creation process with clear steps, visual feedback, and helpful prompts. The voting system uses a clean, visual interface that makes it easy for participants to express their preferences. The dashboard provides at-a-glance visibility into all active events, upcoming deadlines, and participation status. Guest invitation functionality allows external participants to join without requiring organizational accounts, making it easy to include partners or friends in team events.
`,
	},
	{
		slug: "certifisc-website",
		title: "Certifisc Website",
		year: "2025",
		duration: "5 months",
		description:
			"A fully custom-designed website for Certifisc with complete design, development, and content management implementation. Features seamless Asana integration and PayloadCMS for dynamic content.",
		url: "https://www.certifisc.be/nl/home",
		image: "/images/projects/certifisc-website.webp",
		cardImage: "/images/projects/certifisc-website.webp",
		tags: [
			"React",
			"NextJs",
			"Typescript",
			"Tailwind",
			"Payload CMS",
			"Resend",
			"Asana",
			"Google Analytics",
			"PostHog",
			"Figma",
		],
		features: [
			"Custom Figma design created through stakeholder collaboration",
			"Asana integration for automatic appointment-to-ticket conversion",
			"PayloadCMS implementation for company-wide content management",
			"Custom video production and photography",
			"Comprehensive SEO optimization",
			"Google Analytics integration for traffic tracking",
			"PostHog analytics for user behavior insights",
			"Fully responsive design across all devices",
			"Performance-optimized for fast loading times",
		],
		challenges: [
			{
				challenge: "Integrating appointment bookings with Asana's API.",
				solution:
					"Developed a robust middleware layer that handles API authentication, data transformation, and error handling.  Added retry logic for failed requests to maintain reliability.",
			},
			{
				challenge:
					"Enabling non-technical staff to manage complex website content without compromising design consistency.",
				solution:
					"Configured PayloadCMS with custom field types and validation rules that guide content creators while preventing layout-breaking changes. Created reusable content blocks and templates that maintain design integrity across all pages.",
			},
			{
				challenge:
					"Balancing rich media content (videos and high-resolution images) with optimal performance.",
				solution:
					"Implemented Next.js Image optimization, lazy loading strategies, and modern video encoding formats. Used CDN for asset delivery and implemented progressive loading to ensure fast initial page loads while maintaining visual quality.",
			},
		],
		screenshots: [],
		fullDescription: `**Complete Website Design & Development for Certifisc**

I designed and developed the entire Certifisc website from the ground up, handling every aspect from initial concept to production deployment.

**Design Process**

The design was created entirely in Figma through an iterative process with business stakeholders. Multiple rounds of feedback and refinement led to a final design that perfectly balances user experience with business objectives.

**Content Creation**

All media assets were custom-created for the website:

- Professional video production showcasing company services
- Custom photography capturing the company's work environment and team
- Carefully crafted copy and messaging aligned with brand identity

**Technical Implementation**

The website features several sophisticated integrations and modern development practices:

**PayloadCMS Integration**

Implemented a complete headless CMS solution that empowers the entire company to manage website content without technical knowledge. The system provides intuitive content editing for pages, blog posts, team members, and service descriptions.

**Asana Integration**

Developed a seamless integration where appointment bookings automatically create tickets in the company's Asana project board. This automation streamlines the workflow from customer inquiry to project management.

**Performance & SEO**

The website is built with performance and discoverability in mind:

- Comprehensive SEO optimization for search engine visibility
- Google Analytics implementation for traffic analysis
- PostHog integration for advanced product analytics and user behavior tracking
- Optimized loading times and responsive design across all devices

The result is a modern, maintainable website that serves as an effective business tool while providing an excellent user experience.
`,
	},
	{
		slug: "react-guide",
		title: "React Guide",
		year: "2025",
		duration: "2 days",
		description:
			"An interactive React application designed specifically to teach fundamental React concepts (like hooks) to .NET developers through side-by-side code comparisons and live, editable code examples.",
		url: "https://preparation-56fz.vercel.app/",
		repositoryUrl: "https://github.com/androbro/preparation",
		image: "/images/projects/react-guide.webp",
		cardImage: "/icons/tech/react.svg",
		tags: ["React", "ViteJs", ".Net", "C#", "CSS", "HTML", "GitHub"],
		features: [
			"Direct code comparison: .NET snippets vs. equivalent React code",
			"Clear explanations of React hooks, state, props, and component lifecycle/functional patterns, contextualized for a .NET audience",
			"Integrated interactive code editor for modifying React examples",
			"Live preview pane instantly reflecting changes made in the editor",
			"Focused pedagogical approach to ease the transition from .NET C# / Razor Pages / MVC thinking to React's component-based model",
		],
		challenges: [
			{
				challenge:
					"Implementing a secure, functional, and user-friendly live code editor within a client-side React application",
				solution:
					"Integrated a powerful code editor library such as Monaco Editor (powering VS Code) or CodeMirror, configuring it for React/JSX syntax highlighting. Implemented client-side evaluation or safe transpilation (e.g., using Babel standalone) to run the user-edited code",
			},
			{
				challenge:
					"Accurately translating .NET concepts and patterns into clear, idiomatic React examples",
				solution:
					"Carefully curated examples, focusing on common .NET tasks (like data fetching, conditional rendering, event handling) and demonstrating their corresponding React solutions using functional components and hooks.",
			},
			{
				challenge:
					"Structuring the educational content logically to build understanding progressively",
				solution:
					"Organized the application into distinct sections or modules, each focusing on a specific React concept, allowing users to learn step-by-step.",
			},
			{
				challenge:
					"Managing the state of the user's code input and efficiently re-rendering the preview component upon changes",
				solution:
					"Utilized React's state management (e.g., useState, useReducer) effectively to capture user input from the code editor and trigger controlled re-renders of the live preview component.",
			},
		],
		screenshots: [],
		fullDescription: `The React Guide is an educational web application built entirely with React. Its purpose was to bridge the knowledge gap for developers experienced with .NET, helping them understand core React paradigms like hooks, components, and state management. The application features a unique side-by-side view, presenting common .NET code patterns alongside their equivalent implementations in modern React. Crucially, it incorporates an interactive code editor, allowing users to modify the React code snippets directly within the browser and observe the immediate impact on the rendered output, thereby facilitating hands-on learning and experimentation.
`,
	},
	{
		slug: "portfolio-v2",
		title: "Portfolio V2",
		year: "2025",
		duration: "2 weeks",
		description:
			"My current, enhanced portfolio website built with Next.js and plain CSS. It features an integrated CMS for effortless content management, a superior mobile experience, and subtle animations.",
		url: "https://www.devulderk.com/",
		repositoryUrl: "https://github.com/androbro/portfolio_v2",
		image: "/images/projects/portfolio-v2.webp",
		cardImage: "/images/projects/portfolio-v2-card.webp",
		tags: [],
		features: [
			"Developed using the Next.js framework (leveraging SSR/SSG)",
			"Custom styling achieved with plain CSS",
			"Integrated Headless CMS enabling dynamic content updates",
			"Fully responsive design",
			"Implementation of subtle UI animations (using Motion).",
			"Comprehensive showcase of projects, skills, and contact information",
		],
		challenges: [
			{
				challenge:
					"Selecting and seamlessly integrating a suitable Headless CMS with Next.js data fetching methods (e.g., getStaticProps, getServerSideProps)",
				solution:
					"Researched, selected, and integrated a Headless CMS (e.g., Sanity, Strapi, Contentful) by fetching content via its API within Next.js's data fetching functions, allowing for static generation or server-side rendering of dynamic content.",
			},
			{
				challenge:
					"Architecting and implementing a truly robust and pixel-perfect responsive design across diverse screen sizes and devices",
				solution:
					"Employed modern CSS techniques such as Flexbox, Grid, media queries, and relative units",
			},
			{
				challenge:
					"Creating smooth, performant, and aesthetically pleasing animations without impacting site load times or user experience",
				solution:
					"Utilized performant CSS transitions and animations, or potentially a lightweight JavaScript animation library (like Framer Motion), ensuring animations enhanced rather than hindered the user experience.",
			},
			{
				challenge:
					"Mastering Next.js concepts and best practices for optimal site structure and performance",
				solution:
					"Deeply engaged with Next.js documentation and community best practices to effectively implement routing, data management, image optimization, and other framework features.",
			},
		],
		screenshots: [],
		fullDescription: `This project is the second generation of my personal portfolio website, representing a significant architectural and functional upgrade. Built with Next.js for improved performance and SEO capabilities, and styled using plain CSS for granular control, it addresses key limitations of the first version. The core improvement is the integration of a Headless Content Management System (CMS), empowering me to update project details, blog posts, or other content dynamically without requiring code changes or redeployments. Considerable attention was also given to crafting a fully responsive design optimized for mobile devices, alongside the implementation of tasteful animations to enhance user engagement.
`,
	},
	{
		slug: "portfolio-v1",
		title: "Portfolio V1",
		year: "2024",
		duration: "2 weeks",
		description:
			"My first personal portfolio website, built using Vite, designed primarily to showcase my frontend projects, provide my resume for download, and offer a basic contact method.",
		url: "https://vite-portfolio-androbro.vercel.app/",
		repositoryUrl: "https://github.com/androbro/Vite-Portfolio",
		image: "/images/projects/portfolio-v1.webp",
		cardImage: "/images/projects/portfolio-v1-card.webp",
		tags: ["Typescript", "ViteJs", "HTML", "Git", "React", "GitHub"],
		features: [
			"Project showcase section",
			"Resume download functionality",
			"Functional contact form (not anymore)",
			"Modern frontend development workflow utilizing Vite",
		],
		challenges: [
			{
				challenge: "Navigating the process of web hosting selection and configuration",
				solution:
					"Researched and selected a suitable web hosting provider (e.g., Netlify, Vercel, shared hosting) and configured deployment.",
			},
			{
				challenge: "Managing domain name registration and DNS settings",
				solution:
					"Successfully registered a custom domain name and configured the necessary DNS records.",
			},
			{
				challenge: "Implementing basic security measures",
				solution:
					"Utilized security features offered by the hosting provider or implemented basic configurations.",
			},
			{
				challenge:
					"Setting up a reliable mechanism for the contact form to send emails (third-party service integration)",
				solution:
					"Integrated a third-party email service (e.g., EmailJS, SendGrid API) or a simple serverless function to handle contact form submissions securely and reliably.",
			},
			{
				challenge:
					"Self-identified limitation: Updating site content required a full rebuild and redeployment process",
				solution:
					"The challenge of content updates directly informed the architecture of Portfolio V2.",
			},
		],
		screenshots: [
			{
				url: "/images/projects/portfolio-v1-screenshot-1.webp",
			},
			{
				url: "/images/projects/portfolio-v1-card.webp",
				alt: "portfolioV1Icon",
				caption: "icon",
			},
		],
		fullDescription: `This project represents my initial foray into creating a personal portfolio website. Developed using the Vite build tool, its main purpose was to establish an online presence demonstrating my frontend development capabilities. It featured a section to display a selection of my completed projects, provided a direct link for visitors (primarily recruiters) to download my resume, and included a simple contact form for inquiries.
`,
	},
	{
		slug: "cargo-loader",
		title: "Cargo Loader",
		year: "2023",
		duration: "2 months",
		description:
			"A React Native mobile app for Zebra devices that validates and tracks cargo items by scanning barcodes as they are loaded onto shipments, ensuring accuracy and security.",
		image: "/images/projects/cargo-loader.webp",
		cardImage: "/images/projects/cargo-loader-card.webp",
		tags: ["Typescript", "Javascript", "Redux", "React", "VS Code", "Storybook"],
		features: [
			"Real-time barcode scanning via Zebra device hardware integration.",
			"Item validation against shipment data.",
			"Tracking and logging of loaded items.",
			"Robust offline capability with automatic data synchronization upon network restoration.",
			"Optimized interface for dedicated Android Zebra scanning hardware.",
		],
		challenges: [
			{
				challenge:
					"Integrating the native Zebra scanning hardware/SDK seamlessly with the React Native framework.",
				solution:
					"Developed a native module (or utilized an existing library) to bridge the Zebra DataWedge API (or specific SDK) with the React Native application, enabling direct capture of scan data as input.",
			},
			{
				challenge:
					"Ensuring continuous operation and data integrity despite potentially intermittent network connectivity within large warehouse environments.",
				solution:
					"Implemented an offline-first architecture using a local device database (e.g., AsyncStorage, SQLite) to cache scanned data and application state during network outages. Developed a synchronization mechanism to automatically push queued data to the backend server when connectivity resumes.",
			},
		],
		screenshots: [],
		fullDescription: `This mobile application, built with React Native for Zebra Android scanners, streamlines the cargo loading process. Warehouse staff scan each box's barcode as it enters a container. The system provides real-time validation against the shipment manifest, ensuring the correct items are loaded and preventing errors or misplaced inventory. This enhances loading accuracy, security, and provides essential visibility into the shipment status.
`,
	},
	{
		slug: "cargo-counter",
		title: "Cargo Load Count",
		year: "2023",
		duration: "2 months",
		description:
			"A React Native mobile app for Zebra devices used during unloading to quickly count cargo by scanning one item for details and then entering stack dimensions.",
		image: "/images/projects/cargo-counter.webp",
		cardImage: "/images/projects/cargo-loader-card.webp",
		tags: ["Typescript", "Javascript", "Redux", "React", "VS Code", "Storybook"],
		features: [
			"Barcode scanning for quick product/shipment identification",
			"Intuitive interface for inputting stack dimensions (rows, height)",
			"Comparison with expected quantities to identify potential shortages or overages",
			"Offline capability for count entry and submission queueing, with subsequent data synchronization",
			"Optimized workflow for rapid use on Zebra Android scanners",
		],
		challenges: [
			{
				challenge: "Integrating the native Zebra scanning hardware/SDK with React Native",
				solution:
					"Utilized a native module or library to connect the Zebra scanning functionality to the React Native application",
			},
			{
				challenge:
					"Handling potential network drops after the initial item lookup but before count submission",
				solution:
					"Implemented local caching for entered count data and employed an offline submission queue. If the network connection drops after the initial lookup, the count can still be entered and saved locally, then synchronized automatically upon reconnection",
			},
			{
				challenge: "Ensuring fast and reliable data lookup from the backend upon scanning",
				solution:
					"Optimized backend API endpoints and database queries for rapid retrieval of product/shipment information post-scan",
			},
		],
		screenshots: [],
		fullDescription: `Designed for warehouse efficiency during the unloading process, this React Native application runs on Zebra Android scanners. Users initiate the process by scanning a single box within a stack to retrieve product and shipment details via a cloud lookup. They then visually count the stack's dimensions (rows and height) and input these numbers into the app. The application instantly calculates the total quantity, compares it against expected counts from the shipment data, and flags potential discrepancies, significantly streamlining inventory receiving.
`,
	},
	{
		slug: "cargo-inspector",
		title: "Cargo Inspector",
		year: "2023",
		duration: "2 months",
		description:
			"A React Native mobile inspection tool for Zebra devices allowing users to scan cargo, record detailed inspection results (issues or approval), and update its status in the logistics workflow.",
		image: "/images/projects/cargo-inspector.webp",
		cardImage: "/images/projects/cargo-loader-card.webp",
		tags: ["Typescript", "Javascript", "Redux", "React", "VS Code", "Storybook"],
		features: [
			"Barcode and QR code scanning for precise item identification using Zebra hardware",
			"Display of item/shipment details pertinent to the inspection task",
			"Structured interface for recording inspection findings (e.g., issue descriptions, predefined categories, pass/fail status)",
			"Real-time (or queued offline) submission of inspection results to update the backend system",
			"Offline capability allowing inspectors to record findings without constant connectivity, followed by synchronization",
			"User experience tailored for inspection workflows on Zebra Android devices",
		],
		challenges: [
			{
				challenge: "Integrating the native Zebra scanning hardware/SDK with React Native",
				solution:
					"Leveraged a native module or bridge library to integrate Zebra scanning capabilities into the React Native application.",
			},
			{
				challenge:
					"Designing an efficient and clear user interface for recording potentially varied inspection details while offline or online",
				solution:
					"Designed user-friendly forms and input methods, potentially including dropdowns for common issues or text fields for detailed notes, ensuring ease of use during the inspection process.",
			},
			{
				challenge:
					"Ensuring reliable data capture and synchronization for critical inspection results",
				solution:
					"Implemented robust local storage to securely save inspection results entered while offline. A reliable data synchronization process ensures findings are uploaded to the backend once network access is available.",
			},
		],
		screenshots: [],
		fullDescription: `This React Native application, deployed on Zebra Android scanners, functions as a dedicated tool for targeted cargo inspections. Inspectors use the device to scan a specific box's barcode or QR code, retrieving relevant details. After performing a physical inspection of the contents, they utilize the app's interface to record the outcome – either documenting specific issues found or confirming the item meets quality standards and is approved to proceed. This action updates the item's status within the backend logistics system, ensuring quality control and maintaining traceability.
`,
	},
	{
		slug: "transport-issue-logger",
		title: "Transport Issue Logger",
		year: "2023",
		duration: "14 months",
		description:
			"A web application built with Next.js and PrimeReact for logging and managing various operational issues within a transport company, featuring a highly customizable interface for defining issue types and details.",
		image: "/images/projects/transport-issue-logger.webp",
		cardImage: "/images/projects/transport-issue-logger-card.webp",
		tags: ["Javascript"],
		features: [
			"Comprehensive issue logging system for diverse transport-related incidents",
			"Modern web application architecture using Next.js",
			"Rich and consistent user interface powered by the PrimeReact component library",
			"Highly Customizable UI: Allows administrators to define and manage options for dropdown lists (e.g., issue types, locations, reasons) used in issue reporting forms",
			"Centralized platform for recording and potentially tracking issue details (scope might include status updates, assignments etc.)",
			"Likely includes user authentication and role-based access control (for customization vs. logging)",
		],
		challenges: [
			{
				challenge:
					"Architecting and implementing the dynamic UI customization feature, allowing administrators to modify form options directly through the interface without requiring code changes",
				solution:
					"Implemented backend functionality (likely via Next.js API routes or a dedicated API service) to manage CRUD (Create, Read, Update, Delete) operations for the customizable UI elements (e.g., dropdown options). Stored these configurations in a database, possibly using flexible structures like JSON fields or related tables.",
			},
			{
				challenge:
					"Designing a flexible backend data structure (database schema) capable of storing both the standard issue data and the user-defined configurations for form fields",
				solution:
					"Developed frontend components that fetch the relevant UI configuration data before rendering the issue logging forms. Used this data to dynamically populate dropdowns and potentially alter form structures using conditional rendering in React.",
			},
			{
				challenge:
					"Developing the frontend logic to dynamically fetch these configurations and render the issue reporting forms accordingly",
				solution:
					"Leveraged the extensive props and APIs provided by PrimeReact components (like Dropdown, InputText, etc.) to bind them to the dynamic data structures and configurations",
			},
			{
				challenge:
					"Ensuring data integrity and usability when forms can be altered by administrators",
				solution:
					"Established robust data validation on both client and server sides to handle the variable nature of the forms and ensure consistent data capture. Created an administrative interface for managing the customizations intuitively",
			},
		],
		screenshots: [],
		fullDescription: `The Transport Issue Logger is a specialized web application developed using Next.js, designed to streamline the process of reporting and tracking operational incidents within a transportation firm. It provides a centralized platform for employees to log diverse issues such as damaged cargo, lost shipments, product contamination, vehicle incidents, or delays. A key strength of the application is its user-configurable interface; administrators can customize dropdown values and potentially other form fields used during ticket creation (e.g., defining specific issue types, severity levels, departments involved), tailoring the system precisely to the company's operational needs and terminology. This ensures relevant data capture and facilitates better reporting and analysis.
`,
	},
	{
		slug: "road-work-planner",
		title: "Road Work Planner",
		year: "2022",
		duration: "6 months",
		description:
			"An Angular web application utilizing the Google Maps API, enabling city planners or companies to visually map planned road works, automatically identifying and facilitating notifications for affected addresses.",
		image: "/images/projects/road-work-planner.webp",
		cardImage: "/images/projects/road-work-planner-card.webp",
		tags: ["Angular", "Javascript", "Typescript", ".Net", "GitLab", "C#", "VS Code"],
		features: [
			"Deep integration with the Google Maps JavaScript API",
			"Interactive map drawing tools (polygon creation/editing) for defining work zones",
			"Automated identification of affected addresses within drawn polygons using geocoding/spatial queries",
			"Interface for managing road work project details (dates, type of work, description)",
			"Integration point for triggering notifications (e.g., via email API or internal systems)",
			"Robust frontend built with the Angular framework and TypeScript",
		],
		challenges: [
			{
				challenge:
					"Implementing accurate and user-friendly map drawing functionality using the Google Maps API",
				solution:
					"Utilized the Google Maps JavaScript API extensively, particularly the Drawing Manager for user interaction and the Geometry library (containsLocation) for performing the core spatial calculations needed to determine if an address point falls within a user-drawn polygon",
			},
			{
				challenge:
					"Efficiently performing spatial queries (points-in-polygon tests) against potentially large address datasets to identify affected properties accurately",
				solution:
					"Developed efficient backend logic (or utilized frontend processing for smaller datasets) to perform the address lookups based on the polygon's coordinates. This might involve calls to the Google Geocoding API or querying a spatial database.",
			},
			{
				challenge:
					"Integrating reliably with external or internal notification services (email, postal)",
				solution:
					"Integrated with relevant third-party APIs (e.g., SendGrid, Twilio for email/SMS) or specific internal city/company notification platforms via API calls to dispatch the generated alerts",
			},
			{
				challenge:
					"Designing an intuitive user interface for both map interaction and managing the associated project data",
				solution:
					"Designed a clear and task-oriented UI using Angular components, ensuring that drawing on the map and filling in project details felt intuitive",
			},
			{
				challenge:
					"Handling geographic edge cases and ensuring the precision of address identification",
				solution:
					"Implemented careful logic to handle addresses near polygon boundaries and potentially used techniques like buffering if necessary to ensure all relevant properties were captured",
			},
		],
		screenshots: [],
		fullDescription: `This application, developed using the Angular framework, serves as a crucial planning and communication tool for managing urban road works. It provides users (such as city officials or utility companies) with an interactive Google Map interface. Using drawing tools, users can precisely outline the geographic areas scheduled for work (e.g., fiber optic cable installation). The system then leverages geospatial processing to automatically identify all street addresses located within these drawn boundaries. Based on this list, the application integrates with notification systems to dispatch alerts via email or traditional post to affected residents and businesses, informing them about the nature, timing, and potential impact of the works.
`,
	},
];
