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

function fineEvento(e: CollectionEntry<"eventi">): Date {
	return e.data.data_fine ?? e.data.data;
}

export async function getEventiFuturi(): Promise<CollectionEntry<"eventi">[]> {
	const eventi = await getCollection("eventi");
	const ora = new Date();
	return eventi
		.filter((e) => fineEvento(e) >= ora)
		.sort((a, b) => a.data.data.getTime() - b.data.data.getTime());
}

export async function getEventiPassati(): Promise<CollectionEntry<"eventi">[]> {
	const eventi = await getCollection("eventi");
	const ora = new Date();
	return eventi
		.filter((e) => fineEvento(e) < ora)
		.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

export async function getProssimoEvento(): Promise<CollectionEntry<"eventi"> | undefined> {
	return (await getEventiFuturi())[0];
}
