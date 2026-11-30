# Styling Guidelines

## Stack

- **Tailwind CSS v4** via `@tailwindcss/postcss`. There is no `tailwind.config.js`: theme tokens live in CSS under `@theme` in `app/globals.css`.
- **Plain CSS** only for global rules and things Tailwind cannot express (`app/globals.css`, `app/components/ui/Cursor/cursor.css`).
- **motion** (`motion/react`) for component animations. GSAP is used for the hero animations (`useHeroAnimations.ts`). Never use `framer-motion`.
- No CSS-in-JS libraries (no styled-components, no Emotion) and no CSS Modules. Do not add them.

## Colors and theme tokens

Colors are CSS variables, exposed to Tailwind in `app/globals.css`:

```css
:root {
	--background: hsl(0, 0%, 13%);
	--foreground: #ededed;
	--accent: hsl(140 100% 47%);
}

@theme inline {
	--color-background: var(--background);
	--color-foreground: var(--foreground);
	--color-accent: var(--accent);
}
```

- Use the token classes: `text-accent`, `bg-accent`, `border-accent` (and `bg-background`, `text-foreground` when needed).
- Do not hardcode the accent green or the background grey in components. Use the tokens so the retro theme can override them.
- For a new color that must change per theme, add a variable to `:root`, override it under `[data-theme="retro"]`, and expose it in `@theme inline`.

## Themes (modern and retro)

- `ThemeProvider` (`app/components/ui/ThemeContext.tsx`) sets `data-theme="modern"` or `data-theme="retro"` on `<html>` and stores the choice in `localStorage`.
- Retro styling lives in `app/globals.css` under `[data-theme="retro"]` selectors. Put new retro overrides there, not in components.
- Add the `modern-only` class to elements that must be hidden in retro mode.
- Read the theme in a component with `useTheme()` only when behavior changes, not for colors (`RetroOverlay.tsx` is the example).

## Writing classes

- Put Tailwind classes directly in `className`. The project has no `clsx` or `cn()` helper. For a conditional class, use a template literal:

```tsx
<div className={`transition-opacity duration-300 ${isExpanded ? "opacity-100" : "opacity-0"}`} />
```

- Mobile first: base classes for mobile, then `md:` and `lg:` for larger screens.
- When layout needs JavaScript (different components per screen size), use `useMediaQuery` from `app/components/hooks/useMediaQuery.tsx`. The Projects section switches layout at `(min-width: 1024px)`.

## Inline styles

Only use `style={{}}` for values that change at runtime, mainly motion values:

```tsx
const itemOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

<motion.div style={{ opacity: itemOpacity, y: itemY }} />
```

Static styles always go in Tailwind classes.

## Animations

- Pass transitions with literal types so they match motion's types:

```tsx
const smoothTransition = {
	type: "tween",
	duration: 0.5,
	ease: "easeInOut",
} as const;
```

- For variant objects or animation configs stored in a variable, annotate them with motion's types (`Variants`, `TargetAndTransition`) instead of leaving them as plain objects.
- Simple looping CSS animations (`animate-marquee`, `blink`) are defined as keyframes in `app/globals.css`. Add new keyframes there.

## Global layout rules to know

`app/globals.css` sets some rules that affect every component:

- `section` has `padding-left` and `padding-right` of `6rem`.
- `body` has `cursor: none` because of the custom cursor (`app/components/ui/Cursor`). It is turned back on for touch devices.
- `html` and `body` have `overflow-x: hidden`.

Check these before adding padding or overflow rules in a component.
