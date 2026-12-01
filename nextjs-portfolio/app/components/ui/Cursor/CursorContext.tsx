"use client";

import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

interface CursorContextType {
	initialCursorVariant: string;
	setInitialCursorVariant: (variant: string) => void;
	animateCursorVariant: string;
	setAnimateCursorVariant: (variant: string) => void;
	animateCursor: (variant: string) => void;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export const useCursorContext = () => {
	const context = useContext(CursorContext);
	if (context === undefined) {
		throw new Error("useCursorContext must be used within a CursorContextProvider");
	}
	return context;
};

interface CursorContextProviderProps {
	children: ReactNode;
}

export const CursorContextProvider = ({ children }: CursorContextProviderProps) => {
	const [initialCursorVariant, setInitialCursorVariant] = useState("");
	const [animateCursorVariant, setAnimateCursorVariant] = useState("");
	const currentVariantRef = useRef("");

	// Stable function (useCallback with no deps) so effects that use it don't re-run on every
	// cursor change. Skips updates when the variant is already active.
	const animateCursor = useCallback((variant: string) => {
		if (currentVariantRef.current === variant) return;
		setInitialCursorVariant(currentVariantRef.current);
		setAnimateCursorVariant(variant);
		currentVariantRef.current = variant;
	}, []);

	const value = useMemo(
		() => ({
			initialCursorVariant,
			setInitialCursorVariant,
			animateCursorVariant,
			setAnimateCursorVariant,
			animateCursor,
		}),
		[initialCursorVariant, animateCursorVariant, animateCursor],
	);

	return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
};
