import { getCollection, type CollectionEntry } from "astro:content";

export async function getProdottiPubblicati(): Promise<CollectionEntry<"prodotti">[]> {
	// In sviluppo e sul sito di prova (PUBLIC_NOINDEX=true) si vedono anche i prodotti
	// bozza; spariscono solo nella build di lancio (senza quella variabile).
	const mostraBozze = import.meta.env.DEV || import.meta.env.PUBLIC_NOINDEX === "true";
	return getCollection("prodotti", (entry) => mostraBozze || !entry.data.bozza);
}

export async function getProdottiInEvidenza(max = 8): Promise<CollectionEntry<"prodotti">[]> {
	const prodotti = await getProdottiPubblicati();
	return prodotti.filter((p) => p.data.in_evidenza).slice(0, max);
}

export async function contaProdottiPerCollezione(
	collezione: CollectionEntry<"prodotti">["data"]["collezione"]
): Promise<number> {
	const prodotti = await getProdottiPubblicati();
	return prodotti.filter((p) => p.data.collezione === collezione).length;
}

export async function getProssimoEvento(): Promise<CollectionEntry<"eventi"> | undefined> {
	const eventi = await getCollection("eventi");
	const ora = new Date();
	return eventi
		.filter((e) => e.data.data >= ora)
		.sort((a, b) => a.data.data.getTime() - b.data.data.getTime())[0];
}
