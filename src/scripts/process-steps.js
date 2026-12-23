const isTouch = window.matchMedia("(hover: none)").matches;

if (isTouch) {
	document.querySelectorAll(".step").forEach((step) => {
		step.addEventListener("click", () => {
			const attivo = step.classList.toggle("active");
			step.setAttribute("aria-pressed", String(attivo));
		});
	});
}
