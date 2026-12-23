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
			data: z.coerce.date(),
			luogo: z.string(),
			link: z.string().url().optional(),
			locandina: image().optional(),
		}),
});

export const collections = { prodotti, eventi };
