export const COLLEZIONI = [
	{ slug: "signature" },
	{ slug: "casa" },
	{ slug: "gioielli" },
	{ slug: "natale" },
] as const;

export type CollezioneSlug = (typeof COLLEZIONI)[number]["slug"];
