import { client } from "@/app/sanity/client";
import { SITE_URL } from "@/app/siteConfig";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const projects = await client.fetch<{ slug: string; updatedAt: string }[]>(
		`*[_type == "project" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`,
	);

	return [
		{ url: SITE_URL, changeFrequency: "monthly", priority: 1 },
		...projects.map((project) => ({
			url: `${SITE_URL}/projects/${project.slug}`,
			lastModified: project.updatedAt,
			changeFrequency: "yearly" as const,
			priority: 0.7,
		})),
	];
}
