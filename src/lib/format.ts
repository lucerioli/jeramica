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

export function formatCalendarioEvento(
	data: Date,
	dataFine: Date | undefined,
	lang: Lang
): { giorno: string; meseAnno: string } {
	const fmt = new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", {
		month: "short",
		year: "numeric",
	});

	if (dataFine && dataFine.getTime() !== data.getTime()) {
		const stessoMese =
			data.getMonth() === dataFine.getMonth() && data.getFullYear() === dataFine.getFullYear();
		if (stessoMese) {
			return { giorno: `${data.getDate()}–${dataFine.getDate()}`, meseAnno: fmt.format(data) };
		}
		return {
			giorno: `${data.getDate()}–${dataFine.getDate()}`,
			meseAnno: `${fmt.format(data)} – ${fmt.format(dataFine)}`,
		};
	}

	return { giorno: String(data.getDate()), meseAnno: fmt.format(data) };
}
