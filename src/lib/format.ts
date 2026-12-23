import type { Lang } from "../i18n/ui";

export function formatPezzi(n: number, lang: Lang): string {
	if (lang === "en") return n === 1 ? "1 piece" : `${n} pieces`;
	return n === 1 ? "1 pezzo" : `${n} pezzi`;
}

export function formatPrezzo(n: number, lang: Lang): string {
	return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-IE", {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: n % 1 === 0 ? 0 : 2,
	}).format(n);
}
