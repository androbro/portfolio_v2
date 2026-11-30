import { createClient } from "@sanity/client";

export const client = createClient({
	projectId: "axkik9qd",
	dataset: "production",
	apiVersion: "2024-01-01",
	useCdn: false,
});
