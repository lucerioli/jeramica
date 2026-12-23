function costruisciRiepilogo(form) {
	const righe = [];
	for (const el of form.elements) {
		if (!(el instanceof HTMLInputElement) && !(el instanceof HTMLTextAreaElement) && !(el instanceof HTMLSelectElement)) {
			continue;
		}
		if (!el.name || el.type === "hidden" || el.type === "submit" || el.type === "checkbox") continue;
		if (!el.value) continue;
		const label = el.id ? form.querySelector(`label[for="${el.id}"]`) : null;
		righe.push({ etichetta: label ? label.textContent.trim() : el.name, valore: el.value });
	}
	return righe;
}

function mostraGrazie(form, feedback) {
	const lista = feedback.querySelector(".form-riepilogo-lista");
	if (lista) {
		lista.innerHTML = "";
		for (const { etichetta, valore } of costruisciRiepilogo(form)) {
			const li = document.createElement("li");
			li.textContent = `${etichetta}: ${valore}`;
			lista.appendChild(li);
		}
	}
	form.hidden = true;
	feedback.hidden = false;
	feedback.querySelector(".form-errore")?.setAttribute("hidden", "");
	feedback.querySelector(".form-grazie")?.removeAttribute("hidden");
}

function mostraErrore(feedback) {
	feedback.hidden = false;
	feedback.querySelector(".form-grazie")?.setAttribute("hidden", "");
	feedback.querySelector(".form-errore")?.removeAttribute("hidden");
}

function inizializzaForm(form) {
	const feedback = form.parentElement?.querySelector(".form-feedback");
	if (!feedback) return;

	form.addEventListener("submit", async (event) => {
		event.preventDefault();
		const submitBtn = form.querySelector('button[type="submit"]');
		if (submitBtn) submitBtn.disabled = true;

		try {
			const res = await fetch(form.action, {
				method: "POST",
				body: new FormData(form),
				headers: { Accept: "application/json" },
			});
			if (!res.ok) throw new Error("Invio non riuscito");
			mostraGrazie(form, feedback);
		} catch {
			if (submitBtn) submitBtn.disabled = false;
			mostraErrore(feedback);
		}
	});
}

document.querySelectorAll("form[data-formspree]").forEach(inizializzaForm);
