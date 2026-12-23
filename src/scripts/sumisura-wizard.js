const form = document.querySelector("form[data-sumisura]");

if (form) {
	form.classList.add("js-wizard");
	const steps = Array.from(form.querySelectorAll(".wstep"));
	const dots = Array.from(form.querySelectorAll(".prog i"));
	const btnIndietro = form.querySelector(".wnav-indietro");
	const btnAvanti = form.querySelector(".wnav-avanti");
	const btnInvia = form.querySelector(".wnav-invia");
	let corrente = 0;

	function aggiorna() {
		steps.forEach((step, i) => step.classList.toggle("attivo", i === corrente));
		dots.forEach((dot, i) => dot.classList.toggle("on", i <= corrente));
		if (btnIndietro) btnIndietro.hidden = corrente === 0;
		if (btnAvanti) btnAvanti.hidden = corrente === steps.length - 1;
		if (btnInvia) btnInvia.hidden = corrente !== steps.length - 1;
	}

	btnAvanti?.addEventListener("click", () => {
		const campi = steps[corrente].querySelectorAll("input, textarea, select");
		for (const campo of campi) {
			if (!campo.checkValidity()) {
				campo.reportValidity();
				return;
			}
		}
		if (corrente < steps.length - 1) {
			corrente++;
			aggiorna();
		}
	});

	btnIndietro?.addEventListener("click", () => {
		if (corrente > 0) {
			corrente--;
			aggiorna();
		}
	});

	aggiorna();
}
