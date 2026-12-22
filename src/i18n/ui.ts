export const defaultLang = "it" as const;

export const languages = {
	it: "IT",
	en: "EN",
} as const;

export type Lang = keyof typeof languages;

export const ui = {
	it: {
		"nav.collezioni": "Collezioni",
		"nav.storia": "Storia",
		"nav.processo": "Processo",
		"nav.sumisura": "Su misura",
		"nav.dove": "Dove trovarmi",
		"nav.apri_menu": "Apri il menu",
		"nav.chiudi_menu": "Chiudi il menu",
		"lang.cambia": "Cambia lingua",
		"footer.payoff": "Ceramica fatta a mano in Lunigiana. Ogni pezzo ha le sue piccole differenze: è il segno delle mani.",
		"footer.col_collezioni": "Collezioni",
		"footer.col_jeramica": "Jeramica",
		"footer.col_servizio": "Servizio",
		"footer.col_seguimi": "Seguimi",
		"footer.collezione_casa": "Casa",
		"footer.collezione_gioielli": "Gioielli",
		"footer.collezione_natale": "Natale",
		"footer.ordinazioni": "Ordinazioni e spedizioni",
		"footer.faq": "Domande frequenti",
		"footer.privacy": "Privacy",
		"footer.cookie": "Cookie",
		"footer.copyright": "© 2026 Jeramica di Jessica Mori",
		"social.nuova_scheda": "si apre in una nuova scheda",
		"btn.scopri_collezioni": "Scopri le collezioni",
		"btn.la_mia_storia": "La mia storia",
		"hero.claim": "Dalla terra alle emozioni tangibili, un pezzo alla volta.",
	},
	en: {
		"nav.collezioni": "Collections",
		"nav.storia": "Story",
		"nav.processo": "Process",
		"nav.sumisura": "Bespoke",
		"nav.dove": "Find me",
		"nav.apri_menu": "Open menu",
		"nav.chiudi_menu": "Close menu",
		"lang.cambia": "Change language",
		"footer.payoff": "Handmade ceramics from Lunigiana. Every piece carries its own small differences: the mark of the hands that made it.",
		"footer.col_collezioni": "Collections",
		"footer.col_jeramica": "Jeramica",
		"footer.col_servizio": "Service",
		"footer.col_seguimi": "Follow me",
		"footer.collezione_casa": "Home",
		"footer.collezione_gioielli": "Jewellery",
		"footer.collezione_natale": "Christmas",
		"footer.ordinazioni": "Orders and shipping",
		"footer.faq": "FAQ",
		"footer.privacy": "Privacy",
		"footer.cookie": "Cookies",
		"footer.copyright": "© 2026 Jeramica di Jessica Mori",
		"social.nuova_scheda": "opens in a new tab",
		"btn.scopri_collezioni": "Explore the collections",
		"btn.la_mia_storia": "My story",
		"hero.claim": "From the earth to tangible emotions, one piece at a time.",
	},
} as const;

export type UiKey = keyof (typeof ui)["it"];
