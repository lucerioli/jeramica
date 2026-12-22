const header = document.getElementById("site-header");
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("main-nav");

if (header) {
	const onScroll = () => {
		header.classList.toggle("small", window.scrollY > 10);
	};
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
}

if (menuBtn && nav) {
	menuBtn.addEventListener("click", () => {
		const isOpen = nav.classList.toggle("open");
		menuBtn.setAttribute("aria-expanded", String(isOpen));
	});

	nav.addEventListener("click", (event) => {
		if (event.target instanceof HTMLAnchorElement) {
			nav.classList.remove("open");
			menuBtn.setAttribute("aria-expanded", "false");
		}
	});
}
