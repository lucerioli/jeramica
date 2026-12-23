export const COLLEZIONI = [
	{ slug: "casa", big: true },
	{ slug: "gioielli", big: false },
	{ slug: "natale", big: false },
] as const;

export type CollezioneSlug = (typeof COLLEZIONI)[number]["slug"];
