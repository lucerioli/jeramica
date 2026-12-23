const revealTargets = document.querySelectorAll(".reveal");
const revealImgTargets = document.querySelectorAll(".reveal-img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const OPZIONI_OSSERVATORE = { threshold: 0.15, rootMargin: "0px 0px -10% 0px" };

if (reduceMotion || !("IntersectionObserver" in window)) {
	revealTargets.forEach((el) => el.classList.add("in"));
	revealImgTargets.forEach((el) => el.classList.add("in"));
} else {
	const revealObserver = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add("in");
				revealObserver.unobserve(entry.target);
			}
		}
	}, OPZIONI_OSSERVATORE);

	revealTargets.forEach((el) => revealObserver.observe(el));

	// .reveal-img parte da clip-path:inset(0 100% 0 0), cioè area visibile zero:
	// osservare l'elemento stesso blocca per sempre l'IntersectionObserver (alcuni
	// browser calcolano l'intersezione tenendo conto del clip-path del target).
	// Si osserva quindi il genitore, che non ha clip-path, e si rivela il figlio.
	const genitoreAFigli = new Map();
	const imgObserver = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				const figli = genitoreAFigli.get(entry.target) ?? [];
				figli.forEach((el) => el.classList.add("in"));
				imgObserver.unobserve(entry.target);
			}
		}
	}, OPZIONI_OSSERVATORE);

	revealImgTargets.forEach((el) => {
		const genitore = el.parentElement;
		if (!genitore) {
			el.classList.add("in");
			return;
		}
		if (!genitoreAFigli.has(genitore)) {
			genitoreAFigli.set(genitore, []);
			imgObserver.observe(genitore);
		}
		genitoreAFigli.get(genitore).push(el);
	});

	// sicurezza: un elemento già a schermo 2s dopo il caricamento viene comunque rivelato,
	// anche se per qualche motivo l'observer non fosse scattato.
	setTimeout(() => {
		document.querySelectorAll(".reveal:not(.in), .reveal-img:not(.in)").forEach((el) => {
			const rect = el.getBoundingClientRect();
			const aSchermo = rect.top < window.innerHeight && rect.bottom > 0;
			if (aSchermo) el.classList.add("in");
		});
	}, 2000);
}
