import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const prodotti = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/prodotti" }),
	schema: ({ image }) =>
		z.object({
			codice: z.string(),
			collezione: z.enum(["signature", "casa", "gioielli", "natale"]),
			nome: z.string(),
			nome_en: z.string(),
			prezzo: z.number().positive(),
			disponibilita: z.enum(["disponibile", "su_ordinazione"]),
			foto: image().optional(),
			in_evidenza: z.boolean().default(false),
			bozza: z.boolean().default(false),
		}),
});

const eventi = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/eventi" }),
	schema: ({ image }) =>
		z.object({
			titolo: z.string(),
			titolo_en: z.string(),
			data: z.coerce.date(),
			data_fine: z.coerce.date().optional(),
			luogo: z.string(),
			descrizione: z.string().optional(),
			descrizione_en: z.string().optional(),
			link: z.string().url().optional(),
			locandina: image().optional(),
		}),
});

export const collections = { prodotti, eventi };
