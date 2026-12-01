import ReactMarkdown, { type Components } from "react-markdown";

const styles = {
	project: {
		p: "text-lg text-white/75 mb-5 leading-relaxed font-light",
		h2: "text-3xl font-light text-white mt-10 mb-4",
		h3: "text-xl font-medium text-white mt-10 mb-3 first:mt-0",
		list: "text-lg text-white/75 mb-6 space-y-2 pl-6 font-light marker:text-accent",
	},
	experience: {
		p: "text-white/70 mb-3 font-light leading-relaxed",
		h2: "text-xl text-white mt-4 mb-2 font-light",
		h3: "text-white mt-4 mb-2 font-medium",
		list: "text-white/70 mb-3 space-y-1 pl-6",
	},
};

type HastNode = { type: string; tagName?: string; value?: string; children?: HastNode[] };

// "**Design Process**" on its own line is used as a sub-heading in the content
const isBoldOnlyParagraph = (node?: HastNode) => {
	const children = (node?.children ?? []).filter((c) => !(c.type === "text" && !c.value?.trim()));
	return children.length === 1 && children[0].tagName === "strong";
};

/** Renders the Markdown text fields from app/content with the site's styling. */
export function Markdown({
	children,
	variant,
}: { children: string; variant: keyof typeof styles }) {
	const s = styles[variant];
	const SubHeading = variant === "project" ? "h3" : "h4";
	const components: Components = {
		p: ({ children, node }) =>
			isBoldOnlyParagraph(node as HastNode) ? (
				<SubHeading className={s.h3}>{children}</SubHeading>
			) : (
				<p className={s.p}>{children}</p>
			),
		h2: ({ children }) => <h2 className={s.h2}>{children}</h2>,
		h3: ({ children }) => <h3 className={s.h3}>{children}</h3>,
		ul: ({ children }) => <ul className={`list-disc ${s.list}`}>{children}</ul>,
		ol: ({ children }) => <ol className={`list-decimal ${s.list}`}>{children}</ol>,
		strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
		em: ({ children }) => <em className="italic">{children}</em>,
		a: ({ children, href }) => (
			<a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
				{children}
			</a>
		),
		code: ({ children }) => (
			<code className="bg-white/10 px-1.5 py-0.5 rounded text-accent font-mono text-sm">
				{children}
			</code>
		),
	};
	return <ReactMarkdown components={components}>{children}</ReactMarkdown>;
}
