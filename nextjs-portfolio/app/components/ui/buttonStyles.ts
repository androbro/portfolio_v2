// The two button styles used across the site. Use these instead of styling buttons by hand.
const base =
	"inline-flex items-center justify-center gap-2 border px-6 py-3 font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";

/** Solid green: the main action */
export const buttonPrimary = `${base} border-accent bg-accent text-black hover:border-white hover:bg-white`;

/** Green outline: secondary actions */
export const buttonSecondary = `${base} border-accent text-accent hover:bg-accent hover:text-black`;
