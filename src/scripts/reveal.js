const targets = document.querySelectorAll(".reveal, .reveal-img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
	targets.forEach((el) => el.classList.add("in"));
} else {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add("in");
					observer.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
	);

	targets.forEach((el) => observer.observe(el));
}
