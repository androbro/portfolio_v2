import { projects } from "@/app/content/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetails from "./ProjectDetails";

type Props = {
	params: Promise<{ slug: string }>;
};

const getProject = (slug: string) => projects.find((project) => project.slug === slug);

// Build every project page at deploy time; unknown slugs return 404
export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		return { title: "Project Not Found" };
	}

	return {
		// The layout's title template adds " | Koen De Vulder"
		title: project.title,
		description: project.description,
		alternates: { canonical: `/projects/${slug}` },
		openGraph: {
			type: "article",
			url: `/projects/${slug}`,
			title: project.title,
			description: project.description,
			...(project.image ? { images: [{ url: project.image }] } : {}),
		},
	};
}

export default async function ProjectPage({ params }: Props) {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		notFound();
	}

	return <ProjectDetails project={project} />;
}
