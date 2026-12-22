import { defaultLang, ui, type Lang, type UiKey } from "./ui";

export function getLangFromUrl(url: URL): Lang {
	const [, maybeLang] = url.pathname.split("/");
	if (maybeLang in ui) return maybeLang as Lang;
	return defaultLang;
}

export function useTranslations(lang: Lang) {
	return function t(key: UiKey): string {
		return ui[lang][key] ?? ui[defaultLang][key];
	};
}

export function getLocalizedPath(path: string, lang: Lang): string {
	const cleanPath = path === "/" ? "" : path;
	return lang === defaultLang ? `/${cleanPath}`.replace(/\/+/g, "/") : `/en${cleanPath}`;
}
