// ========================================
// BOB ADLY PIERRE — PORTFOLIO SCRIPTS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ---------- Mobile menu ----------
    const toggle = document.querySelector(".nav-toggle");
    const links = document.getElementById("nav-links");

    const setMenu = (open) => {
        links.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", () => {
        setMenu(!links.classList.contains("open"));
    });

    // Close the menu after picking a link or pressing Escape
    links.addEventListener("click", (e) => {
        if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
    });


    // ---------- Highlight the current section in the menu ----------
    const navAnchors = [...links.querySelectorAll("a")];
    const sections = navAnchors
        .map((a) => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navAnchors.forEach((a) => {
                    const active = a.getAttribute("href") === "#" + entry.target.id;
                    a.classList.toggle("active", active);
                    if (active) a.setAttribute("aria-current", "true");
                    else a.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        sections.forEach((s) => spy.observe(s));


        // ---------- Fade sections in on scroll ----------
        const reveal = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.documentElement.classList.add("js-reveal");
        document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    }


    // ---------- Homelab photo fallback ----------
    const labImg = document.querySelector(".homelab-image img");
    if (labImg) {
        const showPlaceholder = () =>
            labImg.closest(".homelab-image").classList.add("no-photo");

        if (labImg.complete && labImg.naturalWidth === 0) showPlaceholder();
        labImg.addEventListener("error", showPlaceholder);
    }


    // ---------- Footer year ----------
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
});
