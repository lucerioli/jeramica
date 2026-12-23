const form = document.getElementById("newsletter-form");

if (form) {
	form.addEventListener("submit", (event) => {
		event.preventDefault();
	});
}
